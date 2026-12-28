import crypto from 'crypto';
import fs from 'fs';
import os from 'os';
import path from 'path';
import type pg from 'pg';
import { PAPER_LIST, PAPER_MAP } from '../src/data/papers.js';
import { EMBEDDED_ROSTER } from '../src/data/roster.js';
import type {
  AdminAuthMode,
  AdminDashboardResponse,
  AdminPaperSummary,
  AdminPaperTopicAverage,
  AdminStudentDiagnosticResponse,
  AdminStudentResult,
  PaperCode,
} from '../src/types.js';
import {
  ApiError,
  fetchAllRankingRows,
  fetchStudentDiagnosticRow,
  getDatabasePool,
  type StoredRankingRow,
  withDbRetry,
} from './rankingsService.js';

const TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;
const MAX_LOGIN_FAILURES = 10;
const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

const LOCAL_ADMIN_CONFIG_PATH = path.join(
  os.tmpdir(),
  'seamo_x_admin_config_preview.json'
);

const EPHEMERAL_FALLBACK_KEY = crypto.randomBytes(32);

let adminTableInitPromise: Promise<void> | null = null;
const failedLoginBuckets = new Map<string, number[]>();

interface LocalAdminConfig {
  passwordHash: string;
  createdAt: string;
}

interface AdminTokenPayload {
  role: 'admin';
  iat: number;
  exp: number;
  jti: string;
}

export interface AdminAuthResult {
  token: string;
  expiresAt: string;
  mode: AdminAuthMode;
}

function getEnvAdminPassword(): string | null {
  const raw = process.env.ADMIN_PASSWORD;
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

function sha256Buffer(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest();
}

function timingSafeStringEqual(a: string, b: string): boolean {
  return crypto.timingSafeEqual(sha256Buffer(a), sha256Buffer(b));
}

function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${derived}`;
}

function verifyPasswordScrypt(password: string, storedHash: string): boolean {
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHex, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

async function ensureAdminConfigTable(pool: pg.Pool): Promise<void> {
  if (!adminTableInitPromise) {
    adminTableInitPromise = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS seamo_admin_config (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          password_hash TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
    })().catch((err) => {
      adminTableInitPromise = null;
      throw err;
    });
  }
  await adminTableInitPromise;
}

function readLocalAdminHash(): string | null {
  try {
    if (!fs.existsSync(LOCAL_ADMIN_CONFIG_PATH)) return null;
    const parsed = JSON.parse(
      fs.readFileSync(LOCAL_ADMIN_CONFIG_PATH, 'utf8')
    ) as Partial<LocalAdminConfig>;
    return typeof parsed.passwordHash === 'string' && parsed.passwordHash.startsWith('scrypt$')
      ? parsed.passwordHash
      : null;
  } catch {
    return null;
  }
}

async function readStoredAdminHash(): Promise<string | null> {
  const pool = getDatabasePool();
  if (pool) {
    return withDbRetry(async () => {
      await ensureAdminConfigTable(pool);
      const res = await pool.query<{ password_hash: string }>(
        'SELECT password_hash FROM seamo_admin_config WHERE id = 1;'
      );
      return res.rows[0]?.password_hash ?? null;
    });
  }
  return readLocalAdminHash();
}

async function claimStoredAdminHash(passwordHash: string): Promise<boolean> {
  const pool = getDatabasePool();
  if (pool) {
    return withDbRetry(async () => {
      await ensureAdminConfigTable(pool);
      const res = await pool.query<{ id: number }>(
        `
        INSERT INTO seamo_admin_config (id, password_hash, created_at)
        VALUES (1, $1, NOW())
        ON CONFLICT (id) DO NOTHING
        RETURNING id;
        `,
        [passwordHash]
      );
      return res.rowCount === 1;
    });
  }

  // Atomic file creation with wx flag prevents race conditions in local preview
  try {
    const payload: LocalAdminConfig = {
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    const fd = fs.openSync(LOCAL_ADMIN_CONFIG_PATH, 'wx', 0o600);
    try {
      fs.writeFileSync(fd, JSON.stringify(payload), 'utf8');
    } finally {
      fs.closeSync(fd);
    }
    return true;
  } catch (err) {
    const code = (err as { code?: string }).code;
    if (code === 'EEXIST') return false;
    throw err;
  }
}

async function deriveTokenSigningKey(): Promise<Buffer> {
  const explicitSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicitSecret && explicitSecret.length > 0) {
    return crypto
      .createHmac('sha256', explicitSecret)
      .update('seamo-admin-token-key-v1')
      .digest();
  }

  const envPassword = getEnvAdminPassword();
  if (envPassword) {
    return crypto
      .createHmac('sha256', envPassword)
      .update('seamo-admin-token-key-v1')
      .digest();
  }

  const storedHash = await readStoredAdminHash();
  if (storedHash) {
    return crypto
      .createHmac('sha256', storedHash)
      .update('seamo-admin-token-key-v1')
      .digest();
  }

  return EPHEMERAL_FALLBACK_KEY;
}

async function signAdminToken(): Promise<{ token: string; expiresAt: string }> {
  const now = Date.now();
  const exp = now + TOKEN_TTL_MS;
  const payload: AdminTokenPayload = {
    role: 'admin',
    iat: now,
    exp,
    jti: crypto.randomBytes(8).toString('hex'),
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url'
  );
  const key = await deriveTokenSigningKey();
  const signature = crypto
    .createHmac('sha256', key)
    .update(encodedPayload)
    .digest('base64url');
  return {
    token: `${encodedPayload}.${signature}`,
    expiresAt: new Date(exp).toISOString(),
  };
}

export async function verifyAdminBearerHeader(
  authHeader: string | undefined
): Promise<boolean> {
  if (!authHeader || typeof authHeader !== 'string') return false;
  const match = authHeader.match(/^Bearer\s+([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/);
  if (!match) return false;

  const [encodedPayload, providedSig] = match[1].split('.');
  if (!encodedPayload || !providedSig) return false;

  const key = await deriveTokenSigningKey();
  const expectedSig = crypto
    .createHmac('sha256', key)
    .update(encodedPayload)
    .digest();

  let providedSigBuf: Buffer;
  try {
    providedSigBuf = Buffer.from(providedSig, 'base64url');
  } catch {
    return false;
  }

  if (
    providedSigBuf.length !== expectedSig.length ||
    !crypto.timingSafeEqual(providedSigBuf, expectedSig)
  ) {
    return false;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as Partial<AdminTokenPayload>;
    if (parsed.role !== 'admin') return false;
    if (typeof parsed.exp !== 'number' || parsed.exp <= Date.now()) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export async function requireAdminAuth(
  authHeader: string | undefined
): Promise<void> {
  const ok = await verifyAdminBearerHeader(authHeader);
  if (!ok) {
    throw new ApiError(401, 'Admin authentication required.');
  }
}

export async function getAdminAuthMode(): Promise<AdminAuthMode> {
  if (getEnvAdminPassword()) return 'env';
  const storedHash = await readStoredAdminHash();
  return storedHash ? 'claimed' : 'unclaimed';
}

function checkRateLimit(clientKey: string): void {
  const now = Date.now();
  const bucket = (failedLoginBuckets.get(clientKey) ?? []).filter(
    (ts) => now - ts < LOGIN_WINDOW_MS
  );
  if (bucket.length >= MAX_LOGIN_FAILURES) {
    throw new ApiError(
      429,
      'Too many failed sign-in attempts. Please wait 15 minutes and try again.'
    );
  }
  failedLoginBuckets.set(clientKey, bucket);
}

function recordLoginFailure(clientKey: string): void {
  const now = Date.now();
  const bucket = (failedLoginBuckets.get(clientKey) ?? []).filter(
    (ts) => now - ts < LOGIN_WINDOW_MS
  );
  bucket.push(now);
  failedLoginBuckets.set(clientKey, bucket);
}

function clearLoginFailures(clientKey: string): void {
  failedLoginBuckets.delete(clientKey);
}

export async function handleAdminAuthAction(
  payload: unknown,
  clientKey: string
): Promise<AdminAuthResult> {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new ApiError(400, 'Invalid request payload.');
  }

  const body = payload as Record<string, unknown>;
  const action = body.action;
  const password = body.password;

  if (typeof password !== 'string' || password.length === 0) {
    throw new ApiError(400, 'Password is required.');
  }
  if (password.length > MAX_PASSWORD_LENGTH) {
    throw new ApiError(400, 'Password exceeds maximum length.');
  }

  if (action === 'setup') {
    if (getEnvAdminPassword()) {
      throw new ApiError(
        409,
        'Admin password is already configured via environment variables.'
      );
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      throw new ApiError(
        400,
        `Admin password must be at least ${MIN_PASSWORD_LENGTH} characters.`
      );
    }
    const existing = await readStoredAdminHash();
    if (existing) {
      throw new ApiError(409, 'Admin access has already been set up.');
    }

    const hash = hashPasswordScrypt(password);
    const claimed = await claimStoredAdminHash(hash);
    if (!claimed) {
      throw new ApiError(409, 'Admin access has already been set up.');
    }

    const { token, expiresAt } = await signAdminToken();
    return { token, expiresAt, mode: 'claimed' };
  }

  if (action === 'login') {
    checkRateLimit(clientKey);

    const envPassword = getEnvAdminPassword();
    if (envPassword) {
      if (!timingSafeStringEqual(password, envPassword)) {
        recordLoginFailure(clientKey);
        throw new ApiError(401, 'Incorrect admin password.');
      }
      clearLoginFailures(clientKey);
      const { token, expiresAt } = await signAdminToken();
      return { token, expiresAt, mode: 'env' };
    }

    const storedHash = await readStoredAdminHash();
    if (!storedHash) {
      throw new ApiError(
        409,
        'Admin password is not set up yet. Complete first-run setup first.'
      );
    }

    if (!verifyPasswordScrypt(password, storedHash)) {
      recordLoginFailure(clientKey);
      throw new ApiError(401, 'Incorrect admin password.');
    }

    clearLoginFailures(clientKey);
    const { token, expiresAt } = await signAdminToken();
    return { token, expiresAt, mode: 'claimed' };
  }

  throw new ApiError(400, 'Unsupported auth action.');
}

function computeCompetitionRanks(
  rows: StoredRankingRow[]
): Map<string, { rank: number; participants: number }> {
  const byPaper = new Map<PaperCode, StoredRankingRow[]>();
  for (const row of rows) {
    const list = byPaper.get(row.paper) ?? [];
    list.push(row);
    byPaper.set(row.paper, list);
  }

  const rankLookup = new Map<string, { rank: number; participants: number }>();
  for (const [paper, list] of byPaper.entries()) {
    const sorted = [...list].sort(
      (a, b) =>
        b.score - a.score ||
        a.updated_at.localeCompare(b.updated_at) ||
        a.email.localeCompare(b.email)
    );
    let prevScore: number | null = null;
    let currentRank = 0;
    sorted.forEach((row, index) => {
      if (prevScore === null || row.score < prevScore) {
        currentRank = index + 1;
        prevScore = row.score;
      }
      rankLookup.set(`${normalizeEmail(row.email)}::${paper}`, {
        rank: currentRank,
        participants: sorted.length,
      });
    });
  }

  return rankLookup;
}

export async function getAdminDashboardData(): Promise<AdminDashboardResponse> {
  const storedRows = await fetchAllRankingRows();
  const rowByKey = new Map<string, StoredRankingRow>();
  for (const row of storedRows) {
    rowByKey.set(`${normalizeEmail(row.email)}::${row.paper}`, row);
  }

  const rankLookup = computeCompetitionRanks(storedRows);
  const matchedKeys = new Set<string>();

  const students: AdminStudentResult[] = EMBEDDED_ROSTER.map((student) => {
    const normalizedEmail = normalizeEmail(student.email);
    const key = `${normalizedEmail}::${student.paper}`;
    const row = rowByKey.get(key);
    const defaultTotal = PAPER_MAP[student.paper].questionCount;

    if (!row) {
      return {
        email: normalizedEmail,
        name: student.name,
        paper: student.paper,
        grade: student.grade,
        status: 'pending',
        score: null,
        totalQuestions: defaultTotal,
        accuracy: null,
        paperRank: null,
        paperParticipants: 0,
        durationSeconds: null,
        attempts: 0,
        updatedAt: null,
        topicScores: null,
        hasFullDiagnostics: false,
      };
    }

    matchedKeys.add(key);
    const totalQ = row.total_questions > 0 ? row.total_questions : defaultTotal;
    const rankInfo = rankLookup.get(key);
    return {
      email: normalizedEmail,
      name: student.name,
      paper: student.paper,
      grade: student.grade,
      status: 'submitted',
      score: row.score,
      totalQuestions: totalQ,
      accuracy: Math.round((row.score / totalQ) * 100),
      paperRank: rankInfo?.rank ?? null,
      paperParticipants: rankInfo?.participants ?? 0,
      durationSeconds: row.duration_seconds,
      attempts: row.attempts,
      updatedAt: row.updated_at,
      topicScores: row.topic_scores,
      hasFullDiagnostics: Boolean(row.has_full_diagnostics),
    };
  });

  // Preserve any historical submissions whose email+paper is no longer in EMBEDDED_ROSTER
  for (const row of storedRows) {
    const normalizedEmail = normalizeEmail(row.email);
    const key = `${normalizedEmail}::${row.paper}`;
    if (matchedKeys.has(key)) continue;
    const totalQ =
      row.total_questions > 0
        ? row.total_questions
        : PAPER_MAP[row.paper]?.questionCount ?? 40;
    const rankInfo = rankLookup.get(key);
    students.push({
      email: normalizedEmail,
      name: row.student_name,
      paper: row.paper,
      grade: PAPER_MAP[row.paper]?.grades ?? 'Archived',
      status: 'submitted',
      score: row.score,
      totalQuestions: totalQ,
      accuracy: Math.round((row.score / totalQ) * 100),
      paperRank: rankInfo?.rank ?? null,
      paperParticipants: rankInfo?.participants ?? 0,
      durationSeconds: row.duration_seconds,
      attempts: row.attempts,
      updatedAt: row.updated_at,
      topicScores: row.topic_scores,
      hasFullDiagnostics: Boolean(row.has_full_diagnostics),
    });
  }

  const submittedStudents = students.filter((s) => s.status === 'submitted');
  const totalRegistered = students.length;
  const totalSubmitted = submittedStudents.length;

  const averageScore =
    totalSubmitted > 0
      ? Math.round(
          (submittedStudents.reduce((acc, s) => acc + (s.score ?? 0), 0) /
            totalSubmitted) *
            10
        ) / 10
      : null;

  const averageAccuracy =
    totalSubmitted > 0
      ? Math.round(
          submittedStudents.reduce((acc, s) => acc + (s.accuracy ?? 0), 0) /
            totalSubmitted
        )
      : null;

  const timedStudents = submittedStudents.filter(
    (s) => typeof s.durationSeconds === 'number' && s.durationSeconds > 0
  );
  const averageDurationSeconds =
    timedStudents.length > 0
      ? Math.round(
          timedStudents.reduce((acc, s) => acc + (s.durationSeconds ?? 0), 0) /
            timedStudents.length
        )
      : null;

  const paperSummaries: AdminPaperSummary[] = PAPER_LIST.map((paperMeta) => {
    const inPaper = students.filter((s) => s.paper === paperMeta.code);
    const subInPaper = inPaper.filter((s) => s.status === 'submitted');
    const subCount = subInPaper.length;

    const topicAcc = new Map<string, { sumAccuracy: number; count: number }>();
    for (const topicMeta of paperMeta.topics) {
      topicAcc.set(topicMeta.name, { sumAccuracy: 0, count: 0 });
    }
    for (const s of subInPaper) {
      if (!s.topicScores) continue;
      for (const t of s.topicScores) {
        const entry = topicAcc.get(t.topic) ?? { sumAccuracy: 0, count: 0 };
        entry.sumAccuracy += t.accuracy;
        entry.count += 1;
        topicAcc.set(t.topic, entry);
      }
    }

    const topicAverages: AdminPaperTopicAverage[] = Array.from(topicAcc.entries())
      .filter(([, stats]) => stats.count > 0)
      .map(([topic, stats]) => ({
        topic,
        averageAccuracy: Math.round(stats.sumAccuracy / stats.count),
        sampleCount: stats.count,
      }));

    return {
      paper: paperMeta.code,
      title: paperMeta.title,
      grades: paperMeta.grades,
      registeredCount: inPaper.length,
      submittedCount: subCount,
      averageScore:
        subCount > 0
          ? Math.round(
              (subInPaper.reduce((acc, s) => acc + (s.score ?? 0), 0) /
                subCount) *
                10
            ) / 10
          : null,
      averageAccuracy:
        subCount > 0
          ? Math.round(
              subInPaper.reduce((acc, s) => acc + (s.accuracy ?? 0), 0) /
                subCount
            )
          : null,
      highestScore:
        subCount > 0
          ? Math.max(...subInPaper.map((s) => s.score ?? 0))
          : null,
      topicAverages,
    };
  });

  return {
    generatedAt: new Date().toISOString(),
    totalRegistered,
    totalSubmitted,
    averageScore,
    averageAccuracy,
    averageDurationSeconds,
    paperSummaries,
    students,
  };
}

const VALID_PAPER_CODES = new Set<PaperCode>(['A', 'B', 'C', 'D', 'E', 'F']);

export async function getAdminStudentDiagnostic(
  rawEmail: unknown,
  rawPaper: unknown
): Promise<AdminStudentDiagnosticResponse> {
  if (typeof rawEmail !== 'string' || rawEmail.trim().length === 0) {
    throw new ApiError(400, 'Student email is required.');
  }
  if (
    typeof rawPaper !== 'string' ||
    !VALID_PAPER_CODES.has(rawPaper as PaperCode)
  ) {
    throw new ApiError(400, 'Invalid paper code.');
  }

  const email = normalizeEmail(rawEmail);
  const paper = rawPaper as PaperCode;

  const [row, allRows] = await Promise.all([
    fetchStudentDiagnosticRow(email, paper),
    fetchAllRankingRows(),
  ]);

  if (!row) {
    throw new ApiError(404, 'No submission found for this student.');
  }

  const rankLookup = computeCompetitionRanks(allRows);
  const rankInfo = rankLookup.get(`${email}::${paper}`);
  const rosterMatch = EMBEDDED_ROSTER.find(
    (s) => normalizeEmail(s.email) === email && s.paper === paper
  );
  const totalQ =
    row.total_questions > 0
      ? row.total_questions
      : PAPER_MAP[paper].questionCount;

  return {
    email,
    name: rosterMatch?.name ?? row.student_name,
    paper,
    grade: rosterMatch?.grade ?? PAPER_MAP[paper].grades,
    score: row.score,
    totalQuestions: totalQ,
    accuracy: Math.round((row.score / totalQ) * 100),
    paperRank: rankInfo?.rank ?? null,
    paperParticipants: rankInfo?.participants ?? 0,
    durationSeconds: row.duration_seconds,
    attempts: row.attempts,
    updatedAt: row.updated_at,
    topicScores: row.topic_scores,
    payload: row.diagnostic_payload ?? null,
  };
}

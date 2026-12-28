import fs from 'fs';
import os from 'os';
import path from 'path';
import pg from 'pg';
import { PAPER_MAP } from '../src/data/papers.js';
import { QUESTION_BANK } from '../src/data/questions.js';
import { EMBEDDED_ROSTER } from '../src/data/roster.js';
import type {
  AdminTopicScore,
  PaperCode,
  PaperRankingResponse,
  Question,
  RankingEntry,
  StoredDiagnosticPayload,
  StudentRecord,
} from '../src/types.js';
import { isOpenEndedCorrect } from '../src/utils/answerCheck.js';

const { Pool } = pg;

export interface StoredRankingRow {
  email: string;
  paper: PaperCode;
  student_name: string;
  score: number;
  total_questions: number;
  duration_seconds: number | null;
  attempts: number;
  topic_scores: AdminTopicScore[] | null;
  has_full_diagnostics?: boolean;
  diagnostic_payload?: StoredDiagnosticPayload | null;
  updated_at: string;
}

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const VALID_PAPERS = new Set<PaperCode>(['A', 'B', 'C', 'D', 'E', 'F']);
const MAX_DURATION_SECONDS = 86400; // 24 hours cap for sanity validation

const TRANSIENT_PG_CODES = new Set([
  '08000',
  '08001',
  '08003',
  '08006',
  '40001',
  '40P01',
  '53300',
  '57P01',
  '57P02',
  '57P03',
]);

const ROSTER_BY_EMAIL = new Map<string, StudentRecord>(
  EMBEDDED_ROSTER.map((s) => [s.email.trim().toLowerCase(), s])
);

const QUESTION_BY_ID = new Map<string, Question>(
  QUESTION_BANK.map((q) => [q.id, q])
);

const LOCAL_PREVIEW_STORE_PATH = path.join(
  os.tmpdir(),
  'seamo_x_rankings_preview.json'
);

let sharedPool: pg.Pool | null = null;
let initPromise: Promise<void> | null = null;

function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isTransientDbError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const code = (err as { code?: unknown }).code;
  if (typeof code === 'string' && TRANSIENT_PG_CODES.has(code)) return true;
  const msg = (err as { message?: unknown }).message;
  if (typeof msg === 'string') {
    const lower = msg.toLowerCase();
    return (
      lower.includes('timeout') ||
      lower.includes('connection terminated') ||
      lower.includes('too many clients') ||
      lower.includes('econnreset')
    );
  }
  return false;
}

export async function withDbRetry<T>(
  fn: () => Promise<T>,
  maxRetries = 2
): Promise<T> {
  let attempt = 0;
  while (true) {
    try {
      return await fn();
    } catch (err) {
      if (attempt >= maxRetries || !isTransientDbError(err)) {
        throw err;
      }
      attempt += 1;
      await delay(250 * attempt);
    }
  }
}

/**
 * Censors a student's name for public ranking display so only the initial of
 * each word is visible (e.g., "Cantya Daania Almahyra" -> "C*** D*** A***").
 */
export function censorStudentName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '***';

  return parts
    .map((word) => {
      const match = word.match(/[A-Za-z0-9]/);
      const firstChar = match ? match[0].toUpperCase() : word[0].toUpperCase();
      return `${firstChar}***`;
    })
    .join(' ');
}

/**
 * Prioritizes pooled Postgres URLs (POSTGRES_URL / POSTGRES_PRISMA_URL) ahead
 * of direct unpooled URLs to handle high-concurrency Vercel traffic spikes cleanly.
 */
function getDatabaseUrl(): string | null {
  const raw =
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.DATABASE_URL ||
    process.env.NEON_DATABASE_URL ||
    process.env.SUPABASE_DB_URL ||
    process.env.STORAGE_URL ||
    process.env.POSTGRES_URL_NON_POOLING ||
    '';
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function getPool(): pg.Pool | null {
  const connectionString = getDatabaseUrl();
  if (!connectionString) {
    if (process.env.VERCEL === '1') {
      throw new ApiError(
        503,
        'Database connection string (POSTGRES_URL or DATABASE_URL) is not configured in Vercel.'
      );
    }
    return null;
  }

  if (!sharedPool) {
    const isLocal =
      connectionString.includes('localhost') ||
      connectionString.includes('127.0.0.1');
    const isServerless = process.env.VERCEL === '1';

    sharedPool = new Pool({
      connectionString,
      ssl: isLocal ? false : { rejectUnauthorized: false },
      // Tight per-instance connection cap prevents exhausting Postgres slots under burst load
      max: isServerless ? 2 : 5,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 8000,
      allowExitOnIdle: isServerless,
    });

    sharedPool.on('error', (err) => {
      console.error('Idle Postgres client error:', err.message);
    });
  }
  return sharedPool;
}

export function getDatabasePool(): pg.Pool | null {
  return getPool();
}

async function ensureTable(pool: pg.Pool): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS seamo_rankings (
          email TEXT NOT NULL,
          paper TEXT NOT NULL,
          student_name TEXT NOT NULL,
          score INTEGER NOT NULL CHECK (score >= 0 AND score <= 100),
          total_questions INTEGER NOT NULL DEFAULT 40,
          duration_seconds INTEGER CHECK (duration_seconds IS NULL OR (duration_seconds >= 0 AND duration_seconds <= 86400)),
          attempts INTEGER NOT NULL DEFAULT 1,
          topic_scores JSONB,
          diagnostic_payload JSONB,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (email, paper)
        );
      `);
      await pool.query(`
        ALTER TABLE seamo_rankings
          ADD COLUMN IF NOT EXISTS duration_seconds INTEGER;
      `);
      await pool.query(`
        ALTER TABLE seamo_rankings
          ADD COLUMN IF NOT EXISTS attempts INTEGER NOT NULL DEFAULT 1;
      `);
      await pool.query(`
        ALTER TABLE seamo_rankings
          ADD COLUMN IF NOT EXISTS topic_scores JSONB;
      `);
      await pool.query(`
        ALTER TABLE seamo_rankings
          ADD COLUMN IF NOT EXISTS diagnostic_payload JSONB;
      `);
      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_seamo_rankings_paper_score
          ON seamo_rankings (paper, score DESC, updated_at ASC);
      `);
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  await initPromise;
}

function readLocalPreviewRows(): StoredRankingRow[] {
  try {
    if (!fs.existsSync(LOCAL_PREVIEW_STORE_PATH)) return [];
    const parsed = JSON.parse(
      fs.readFileSync(LOCAL_PREVIEW_STORE_PATH, 'utf-8')
    );
    return Array.isArray(parsed) ? (parsed as StoredRankingRow[]) : [];
  } catch {
    return [];
  }
}

function writeLocalPreviewRows(rows: StoredRankingRow[]): void {
  const tempPath = `${LOCAL_PREVIEW_STORE_PATH}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(rows), 'utf-8');
  fs.renameSync(tempPath, LOCAL_PREVIEW_STORE_PATH);
}

function normalizeStoredTopicScores(raw: unknown): AdminTopicScore[] | null {
  if (!Array.isArray(raw)) return null;
  const cleaned: AdminTopicScore[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    if (
      typeof rec.topic === 'string' &&
      typeof rec.correct === 'number' &&
      typeof rec.total === 'number' &&
      typeof rec.accuracy === 'number'
    ) {
      cleaned.push({
        topic: rec.topic,
        correct: rec.correct,
        total: rec.total,
        accuracy: rec.accuracy,
      });
    }
  }
  return cleaned.length > 0 ? cleaned : null;
}

function normalizeDiagnosticPayload(
  raw: unknown
): StoredDiagnosticPayload | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const rec = raw as Record<string, unknown>;
  if (!Array.isArray(rec.questionIds) || rec.questionIds.length === 0) {
    return null;
  }
  const questionIds = rec.questionIds.filter(
    (id): id is string => typeof id === 'string' && id.length > 0
  );
  if (questionIds.length === 0) return null;

  const answers: Record<string, string> = {};
  if (rec.answers && typeof rec.answers === 'object' && !Array.isArray(rec.answers)) {
    for (const [k, v] of Object.entries(rec.answers as Record<string, unknown>)) {
      if (typeof v === 'string') {
        answers[k] = v;
      }
    }
  }

  const flaggedIds = Array.isArray(rec.flaggedIds)
    ? rec.flaggedIds.filter((id): id is string => typeof id === 'string')
    : [];

  const questionTimes: Record<string, number> = {};
  if (
    rec.questionTimes &&
    typeof rec.questionTimes === 'object' &&
    !Array.isArray(rec.questionTimes)
  ) {
    for (const [k, v] of Object.entries(
      rec.questionTimes as Record<string, unknown>
    )) {
      if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
        questionTimes[k] = Math.round(v);
      }
    }
  }

  const attempt =
    typeof rec.attempt === 'number' && Number.isFinite(rec.attempt) && rec.attempt >= 0
      ? Math.round(rec.attempt)
      : 0;
  const durationSeconds =
    typeof rec.durationSeconds === 'number' &&
    Number.isFinite(rec.durationSeconds) &&
    rec.durationSeconds >= 0
      ? Math.round(rec.durationSeconds)
      : null;
  const submittedAt =
    typeof rec.submittedAt === 'string' && rec.submittedAt.length > 0
      ? rec.submittedAt
      : new Date().toISOString();

  return {
    questionIds,
    answers,
    flaggedIds,
    questionTimes,
    attempt,
    durationSeconds,
    submittedAt,
  };
}

function normalizeRow(r: StoredRankingRow): StoredRankingRow {
  const updatedAtRaw = r.updated_at as unknown;
  const updatedAt =
    updatedAtRaw instanceof Date
      ? updatedAtRaw.toISOString()
      : String(updatedAtRaw);
  const parsedPayload =
    r.diagnostic_payload !== undefined
      ? normalizeDiagnosticPayload(r.diagnostic_payload)
      : undefined;
  const hasFull =
    typeof r.has_full_diagnostics === 'boolean'
      ? r.has_full_diagnostics
      : Boolean(parsedPayload);
  return {
    email: r.email,
    paper: r.paper,
    student_name: r.student_name,
    score: Number(r.score),
    total_questions: Number(r.total_questions),
    duration_seconds:
      r.duration_seconds !== null && r.duration_seconds !== undefined
        ? Number(r.duration_seconds)
        : null,
    attempts:
      r.attempts !== null && r.attempts !== undefined && Number(r.attempts) > 0
        ? Number(r.attempts)
        : 1,
    topic_scores: normalizeStoredTopicScores(r.topic_scores),
    has_full_diagnostics: hasFull,
    ...(parsedPayload !== undefined ? { diagnostic_payload: parsedPayload } : {}),
    updated_at: updatedAt,
  };
}

async function upsertRankingRow(
  email: string,
  paper: PaperCode,
  studentName: string,
  score: number,
  totalQuestions: number,
  durationSeconds: number | null,
  topicScores: AdminTopicScore[],
  diagnosticPayload: StoredDiagnosticPayload
): Promise<void> {
  const pool = getPool();
  if (pool) {
    await withDbRetry(async () => {
      await ensureTable(pool);
      await pool.query(
        `
        INSERT INTO seamo_rankings (email, paper, student_name, score, total_questions, duration_seconds, attempts, topic_scores, diagnostic_payload, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, 1, $7::jsonb, $8::jsonb, NOW())
        ON CONFLICT (email, paper) DO UPDATE SET
          student_name = EXCLUDED.student_name,
          total_questions = EXCLUDED.total_questions,
          attempts = COALESCE(seamo_rankings.attempts, 1) + 1,
          duration_seconds = CASE
            WHEN EXCLUDED.score > seamo_rankings.score THEN EXCLUDED.duration_seconds
            WHEN EXCLUDED.score = seamo_rankings.score AND seamo_rankings.duration_seconds IS NULL THEN EXCLUDED.duration_seconds
            ELSE seamo_rankings.duration_seconds
          END,
          topic_scores = CASE
            WHEN EXCLUDED.score >= seamo_rankings.score OR seamo_rankings.topic_scores IS NULL THEN EXCLUDED.topic_scores
            ELSE seamo_rankings.topic_scores
          END,
          diagnostic_payload = CASE
            WHEN EXCLUDED.score >= seamo_rankings.score OR seamo_rankings.diagnostic_payload IS NULL THEN EXCLUDED.diagnostic_payload
            ELSE seamo_rankings.diagnostic_payload
          END,
          updated_at = CASE
            WHEN EXCLUDED.score > seamo_rankings.score THEN NOW()
            ELSE seamo_rankings.updated_at
          END,
          score = GREATEST(seamo_rankings.score, EXCLUDED.score);
        `,
        [
          email,
          paper,
          studentName,
          score,
          totalQuestions,
          durationSeconds,
          JSON.stringify(topicScores),
          JSON.stringify(diagnosticPayload),
        ]
      );
    });
    return;
  }

  // Local AI Studio preview store when no Postgres URL is configured
  const rows = readLocalPreviewRows();
  const idx = rows.findIndex((r) => r.email === email && r.paper === paper);
  const nowIso = new Date().toISOString();
  if (idx === -1) {
    rows.push({
      email,
      paper,
      student_name: studentName,
      score,
      total_questions: totalQuestions,
      duration_seconds: durationSeconds,
      attempts: 1,
      topic_scores: topicScores,
      diagnostic_payload: diagnosticPayload,
      updated_at: nowIso,
    });
  } else {
    const existing = rows[idx];
    const improved = score > existing.score;
    rows[idx] = {
      email,
      paper,
      student_name: studentName,
      score: Math.max(existing.score, score),
      total_questions: totalQuestions,
      duration_seconds: improved
        ? durationSeconds
        : existing.duration_seconds ?? durationSeconds,
      attempts: (existing.attempts ?? 1) + 1,
      topic_scores:
        score >= existing.score || !existing.topic_scores
          ? topicScores
          : existing.topic_scores,
      diagnostic_payload:
        score >= existing.score || !existing.diagnostic_payload
          ? diagnosticPayload
          : existing.diagnostic_payload,
      updated_at: improved ? nowIso : existing.updated_at,
    };
  }
  writeLocalPreviewRows(rows);
}

async function fetchPaperRows(paper: PaperCode): Promise<StoredRankingRow[]> {
  const pool = getPool();
  if (pool) {
    return withDbRetry(async () => {
      await ensureTable(pool);
      const result = await pool.query<StoredRankingRow>(
        `
        SELECT email, paper, student_name, score, total_questions, duration_seconds, attempts, topic_scores, updated_at
        FROM seamo_rankings
        WHERE paper = $1
        ORDER BY score DESC, updated_at ASC, email ASC;
        `,
        [paper]
      );
      return result.rows.map(normalizeRow);
    });
  }

  return readLocalPreviewRows()
    .filter((r) => r.paper === paper)
    .map(normalizeRow)
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.updated_at.localeCompare(b.updated_at) ||
        a.email.localeCompare(b.email)
    );
}

export async function fetchAllRankingRows(): Promise<StoredRankingRow[]> {
  const pool = getPool();
  if (pool) {
    return withDbRetry(async () => {
      await ensureTable(pool);
      const result = await pool.query<StoredRankingRow>(
        `
        SELECT email, paper, student_name, score, total_questions, duration_seconds, attempts, topic_scores,
               (diagnostic_payload IS NOT NULL) AS has_full_diagnostics,
               updated_at
        FROM seamo_rankings
        ORDER BY paper ASC, score DESC, updated_at ASC, email ASC;
        `
      );
      return result.rows.map(normalizeRow);
    });
  }

  return readLocalPreviewRows()
    .map((r) => {
      const normalized = normalizeRow(r);
      return {
        ...normalized,
        has_full_diagnostics: Boolean(normalized.diagnostic_payload),
        diagnostic_payload: undefined,
      };
    })
    .sort(
      (a, b) =>
        a.paper.localeCompare(b.paper) ||
        b.score - a.score ||
        a.updated_at.localeCompare(b.updated_at) ||
        a.email.localeCompare(b.email)
    );
}

export async function fetchStudentDiagnosticRow(
  email: string,
  paper: PaperCode
): Promise<StoredRankingRow | null> {
  const normalizedEmail = normalizeEmail(email);
  const pool = getPool();
  if (pool) {
    return withDbRetry(async () => {
      await ensureTable(pool);
      const result = await pool.query<StoredRankingRow>(
        `
        SELECT email, paper, student_name, score, total_questions, duration_seconds, attempts, topic_scores,
               diagnostic_payload,
               (diagnostic_payload IS NOT NULL) AS has_full_diagnostics,
               updated_at
        FROM seamo_rankings
        WHERE LOWER(email) = $1 AND paper = $2
        LIMIT 1;
        `,
        [normalizedEmail, paper]
      );
      const row = result.rows[0];
      return row ? normalizeRow(row) : null;
    });
  }

  const found = readLocalPreviewRows().find(
    (r) => normalizeEmail(r.email) === normalizedEmail && r.paper === paper
  );
  return found ? normalizeRow(found) : null;
}

function buildRankingResponse(
  paper: PaperCode,
  rows: StoredRankingRow[],
  currentEmail: string | null
): PaperRankingResponse {
  let myRank: number | null = null;
  let myScore: number | null = null;

  const rankings: RankingEntry[] = [];
  let prevScore: number | null = null;
  let currentRank = 0;

  rows.forEach((row, index) => {
    // Standard competition ranking (1, 2, 2, 4) for tied scores
    if (prevScore === null || row.score < prevScore) {
      currentRank = index + 1;
      prevScore = row.score;
    }

    const isCurrentStudent =
      currentEmail !== null && normalizeEmail(row.email) === currentEmail;

    if (isCurrentStudent) {
      myRank = currentRank;
      myScore = row.score;
    }

    rankings.push({
      rank: currentRank,
      censoredName: censorStudentName(row.student_name),
      score: row.score,
      totalQuestions: row.total_questions,
      isCurrentStudent,
    });
  });

  return {
    paper,
    totalParticipants: rankings.length,
    myRank,
    myScore,
    rankings,
  };
}

export async function getPaperRankings(
  rawPaper: unknown,
  rawEmail?: unknown
): Promise<PaperRankingResponse> {
  if (typeof rawPaper !== 'string' || !VALID_PAPERS.has(rawPaper as PaperCode)) {
    throw new ApiError(400, 'Invalid paper code.');
  }
  const paper = rawPaper as PaperCode;

  let verifiedEmail: string | null = null;
  if (typeof rawEmail === 'string' && rawEmail.trim().length > 0) {
    const normalized = normalizeEmail(rawEmail);
    const student = ROSTER_BY_EMAIL.get(normalized);
    if (student && student.paper === paper) {
      verifiedEmail = normalized;
    }
  }

  const rows = await fetchPaperRows(paper);
  return buildRankingResponse(paper, rows, verifiedEmail);
}

export async function submitStudentRanking(
  payload: unknown
): Promise<PaperRankingResponse> {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new ApiError(400, 'Invalid submission payload.');
  }

  const body = payload as Record<string, unknown>;
  if (typeof body.email !== 'string' || body.email.trim().length === 0) {
    throw new ApiError(400, 'Student email is required.');
  }

  const normalizedEmail = normalizeEmail(body.email);
  const student = ROSTER_BY_EMAIL.get(normalizedEmail);
  if (!student) {
    throw new ApiError(403, 'Email is not registered on the camp roster.');
  }

  const expectedCount = PAPER_MAP[student.paper].questionCount;
  if (!Array.isArray(body.questionIds) || body.questionIds.length !== expectedCount) {
    throw new ApiError(400, 'Invalid question set submitted.');
  }

  const uniqueIds = new Set<string>();
  const resolvedQuestions: Question[] = [];
  for (const rawId of body.questionIds) {
    if (typeof rawId !== 'string' || uniqueIds.has(rawId)) {
      throw new ApiError(400, 'Duplicate or invalid question identifier.');
    }
    const q = QUESTION_BY_ID.get(rawId);
    if (!q || q.paper !== student.paper) {
      throw new ApiError(400, 'Question does not belong to the assigned paper.');
    }
    uniqueIds.add(rawId);
    resolvedQuestions.push(q);
  }

  if (
    !body.answers ||
    typeof body.answers !== 'object' ||
    Array.isArray(body.answers)
  ) {
    throw new ApiError(400, 'Answers map is required.');
  }
  const answersMap = body.answers as Record<string, unknown>;

  let durationSeconds: number | null = null;
  if (
    typeof body.durationSeconds === 'number' &&
    Number.isFinite(body.durationSeconds)
  ) {
    const rounded = Math.round(body.durationSeconds);
    if (rounded >= 0 && rounded <= MAX_DURATION_SECONDS) {
      durationSeconds = rounded;
    }
  }

  // Re-grade every submitted answer authoritatively on the server and compute per-topic totals
  let verifiedScore = 0;
  const topicTallies = new Map<string, { correct: number; total: number }>();
  for (const t of PAPER_MAP[student.paper].topics) {
    topicTallies.set(t.name, { correct: 0, total: 0 });
  }

  const sanitizedAnswers: Record<string, string> = {};
  for (const question of resolvedQuestions) {
    const bucket = topicTallies.get(question.topic) ?? { correct: 0, total: 0 };
    bucket.total += 1;
    const rawAns = answersMap[question.id];
    const studentAnswer =
      typeof rawAns === 'string' ? rawAns.trim().slice(0, 200) : '';
    if (studentAnswer.length > 0) {
      sanitizedAnswers[question.id] = studentAnswer;
      if (isOpenEndedCorrect(studentAnswer, question)) {
        verifiedScore += 1;
        bucket.correct += 1;
      }
    }
    topicTallies.set(question.topic, bucket);
  }

  const sanitizedFlaggedIds: string[] = [];
  if (Array.isArray(body.flaggedIds)) {
    const seenFlags = new Set<string>();
    for (const rawId of body.flaggedIds) {
      if (
        typeof rawId === 'string' &&
        uniqueIds.has(rawId) &&
        !seenFlags.has(rawId)
      ) {
        seenFlags.add(rawId);
        sanitizedFlaggedIds.push(rawId);
      }
    }
  }

  const sanitizedQuestionTimes: Record<string, number> = {};
  if (
    body.questionTimes &&
    typeof body.questionTimes === 'object' &&
    !Array.isArray(body.questionTimes)
  ) {
    for (const [qId, rawSec] of Object.entries(
      body.questionTimes as Record<string, unknown>
    )) {
      if (
        uniqueIds.has(qId) &&
        typeof rawSec === 'number' &&
        Number.isFinite(rawSec)
      ) {
        const rounded = Math.round(rawSec);
        if (rounded > 0 && rounded <= MAX_DURATION_SECONDS) {
          sanitizedQuestionTimes[qId] = rounded;
        }
      }
    }
  }

  let sanitizedAttempt = 0;
  if (typeof body.attempt === 'number' && Number.isFinite(body.attempt)) {
    const rounded = Math.round(body.attempt);
    if (rounded >= 0 && rounded <= 1000) {
      sanitizedAttempt = rounded;
    }
  }

  const topicScores: AdminTopicScore[] = Array.from(topicTallies.entries())
    .filter(([, counts]) => counts.total > 0)
    .map(([topic, counts]) => ({
      topic,
      correct: counts.correct,
      total: counts.total,
      accuracy: Math.round((counts.correct / counts.total) * 100),
    }));

  const diagnosticPayload: StoredDiagnosticPayload = {
    questionIds: resolvedQuestions.map((q) => q.id),
    answers: sanitizedAnswers,
    flaggedIds: sanitizedFlaggedIds,
    questionTimes: sanitizedQuestionTimes,
    attempt: sanitizedAttempt,
    durationSeconds,
    submittedAt: new Date().toISOString(),
  };

  await upsertRankingRow(
    normalizedEmail,
    student.paper,
    student.name,
    verifiedScore,
    resolvedQuestions.length,
    durationSeconds,
    topicScores,
    diagnosticPayload
  );

  const rows = await fetchPaperRows(student.paper);
  return buildRankingResponse(student.paper, rows, normalizedEmail);
}

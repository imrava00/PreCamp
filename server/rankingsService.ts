import fs from 'fs';
import os from 'os';
import path from 'path';
import pg from 'pg';
import { PAPER_MAP } from '../src/data/papers.js';
import { QUESTION_BANK } from '../src/data/questions.js';
import { EMBEDDED_ROSTER } from '../src/data/roster.js';
import type {
  PaperCode,
  PaperRankingResponse,
  Question,
  RankingEntry,
  StudentRecord,
} from '../src/types.js';
import { isOpenEndedCorrect } from '../src/utils/answerCheck.js';

const { Pool } = pg;

interface StoredRankingRow {
  email: string;
  paper: PaperCode;
  student_name: string;
  score: number;
  total_questions: number;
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
let tableInitialized = false;

function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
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

function getDatabaseUrl(): string | null {
  const raw =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_URL_NON_POOLING ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.NEON_DATABASE_URL ||
    process.env.SUPABASE_DB_URL ||
    process.env.STORAGE_URL ||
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
        'Database connection string (DATABASE_URL or POSTGRES_URL) is not configured in Vercel.'
      );
    }
    return null;
  }

  if (!sharedPool) {
    const isLocal =
      connectionString.includes('localhost') ||
      connectionString.includes('127.0.0.1');
    sharedPool = new Pool({
      connectionString,
      ssl: isLocal ? false : { rejectUnauthorized: false },
      max: 5,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 10000,
    });
  }
  return sharedPool;
}

async function ensureTable(pool: pg.Pool): Promise<void> {
  if (tableInitialized) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS seamo_rankings (
      email TEXT NOT NULL,
      paper TEXT NOT NULL,
      student_name TEXT NOT NULL,
      score INTEGER NOT NULL CHECK (score >= 0 AND score <= 100),
      total_questions INTEGER NOT NULL DEFAULT 40,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (email, paper)
    );
  `);
  await pool.query(`
    CREATE INDEX IF NOT EXISTS idx_seamo_rankings_paper_score
      ON seamo_rankings (paper, score DESC, updated_at ASC);
  `);
  tableInitialized = true;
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
  const tempPath = `${LOCAL_PREVIEW_STORE_PATH}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(rows), 'utf-8');
  fs.renameSync(tempPath, LOCAL_PREVIEW_STORE_PATH);
}

async function upsertRankingRow(
  email: string,
  paper: PaperCode,
  studentName: string,
  score: number,
  totalQuestions: number
): Promise<void> {
  const pool = getPool();
  if (pool) {
    await ensureTable(pool);
    await pool.query(
      `
      INSERT INTO seamo_rankings (email, paper, student_name, score, total_questions, updated_at)
      VALUES ($1, $2, $3, $4, $5, NOW())
      ON CONFLICT (email, paper) DO UPDATE SET
        student_name = EXCLUDED.student_name,
        total_questions = EXCLUDED.total_questions,
        updated_at = CASE
          WHEN EXCLUDED.score > seamo_rankings.score THEN NOW()
          ELSE seamo_rankings.updated_at
        END,
        score = GREATEST(seamo_rankings.score, EXCLUDED.score);
      `,
      [email, paper, studentName, score, totalQuestions]
    );
    return;
  }

  // Local AI Studio preview store when no DATABASE_URL is configured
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
      updated_at: improved ? nowIso : existing.updated_at,
    };
  }
  writeLocalPreviewRows(rows);
}

async function fetchPaperRows(paper: PaperCode): Promise<StoredRankingRow[]> {
  const pool = getPool();
  if (pool) {
    await ensureTable(pool);
    const result = await pool.query<StoredRankingRow>(
      `
      SELECT email, paper, student_name, score, total_questions, updated_at
      FROM seamo_rankings
      WHERE paper = $1
      ORDER BY score DESC, updated_at ASC, email ASC;
      `,
      [paper]
    );
    return result.rows.map((r) => ({
      ...r,
      score: Number(r.score),
      total_questions: Number(r.total_questions),
    }));
  }

  return readLocalPreviewRows()
    .filter((r) => r.paper === paper)
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.updated_at.localeCompare(b.updated_at) ||
        a.email.localeCompare(b.email)
    );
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

  // Re-grade every submitted answer authoritatively on the server
  let verifiedScore = 0;
  for (const question of resolvedQuestions) {
    const rawAns = answersMap[question.id];
    const studentAnswer = typeof rawAns === 'string' ? rawAns.trim() : '';
    if (studentAnswer.length > 0 && isOpenEndedCorrect(studentAnswer, question)) {
      verifiedScore += 1;
    }
  }

  await upsertRankingRow(
    normalizedEmail,
    student.paper,
    student.name,
    verifiedScore,
    resolvedQuestions.length
  );

  const rows = await fetchPaperRows(student.paper);
  return buildRankingResponse(student.paper, rows, normalizedEmail);
}

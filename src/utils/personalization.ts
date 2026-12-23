import { PAPER_MAP, getTopicAdvice } from '../data/papers';
import { QUESTION_BANK } from '../data/questions';
import type {
  DiagnosticReport,
  Question,
  SavedSession,
  StudentRecord,
  TopicDiagnostic,
} from '../types';
import { isOpenEndedCorrect } from './answerCheck';

const SESSION_PREFIX = 'seamo_x_session_v19_';
const REPORT_PREFIX = 'seamo_x_report_v19_';
const ATTEMPT_PREFIX = 'seamo_x_attempt_v20_';

const QUESTION_BY_ID = new Map<string, Question>(
  QUESTION_BANK.map((q) => [q.id, q])
);

const DIFFICULTY_ORDER: Question['difficulty'][] = [
  'Foundation',
  'Intermediate',
  'Challenge',
];

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/** Simple deterministic string hash (FNV-1a 32-bit) */
function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** Deterministic PRNG (Mulberry32) */
function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Generates a short human-readable variant code uniquely tied to a student email,
 * paper, and attempt (e.g., "C-48F2") so organizers can identify each student's
 * unique 40-question draw.
 */
export function getVariantCode(student: StudentRecord, attempt = 0): string {
  const seed = hashString(
    `${normalizeEmail(student.email)}:${student.paper}:v2:${attempt}`
  );
  const hex = seed.toString(16).toUpperCase().padStart(8, '0').slice(0, 4);
  return `${student.paper}-${hex}`;
}

/**
 * Builds a unique, topic-and-difficulty-balanced 40-question worksheet sampled
 * from the paper's 80-question bank for a given student and attempt.
 * Each (topic, difficulty) bucket in the 80-question bank is exactly 2x the target
 * paper size, so stratified sampling picks half of each bucket and then shuffles
 * within each difficulty tier (Foundation -> Intermediate -> Challenge).
 */
export function buildStudentWorksheet(
  student: StudentRecord,
  attempt = 0
): Question[] {
  const normalized = normalizeEmail(student.email);
  const seed = hashString(
    `${normalized}:seamo-x:${student.paper}:v2:${attempt}`
  );
  const rng = createRng(seed);

  const paperMeta = PAPER_MAP[student.paper];
  const pool = QUESTION_BANK.filter((q) => q.paper === student.paper);
  const targetCount = paperMeta.questionCount;

  let selected: Question[];

  if (pool.length <= targetCount) {
    selected = [...pool];
  } else {
    selected = [];
    for (const topicMeta of paperMeta.topics) {
      for (const difficulty of DIFFICULTY_ORDER) {
        const bucket = pool.filter(
          (q) => q.topic === topicMeta.name && q.difficulty === difficulty
        );
        if (bucket.length === 0) continue;
        const pickCount = Math.round((bucket.length * targetCount) / pool.length);
        const shuffledBucket = deterministicShuffle(bucket, rng);
        selected.push(...shuffledBucket.slice(0, pickCount));
      }
    }
  }

  const foundation = deterministicShuffle(
    selected.filter((q) => q.difficulty === 'Foundation'),
    rng
  );
  const intermediate = deterministicShuffle(
    selected.filter((q) => q.difficulty === 'Intermediate'),
    rng
  );
  const challenge = deterministicShuffle(
    selected.filter((q) => q.difficulty === 'Challenge'),
    rng
  );

  return [...foundation, ...intermediate, ...challenge];
}

/** Restores exact questions from saved IDs, returning null if any ID is invalid. */
export function getQuestionsByIds(ids: string[]): Question[] | null {
  const resolved: Question[] = [];
  for (const id of ids) {
    const q = QUESTION_BY_ID.get(id);
    if (!q) return null;
    resolved.push(q);
  }
  return resolved;
}

export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
  return `${secs}s`;
}

export function evaluateWorksheet(
  student: StudentRecord,
  questions: Question[],
  answers: Record<string, string>,
  flaggedIds: string[],
  attempt = 0,
  durationSeconds?: number,
  questionTimes?: Record<string, number>
): DiagnosticReport {
  const paperMeta = PAPER_MAP[student.paper];
  const flaggedSet = new Set(flaggedIds);

  const topicStats = new Map<
    string,
    { correct: number; total: number; unanswered: number; totalSeconds: number }
  >();

  for (const t of paperMeta.topics) {
    topicStats.set(t.name, { correct: 0, total: 0, unanswered: 0, totalSeconds: 0 });
  }

  let score = 0;

  const reviewItems = questions.map((question, idx) => {
    const studentAnswer = (answers[question.id] ?? '').trim();
    const isBlank = studentAnswer.length === 0;
    const isCorrect = !isBlank && isOpenEndedCorrect(studentAnswer, question);
    const timeSpent = questionTimes?.[question.id];

    if (isCorrect) score += 1;

    const existing = topicStats.get(question.topic) ?? {
      correct: 0,
      total: 0,
      unanswered: 0,
      totalSeconds: 0,
    };
    existing.total += 1;
    if (isCorrect) existing.correct += 1;
    if (isBlank) existing.unanswered += 1;
    if (typeof timeSpent === 'number' && timeSpent > 0) {
      existing.totalSeconds += timeSpent;
    }
    topicStats.set(question.topic, existing);

    return {
      number: idx + 1,
      question,
      studentAnswer,
      isCorrect,
      isFlagged: flaggedSet.has(question.id),
      ...(typeof timeSpent === 'number' && timeSpent > 0
        ? { timeSpentSeconds: Math.round(timeSpent) }
        : {}),
    };
  });

  const topicBreakdown: TopicDiagnostic[] = Array.from(topicStats.entries())
    .filter(([, stats]) => stats.total > 0)
    .map(([topic, stats]) => {
      const accuracy = Math.round((stats.correct / stats.total) * 100);
      let status: TopicDiagnostic['status'] = 'Mastered';
      if (accuracy < 60) {
        status = 'Needs Focus';
      } else if (accuracy < 85) {
        status = 'Developing';
      }
      return {
        topic,
        correct: stats.correct,
        total: stats.total,
        unanswered: stats.unanswered,
        accuracy,
        status,
        focusAdvice: getTopicAdvice(student.paper, topic),
        ...(stats.totalSeconds > 0
          ? { avgSeconds: Math.round(stats.totalSeconds / stats.total) }
          : {}),
      };
    });

  const weakestTopics = [...topicBreakdown]
    .sort((a, b) => a.accuracy - b.accuracy || b.total - b.correct - (a.total - a.correct))
    .filter((t) => t.accuracy < 100);

  const totalQuestions = questions.length;
  const accuracy =
    totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
  const cleanDuration =
    typeof durationSeconds === 'number' && durationSeconds > 0
      ? Math.round(durationSeconds)
      : undefined;
  const avgSecondsPerQuestion =
    cleanDuration !== undefined && totalQuestions > 0
      ? Math.round(cleanDuration / totalQuestions)
      : undefined;

  return {
    email: normalizeEmail(student.email),
    studentName: student.name,
    grade: student.grade,
    paper: student.paper,
    paperTitle: paperMeta.title,
    gradesBand: paperMeta.grades,
    submittedAt: new Date().toISOString(),
    score,
    totalQuestions,
    accuracy,
    weakestTopics,
    topicBreakdown,
    reviewItems,
    variantCode: getVariantCode(student, attempt),
    ...(cleanDuration !== undefined ? { durationSeconds: cleanDuration } : {}),
    ...(avgSecondsPerQuestion !== undefined ? { avgSecondsPerQuestion } : {}),
  };
}

/* ---------- Session, Attempt & Report Local Persistence ---------- */

export function loadAttemptCount(email: string): number {
  try {
    const raw = window.localStorage.getItem(
      `${ATTEMPT_PREFIX}${normalizeEmail(email)}`
    );
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function saveAttemptCount(email: string, attempt: number): void {
  try {
    window.localStorage.setItem(
      `${ATTEMPT_PREFIX}${normalizeEmail(email)}`,
      String(attempt)
    );
  } catch {
    // Ignore storage quota issues
  }
}

export function saveSession(session: SavedSession): void {
  try {
    window.localStorage.setItem(
      `${SESSION_PREFIX}${normalizeEmail(session.email)}`,
      JSON.stringify(session)
    );
  } catch {
    // Ignore storage quota issues
  }
}

export function loadSession(email: string): SavedSession | null {
  try {
    const raw = window.localStorage.getItem(
      `${SESSION_PREFIX}${normalizeEmail(email)}`
    );
    if (!raw) return null;
    return JSON.parse(raw) as SavedSession;
  } catch {
    return null;
  }
}

export function clearSession(email: string): void {
  try {
    window.localStorage.removeItem(
      `${SESSION_PREFIX}${normalizeEmail(email)}`
    );
  } catch {
    // Ignore
  }
}

export function saveReport(report: DiagnosticReport): void {
  try {
    window.localStorage.setItem(
      `${REPORT_PREFIX}${normalizeEmail(report.email)}`,
      JSON.stringify(report)
    );
  } catch {
    // Ignore
  }
}

export function loadReport(email: string): DiagnosticReport | null {
  try {
    const raw = window.localStorage.getItem(
      `${REPORT_PREFIX}${normalizeEmail(email)}`
    );
    if (!raw) return null;
    return JSON.parse(raw) as DiagnosticReport;
  } catch {
    return null;
  }
}

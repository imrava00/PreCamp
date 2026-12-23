import type { PaperCode, PaperRankingResponse } from '../types';

function extractErrorMessage(errBody: unknown, fallback: string): string {
  if (!errBody || typeof errBody !== 'object') return fallback;
  const record = errBody as { error?: unknown; message?: unknown };
  if (typeof record.error === 'string' && record.error.trim().length > 0) {
    return record.error;
  }
  if (record.error && typeof record.error === 'object' && 'message' in record.error) {
    const nested = (record.error as { message?: unknown }).message;
    if (typeof nested === 'string' && nested.trim().length > 0) {
      return nested;
    }
  }
  if (typeof record.message === 'string' && record.message.trim().length > 0) {
    return record.message;
  }
  return fallback;
}

export async function fetchPaperRanking(
  paper: PaperCode,
  email: string
): Promise<PaperRankingResponse> {
  const params = new URLSearchParams({
    paper,
    email: email.trim().toLowerCase(),
  });
  const res = await fetch(`/api/rankings?${params.toString()}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  if (!res.ok) {
    let message = 'Unable to load paper ranking.';
    try {
      const errBody: unknown = await res.json();
      message = extractErrorMessage(errBody, message);
    } catch {
      // Ignore JSON parse errors
    }
    throw new Error(message);
  }

  return (await res.json()) as PaperRankingResponse;
}

export async function submitPaperRanking(
  email: string,
  questionIds: string[],
  answers: Record<string, string>
): Promise<PaperRankingResponse> {
  const res = await fetch('/api/rankings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
      questionIds,
      answers,
    }),
  });

  if (!res.ok) {
    let message = 'Unable to save score to paper ranking.';
    try {
      const errBody: unknown = await res.json();
      message = extractErrorMessage(errBody, message);
    } catch {
      // Ignore JSON parse errors
    }
    throw new Error(message);
  }

  return (await res.json()) as PaperRankingResponse;
}

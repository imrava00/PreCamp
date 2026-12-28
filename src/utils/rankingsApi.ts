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

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

class NonRetryableError extends Error {}

async function fetchWithRetry(
  input: string,
  init: RequestInit,
  fallbackError: string,
  maxRetries = 2
): Promise<PaperRankingResponse> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(input, init);
      if (res.ok) {
        return (await res.json()) as PaperRankingResponse;
      }

      let message = fallbackError;
      try {
        const errBody: unknown = await res.json();
        message = extractErrorMessage(errBody, fallbackError);
      } catch {
        // Ignore JSON parse errors
      }

      const retryable = res.status >= 500 || res.status === 429;
      if (!retryable) {
        throw new NonRetryableError(message);
      }
      if (attempt === maxRetries) {
        throw new Error(message);
      }
      lastError = new Error(message);
    } catch (err) {
      if (err instanceof NonRetryableError) {
        throw new Error(err.message);
      }
      const errorObj = err instanceof Error ? err : new Error(fallbackError);
      if (attempt === maxRetries) {
        throw errorObj;
      }
      lastError = errorObj;
    }

    await wait(500 * (attempt + 1) * (attempt + 1));
  }

  throw lastError ?? new Error(fallbackError);
}

export async function fetchPaperRanking(
  paper: PaperCode,
  email: string
): Promise<PaperRankingResponse> {
  const params = new URLSearchParams({
    paper,
    email: email.trim().toLowerCase(),
  });
  return fetchWithRetry(
    `/api/rankings?${params.toString()}`,
    {
      method: 'GET',
      headers: { Accept: 'application/json' },
    },
    'Unable to load paper ranking.',
    2
  );
}

export async function submitPaperRanking(
  email: string,
  questionIds: string[],
  answers: Record<string, string>,
  durationSeconds?: number,
  extras?: {
    flaggedIds?: string[];
    questionTimes?: Record<string, number>;
    attempt?: number;
  }
): Promise<PaperRankingResponse> {
  return fetchWithRetry(
    '/api/rankings',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        questionIds,
        answers,
        ...(typeof durationSeconds === 'number'
          ? { durationSeconds: Math.max(0, Math.round(durationSeconds)) }
          : {}),
        ...(extras?.flaggedIds ? { flaggedIds: extras.flaggedIds } : {}),
        ...(extras?.questionTimes ? { questionTimes: extras.questionTimes } : {}),
        ...(typeof extras?.attempt === 'number' ? { attempt: extras.attempt } : {}),
      }),
    },
    'Unable to save score to paper ranking.',
    2
  );
}

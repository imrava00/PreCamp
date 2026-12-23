import type { PaperCode, PaperRankingResponse } from '../types';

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
      const errBody = (await res.json()) as { error?: string };
      if (errBody.error) message = errBody.error;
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
      const errBody = (await res.json()) as { error?: string };
      if (errBody.error) message = errBody.error;
    } catch {
      // Ignore JSON parse errors
    }
    throw new Error(message);
  }

  return (await res.json()) as PaperRankingResponse;
}

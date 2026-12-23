import {
  ApiError,
  getPaperRankings,
  submitStudentRanking,
} from '../server/rankingsService.js';

interface VercelLikeRequest {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface VercelLikeResponse {
  status: (code: number) => VercelLikeResponse;
  setHeader: (name: string, value: string) => void;
  json: (payload: unknown) => void;
}

function getSingleQueryParam(
  query: Record<string, string | string[] | undefined> | undefined,
  key: string
): string | undefined {
  const val = query?.[key];
  return Array.isArray(val) ? val[0] : val;
}

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  res.setHeader('Cache-Control', 'no-store');

  try {
    if (req.method === 'GET') {
      const paper = getSingleQueryParam(req.query, 'paper');
      const email = getSingleQueryParam(req.query, 'email');
      const data = await getPaperRankings(paper, email);
      res.status(200).json(data);
      return;
    }

    if (req.method === 'POST') {
      let body = req.body;
      if (typeof body === 'string') {
        try {
          body = JSON.parse(body);
        } catch {
          res.status(400).json({ error: 'Invalid JSON body.' });
          return;
        }
      }
      const data = await submitStudentRanking(body);
      res.status(200).json(data);
      return;
    }

    res.setHeader('Allow', 'GET, POST');
    res.status(405).json({ error: 'Method not allowed.' });
  } catch (err) {
    if (err instanceof ApiError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    console.error('Rankings API error:', err);
    res.status(500).json({ error: 'Failed to process ranking request.' });
  }
}

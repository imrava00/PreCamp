import {
  getAdminAuthMode,
  getAdminDashboardData,
  getAdminStudentDiagnostic,
  handleAdminAuthAction,
  requireAdminAuth,
  verifyAdminBearerHeader,
} from '../server/adminService.js';
import { ApiError } from '../server/rankingsService.js';

interface VercelLikeRequest {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
  body?: unknown;
}

interface VercelLikeResponse {
  status: (code: number) => VercelLikeResponse;
  setHeader: (name: string, value: string) => void;
  json: (payload: unknown) => void;
}

function getHeader(
  headers: Record<string, string | string[] | undefined> | undefined,
  name: string
): string | undefined {
  if (!headers) return undefined;
  const val = headers[name] ?? headers[name.toLowerCase()];
  return Array.isArray(val) ? val[0] : val;
}

function getSingleQueryParam(
  query: Record<string, string | string[] | undefined> | undefined,
  key: string
): string | undefined {
  const val = query?.[key];
  return Array.isArray(val) ? val[0] : val;
}

function getClientKey(req: VercelLikeRequest): string {
  const forwarded = getHeader(req.headers, 'x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return req.socket?.remoteAddress ?? 'unknown';
}

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  res.setHeader('Cache-Control', 'no-store');

  try {
    if (req.method === 'GET') {
      const authHeader = getHeader(req.headers, 'authorization');
      const resource = getSingleQueryParam(req.query, 'resource');

      if (resource === 'status') {
        const mode = await getAdminAuthMode();
        const authenticated = await verifyAdminBearerHeader(authHeader);
        res.status(200).json({ mode, authenticated });
        return;
      }

      await requireAdminAuth(authHeader);

      if (resource === 'diagnostic') {
        const email = getSingleQueryParam(req.query, 'email');
        const paper = getSingleQueryParam(req.query, 'paper');
        const data = await getAdminStudentDiagnostic(email, paper);
        res.status(200).json(data);
        return;
      }

      const data = await getAdminDashboardData();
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
      const result = await handleAdminAuthAction(body, getClientKey(req));
      res.status(200).json(result);
      return;
    }

    res.setHeader('Allow', 'GET, POST');
    res.status(405).json({ error: 'Method not allowed.' });
  } catch (err) {
    if (err instanceof ApiError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    console.error('Admin API error:', err);
    res.status(500).json({ error: 'Failed to process admin request.' });
  }
}

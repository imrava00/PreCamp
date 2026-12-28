import type {
  AdminAuthMode,
  AdminDashboardResponse,
  AdminStudentDiagnosticResponse,
  PaperCode,
} from '../types';

export interface AdminAuthStatusResponse {
  mode: AdminAuthMode;
  authenticated: boolean;
}

export interface AdminAuthSessionResponse {
  token: string;
  expiresAt: string;
  mode: AdminAuthMode;
}

export class AdminApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function parseErrorMessage(
  res: Response,
  fallback: string
): Promise<string> {
  try {
    const body = (await res.json()) as { error?: unknown; message?: unknown };
    if (typeof body?.error === 'string' && body.error.trim().length > 0) {
      return body.error;
    }
    if (typeof body?.message === 'string' && body.message.trim().length > 0) {
      return body.message;
    }
  } catch {
    // Ignore non-JSON error bodies
  }
  return fallback;
}

export async function fetchAdminAuthStatus(
  token?: string | null
): Promise<AdminAuthStatusResponse> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch('/api/admin?resource=status', {
    method: 'GET',
    headers,
  });
  if (!res.ok) {
    throw new AdminApiError(
      res.status,
      await parseErrorMessage(res, 'Unable to check admin status.')
    );
  }
  return (await res.json()) as AdminAuthStatusResponse;
}

export async function setupAdminPassword(
  password: string
): Promise<AdminAuthSessionResponse> {
  const res = await fetch('/api/admin', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ action: 'setup', password }),
  });
  if (!res.ok) {
    throw new AdminApiError(
      res.status,
      await parseErrorMessage(res, 'Unable to set up admin password.')
    );
  }
  return (await res.json()) as AdminAuthSessionResponse;
}

export async function loginAdmin(
  password: string
): Promise<AdminAuthSessionResponse> {
  const res = await fetch('/api/admin', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ action: 'login', password }),
  });
  if (!res.ok) {
    throw new AdminApiError(
      res.status,
      await parseErrorMessage(res, 'Admin sign-in failed.')
    );
  }
  return (await res.json()) as AdminAuthSessionResponse;
}

export async function fetchAdminResults(
  token: string
): Promise<AdminDashboardResponse> {
  const res = await fetch('/api/admin', {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) {
    throw new AdminApiError(
      res.status,
      await parseErrorMessage(res, 'Unable to load student results.')
    );
  }
  return (await res.json()) as AdminDashboardResponse;
}

export async function fetchAdminStudentDiagnostic(
  token: string,
  email: string,
  paper: PaperCode
): Promise<AdminStudentDiagnosticResponse> {
  const params = new URLSearchParams({
    resource: 'diagnostic',
    email: email.trim().toLowerCase(),
    paper,
  });
  const res = await fetch(`/api/admin?${params.toString()}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) {
    throw new AdminApiError(
      res.status,
      await parseErrorMessage(res, 'Unable to load student diagnostics.')
    );
  }
  return (await res.json()) as AdminStudentDiagnosticResponse;
}

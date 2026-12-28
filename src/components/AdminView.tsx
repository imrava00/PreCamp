import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  FileBarChart2,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { PAPER_MAP, getTopicAdvice } from '../data/papers';
import type {
  AdminAuthMode,
  AdminDashboardResponse,
  AdminStudentDiagnosticResponse,
  AdminStudentResult,
  DiagnosticReport,
  PaperCode,
  PaperRankingResponse,
} from '../types';
import {
  AdminApiError,
  fetchAdminAuthStatus,
  fetchAdminResults,
  fetchAdminStudentDiagnostic,
  loginAdmin,
  setupAdminPassword,
} from '../utils/adminApi';
import {
  evaluateWorksheet,
  formatDuration,
  getQuestionsByIds,
} from '../utils/personalization';
import { MathText } from './MathText';
import { ReportView } from './ReportView';

type StatusFilter = 'all' | 'submitted' | 'pending';
type SortOption = 'score' | 'paper_rank' | 'name' | 'recent' | 'duration';

interface AdminViewProps {
  token: string | null;
  onAuthSuccess: (token: string) => void;
  onSignOut: () => void;
  onBackToPortal: () => void;
}

const PAPER_ORDER: Record<PaperCode, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
  E: 4,
  F: 5,
};

function sanitizeCsvCell(raw: string | number | null | undefined): string {
  const str = raw === null || raw === undefined ? '' : String(raw);
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

function formatSubmittedTimestamp(iso: string | null): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function accuracyColorClass(accuracy: number): string {
  if (accuracy >= 80) return 'text-emerald-300';
  if (accuracy >= 55) return 'text-gold-300';
  return 'text-red-300';
}

function accuracyBarClass(accuracy: number): string {
  if (accuracy >= 80) return 'fill-emerald-400';
  if (accuracy >= 55) return 'fill-gold-400';
  return 'fill-red-400';
}

export function AdminView({
  token,
  onAuthSuccess,
  onSignOut,
  onBackToPortal,
}: AdminViewProps) {
  const [authMode, setAuthMode] = useState<AdminAuthMode | null>(null);
  const [statusLoading, setStatusLoading] = useState(true);
  const [statusError, setStatusError] = useState<string | null>(null);

  const [passwordInput, setPasswordInput] = useState('');
  const [confirmInput, setConfirmInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [dashboard, setDashboard] = useState<AdminDashboardResponse | null>(
    null
  );
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [paperFilter, setPaperFilter] = useState<'ALL' | PaperCode>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('score');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedKey, setExpandedKey] = useState<string | null>(null);

  const [selectedStudent, setSelectedStudent] =
    useState<AdminStudentResult | null>(null);
  const [diagnosticData, setDiagnosticData] =
    useState<AdminStudentDiagnosticResponse | null>(null);
  const [diagnosticLoading, setDiagnosticLoading] = useState(false);
  const [diagnosticError, setDiagnosticError] = useState<string | null>(null);

  const loadAuthStatus = useCallback(async () => {
    setStatusLoading(true);
    setStatusError(null);
    try {
      const res = await fetchAdminAuthStatus(token);
      setAuthMode(res.mode);
      if (token && !res.authenticated) {
        onSignOut();
      }
    } catch (err) {
      setStatusError(
        err instanceof Error ? err.message : 'Unable to reach admin service.'
      );
    } finally {
      setStatusLoading(false);
    }
  }, [onSignOut, token]);

  useEffect(() => {
    void loadAuthStatus();
  }, [loadAuthStatus]);

  const loadDashboard = useCallback(
    async (activeToken: string) => {
      setDataLoading(true);
      setDataError(null);
      try {
        const data = await fetchAdminResults(activeToken);
        setDashboard(data);
      } catch (err) {
        if (err instanceof AdminApiError && err.status === 401) {
          onSignOut();
          setAuthError('Session expired. Please sign in again.');
          return;
        }
        setDataError(
          err instanceof Error ? err.message : 'Unable to load student results.'
        );
      } finally {
        setDataLoading(false);
      }
    },
    [onSignOut]
  );

  useEffect(() => {
    if (!token) {
      setDashboard(null);
      setSelectedStudent(null);
      setDiagnosticData(null);
      setDiagnosticError(null);
      return;
    }
    void loadDashboard(token);
  }, [loadDashboard, token]);

  const openStudentDiagnostic = useCallback(
    async (student: AdminStudentResult) => {
      if (!token) return;
      setSelectedStudent(student);
      setDiagnosticData(null);
      setDiagnosticError(null);
      setDiagnosticLoading(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      try {
        const detail = await fetchAdminStudentDiagnostic(
          token,
          student.email,
          student.paper
        );
        setDiagnosticData(detail);
      } catch (err) {
        if (err instanceof AdminApiError && err.status === 401) {
          onSignOut();
          setAuthError('Session expired. Please sign in again.');
          return;
        }
        setDiagnosticError(
          err instanceof Error
            ? err.message
            : 'Unable to load student diagnostics.'
        );
      } finally {
        setDiagnosticLoading(false);
      }
    },
    [onSignOut, token]
  );

  const closeStudentDiagnostic = useCallback(() => {
    setSelectedStudent(null);
    setDiagnosticData(null);
    setDiagnosticError(null);
    setDiagnosticLoading(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const reconstructedReport = useMemo<DiagnosticReport | null>(() => {
    if (!diagnosticData?.payload) return null;
    const questions = getQuestionsByIds(diagnosticData.payload.questionIds);
    if (!questions || questions.length === 0) return null;
    const report = evaluateWorksheet(
      {
        email: diagnosticData.email,
        name: diagnosticData.name,
        paper: diagnosticData.paper,
        grade: diagnosticData.grade,
      },
      questions,
      diagnosticData.payload.answers,
      diagnosticData.payload.flaggedIds,
      diagnosticData.payload.attempt,
      diagnosticData.payload.durationSeconds ??
        diagnosticData.durationSeconds ??
        undefined,
      diagnosticData.payload.questionTimes
    );
    return {
      ...report,
      submittedAt: diagnosticData.payload.submittedAt || diagnosticData.updatedAt,
    };
  }, [diagnosticData]);

  const syntheticRanking = useMemo<PaperRankingResponse | null>(() => {
    if (!diagnosticData) return null;
    return {
      paper: diagnosticData.paper,
      totalParticipants: diagnosticData.paperParticipants,
      myRank: diagnosticData.paperRank,
      myScore: diagnosticData.score,
      rankings: [],
    };
  }, [diagnosticData]);

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!passwordInput) {
      setAuthError('Please enter a password.');
      return;
    }

    if (authMode === 'unclaimed') {
      if (passwordInput.length < 8) {
        setAuthError('Admin password must be at least 8 characters.');
        return;
      }
      if (passwordInput !== confirmInput) {
        setAuthError('Passwords do not match.');
        return;
      }
    }

    setAuthSubmitting(true);
    try {
      const session =
        authMode === 'unclaimed'
          ? await setupAdminPassword(passwordInput)
          : await loginAdmin(passwordInput);
      setPasswordInput('');
      setConfirmInput('');
      setAuthMode(session.mode);
      onAuthSuccess(session.token);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Authentication failed.'
      );
      if (err instanceof AdminApiError && err.status === 409) {
        void loadAuthStatus();
      }
    } finally {
      setAuthSubmitting(false);
    }
  };

  const filteredStudents = useMemo(() => {
    if (!dashboard) return [];
    const q = searchQuery.trim().toLowerCase();

    const list = dashboard.students.filter((student) => {
      if (paperFilter !== 'ALL' && student.paper !== paperFilter) return false;
      if (statusFilter !== 'all' && student.status !== statusFilter) return false;
      if (q.length > 0) {
        const matchesName = student.name.toLowerCase().includes(q);
        const matchesEmail = student.email.toLowerCase().includes(q);
        const matchesGrade = student.grade.toLowerCase().includes(q);
        if (!matchesName && !matchesEmail && !matchesGrade) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'paper_rank') {
        const pDiff = PAPER_ORDER[a.paper] - PAPER_ORDER[b.paper];
        if (pDiff !== 0) return pDiff;
        if (a.status !== b.status) return a.status === 'submitted' ? -1 : 1;
        const scoreDiff = (b.score ?? -1) - (a.score ?? -1);
        if (scoreDiff !== 0) return scoreDiff;
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'recent') {
        if (a.status !== b.status) return a.status === 'submitted' ? -1 : 1;
        const aTime = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
        const bTime = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
        if (bTime !== aTime) return bTime - aTime;
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'duration') {
        const aDur = a.durationSeconds ?? Number.MAX_SAFE_INTEGER;
        const bDur = b.durationSeconds ?? Number.MAX_SAFE_INTEGER;
        if (aDur !== bDur) return aDur - bDur;
        return a.name.localeCompare(b.name);
      }
      // Default: score high-to-low, submitted first
      if (a.status !== b.status) return a.status === 'submitted' ? -1 : 1;
      const scoreDiff = (b.score ?? -1) - (a.score ?? -1);
      if (scoreDiff !== 0) return scoreDiff;
      const pDiff = PAPER_ORDER[a.paper] - PAPER_ORDER[b.paper];
      if (pDiff !== 0) return pDiff;
      return a.name.localeCompare(b.name);
    });
  }, [dashboard, paperFilter, searchQuery, sortBy, statusFilter]);

  const activePaperSummary = useMemo(() => {
    if (!dashboard || paperFilter === 'ALL') return null;
    return (
      dashboard.paperSummaries.find((p) => p.paper === paperFilter) ?? null
    );
  }, [dashboard, paperFilter]);

  const handleExportCsv = () => {
    if (filteredStudents.length === 0) return;

    const headers = [
      'Paper',
      'Rank',
      'Student Name',
      'Email',
      'Grade',
      'Status',
      'Score',
      'Total Questions',
      'Accuracy (%)',
      'Duration',
      'Attempts',
      'Submitted At',
      'Topic Breakdown',
    ];

    const rows = filteredStudents.map((s) => {
      const topicSummary = s.topicScores
        ? s.topicScores
            .map((t) => `${t.topic}: ${t.correct}/${t.total} (${t.accuracy}%)`)
            .join(' | ')
        : '';
      return [
        `Paper ${s.paper}`,
        s.paperRank !== null ? `#${s.paperRank}` : '',
        s.name,
        s.email,
        s.grade,
        s.status === 'submitted' ? 'Submitted' : 'Pending',
        s.score ?? '',
        s.totalQuestions,
        s.accuracy ?? '',
        s.durationSeconds !== null ? formatDuration(s.durationSeconds) : '',
        s.attempts > 0 ? s.attempts : '',
        s.updatedAt ?? '',
        topicSummary,
      ]
        .map(sanitizeCsvCell)
        .join(',');
    });

    const csvContent = [headers.join(','), ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateSlug = new Date().toISOString().slice(0, 10);
    const scopeSlug = paperFilter === 'ALL' ? 'all-papers' : `paper-${paperFilter}`;
    link.href = url;
    link.download = `seamo-x-results-${scopeSlug}-${dateSlug}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setPaperFilter('ALL');
    setStatusFilter('all');
    setSearchQuery('');
    setSortBy('score');
  };

  // Unauthenticated gate (Loading status, First-Run Setup, or Sign-In)
  if (!token) {
    return (
      <section className="mx-auto max-w-[1200px] px-6 py-12 md:px-10 md:py-16">
        <div className="mb-8">
          <button
            type="button"
            onClick={onBackToPortal}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-gold-300 transition-colors hover:text-pure-white whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to student portal
          </button>
        </div>

        <div className="mx-auto max-w-lg rounded-2xl border border-gold-500/25 bg-navy-dark p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-500/30 bg-navy-deep text-gold-400">
              {authMode === 'unclaimed' ? (
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Lock className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <p className="text-xs font-medium text-gold-400">
                STAR GENERATION · Coach Console
              </p>
              <h1 className="text-xl font-bold tracking-tight text-pure-white">
                {authMode === 'unclaimed'
                  ? 'Set up admin password'
                  : 'Admin results sign in'}
              </h1>
            </div>
          </div>

          {statusLoading ? (
            <div className="mt-6 space-y-3" aria-busy="true">
              <div className="h-4 w-3/4 animate-pulse rounded bg-navy" />
              <div className="h-11 w-full animate-pulse rounded-lg bg-navy" />
              <div className="h-11 w-36 animate-pulse rounded-lg bg-navy" />
            </div>
          ) : statusError ? (
            <div className="mt-6 space-y-4">
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-red-400/40 bg-red-950/60 px-3.5 py-3 text-sm text-red-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
                <span>{statusError}</span>
              </div>
              <button
                type="button"
                onClick={() => void loadAuthStatus()}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-400 whitespace-nowrap"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Retry
              </button>
            </div>
          ) : (
            <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4" noValidate>
              <p className="text-sm leading-relaxed text-cloud-200/85">
                {authMode === 'unclaimed'
                  ? 'Create a coach password to protect student results. You can also set ADMIN_PASSWORD in your deployment environment variables at any time to override it.'
                  : 'Enter your coach admin password to view full uncensored student scores, rankings, pacing, and topic diagnostics across all six papers.'}
              </p>

              <div>
                <label
                  htmlFor="admin-password-input"
                  className="block text-xs font-medium text-cloud-200"
                >
                  {authMode === 'unclaimed' ? 'New admin password' : 'Admin password'}
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="admin-password-input"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={
                      authMode === 'unclaimed' ? 'new-password' : 'current-password'
                    }
                    placeholder={
                      authMode === 'unclaimed'
                        ? 'Minimum 8 characters'
                        : 'Enter admin password'
                    }
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      if (authError) setAuthError(null);
                    }}
                    className="min-h-[44px] w-full rounded-lg border border-gold-500/30 bg-pure-white pl-3.5 pr-11 text-sm text-navy-deep placeholder:text-cloud-400 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-navy/70 transition-colors hover:text-navy-deep"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {authMode === 'unclaimed' && (
                <div>
                  <label
                    htmlFor="admin-password-confirm"
                    className="block text-xs font-medium text-cloud-200"
                  >
                    Confirm password
                  </label>
                  <input
                    id="admin-password-confirm"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Re-enter admin password"
                    value={confirmInput}
                    onChange={(e) => {
                      setConfirmInput(e.target.value);
                      if (authError) setAuthError(null);
                    }}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-gold-500/30 bg-pure-white px-3.5 text-sm text-navy-deep placeholder:text-cloud-400 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                  />
                </div>
              )}

              {authError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-red-400/40 bg-red-950/60 px-3 py-2.5 text-sm text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-400 disabled:opacity-60 whitespace-nowrap"
              >
                {authSubmitting
                  ? 'Verifying...'
                  : authMode === 'unclaimed'
                    ? 'Save password & open dashboard'
                    : 'Sign in to dashboard'}
              </button>
            </form>
          )}
        </div>
      </section>
    );
  }

  const completionPct =
    dashboard && dashboard.totalRegistered > 0
      ? Math.round((dashboard.totalSubmitted / dashboard.totalRegistered) * 100)
      : 0;

  const pendingCount = dashboard
    ? Math.max(0, dashboard.totalRegistered - dashboard.totalSubmitted)
    : 0;

  // Individual Student Diagnostics Inspector View
  if (selectedStudent) {
    if (diagnosticLoading) {
      return (
        <section className="mx-auto max-w-[1040px] px-6 py-10 md:px-10 md:py-12">
          <button
            type="button"
            onClick={closeStudentDiagnostic}
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-cloud-300 transition-colors hover:text-gold-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to admin results
          </button>
          <div className="space-y-4 rounded-2xl border border-gold-500/25 bg-navy p-8" aria-busy="true">
            <div className="h-5 w-48 animate-pulse rounded bg-navy-light" />
            <div className="h-8 w-72 animate-pulse rounded bg-navy-light" />
            <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-16 animate-pulse rounded-lg bg-navy-dark" />
              ))}
            </div>
          </div>
        </section>
      );
    }

    if (diagnosticError) {
      return (
        <section className="mx-auto max-w-[1040px] px-6 py-10 md:px-10 md:py-12">
          <button
            type="button"
            onClick={closeStudentDiagnostic}
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-cloud-300 transition-colors hover:text-gold-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to admin results
          </button>
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-red-400/40 bg-red-950/60 p-5 text-sm text-red-200"
          >
            <div className="flex items-center gap-2.5">
              <AlertCircle className="h-5 w-5 shrink-0 text-red-300" aria-hidden="true" />
              <span>{diagnosticError}</span>
            </div>
            <button
              type="button"
              onClick={() => void openStudentDiagnostic(selectedStudent)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-gold-500 px-4 py-1.5 text-xs font-semibold text-navy-deep hover:bg-gold-400 whitespace-nowrap"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Retry
            </button>
          </div>
        </section>
      );
    }

    if (reconstructedReport) {
      return (
        <ReportView
          report={reconstructedReport}
          ranking={syntheticRanking}
          rankingLoading={false}
          rankingError={null}
          onRefreshRanking={() => {}}
          onRetake={() => {}}
          onSwitchStudent={closeStudentDiagnostic}
          backLabel="Back to admin results"
          hideRetake
          hideLeaderboard
        />
      );
    }

    if (diagnosticData) {
      const paperMeta = PAPER_MAP[diagnosticData.paper];
      const sortedTopics = [...(diagnosticData.topicScores ?? [])].sort(
        (a, b) => a.accuracy - b.accuracy
      );

      return (
        <section className="mx-auto max-w-[1040px] px-6 py-10 md:px-10 md:py-12">
          <button
            type="button"
            onClick={closeStudentDiagnostic}
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-cloud-300 transition-colors hover:text-gold-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to admin results
          </button>

          <div className="rounded-2xl border border-gold-500/35 bg-navy p-6 text-pure-white md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-pure-white/15 pb-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-gold-400">
                  STAR GENERATION · Coach Diagnostic Summary
                </p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-pure-white sm:text-3xl">
                  {diagnosticData.name}
                </h1>
                <p className="mt-1 text-sm text-cloud-300">
                  {diagnosticData.email} · {diagnosticData.grade} ·{' '}
                  {paperMeta.title} ({paperMeta.grades})
                </p>
              </div>
              <p className="text-xs text-cloud-300 tabular-nums">
                Submitted {formatSubmittedTimestamp(diagnosticData.updatedAt)} ·
                Attempts: {diagnosticData.attempts}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
              <div>
                <p className="text-xs text-cloud-300/80">Total score</p>
                <p className="mt-1 font-mono text-3xl font-semibold text-gold-400 tabular-nums">
                  {diagnosticData.score}
                  <span className="text-lg font-normal text-cloud-300/70">
                    /{diagnosticData.totalQuestions}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-xs text-cloud-300/80">Accuracy</p>
                <p className="mt-1 font-mono text-3xl font-semibold text-pure-white tabular-nums">
                  {diagnosticData.accuracy}%
                </p>
              </div>
              <div>
                <p className="text-xs text-cloud-300/80">{paperMeta.title} rank</p>
                <p className="mt-1 font-mono text-3xl font-semibold text-gold-400 tabular-nums">
                  {diagnosticData.paperRank !== null ? (
                    <>
                      #{diagnosticData.paperRank}
                      <span className="text-lg font-normal text-cloud-300/70">
                        /{diagnosticData.paperParticipants}
                      </span>
                    </>
                  ) : (
                    '—'
                  )}
                </p>
              </div>
              <div>
                <p className="text-xs text-cloud-300/80">Duration</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-pure-white tabular-nums">
                  {diagnosticData.durationSeconds !== null
                    ? formatDuration(diagnosticData.durationSeconds)
                    : '—'}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-gold-500/25 bg-navy-dark p-6 md:p-8">
            <h2 className="text-lg font-bold tracking-tight text-pure-white">
              Topic breakdown &amp; focus advice
            </h2>

            {sortedTopics.length > 0 ? (
              <div className="mt-5 divide-y divide-pure-white/10 border-t border-pure-white/10">
                {sortedTopics.map((topic) => {
                  const statusLabel =
                    topic.accuracy < 60
                      ? 'Needs Focus'
                      : topic.accuracy < 85
                        ? 'Developing'
                        : 'Mastered';
                  return (
                    <div key={topic.topic} className="py-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-semibold text-pure-white">
                            {topic.topic}
                          </h3>
                          <span className="text-cloud-400" aria-hidden="true">
                            ·
                          </span>
                          <span
                            className={`text-xs font-medium ${accuracyColorClass(topic.accuracy)}`}
                          >
                            {statusLabel}
                          </span>
                        </div>
                        <span className="font-mono text-sm font-semibold text-pure-white tabular-nums">
                          {topic.correct}/{topic.total} ({topic.accuracy}%)
                        </span>
                      </div>
                      <svg
                        viewBox="0 0 100 6"
                        preserveAspectRatio="none"
                        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-navy"
                        role="progressbar"
                        aria-label={`${topic.topic} accuracy`}
                        aria-valuenow={Math.min(100, Math.max(0, topic.accuracy))}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <rect
                          x="0"
                          y="0"
                          width={Math.min(100, Math.max(0, topic.accuracy))}
                          height="6"
                          rx="3"
                          className={accuracyBarClass(topic.accuracy)}
                        />
                      </svg>
                      <p className="mt-2 text-xs leading-relaxed text-cloud-200/90">
                        <MathText
                          text={getTopicAdvice(diagnosticData.paper, topic.topic)}
                        />
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="mt-3 text-sm text-cloud-300">
                This submission was recorded before topic-level and question-by-question diagnostic capture was enabled. Any new or retaken submissions automatically store the full 40-question diagnostic report.
              </p>
            )}

            {sortedTopics.length > 0 && (
              <p className="mt-4 border-t border-pure-white/10 pt-4 text-xs text-cloud-300">
                Question-by-question answer review was not stored for this earlier attempt. All new submissions automatically save every submitted answer, flag, and per-question timing for full inspection.
              </p>
            )}
          </div>
        </section>
      );
    }
  }

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-8 md:px-10 md:py-10">
      {/* Top Contextual Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-pure-white/10 pb-6 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-2 text-xs text-cloud-300">
            <button
              type="button"
              onClick={onBackToPortal}
              className="transition-colors hover:text-pure-white"
            >
              Student Portal
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-gold-400">Admin Results</span>
          </div>
          <h1 className="mt-1.5 text-balance text-2xl font-bold tracking-tight text-pure-white sm:text-3xl">
            All student results
          </h1>
          <p className="mt-1 text-xs text-cloud-300 tabular-nums">
            {dashboard
              ? `${dashboard.totalRegistered} registered · ${dashboard.totalSubmitted} submitted · Updated ${formatSubmittedTimestamp(dashboard.generatedAt)}`
              : 'Loading roster and submission records...'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => void loadDashboard(token)}
            disabled={dataLoading}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-pure-white/15 bg-navy-dark px-3.5 py-2 text-xs font-medium text-pure-white transition-colors hover:border-gold-500/45 hover:bg-navy disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${dataLoading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            Refresh
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={!dashboard || filteredStudents.length === 0}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-gold-500 px-4 py-2 text-xs font-semibold text-navy-deep transition-colors hover:bg-gold-400 disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-pure-white/15 px-3.5 py-2 text-xs font-medium text-cloud-200 transition-colors hover:border-red-400/50 hover:text-pure-white whitespace-nowrap shrink-0"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </div>

      {/* Error State */}
      {dataError && (
        <div
          role="alert"
          className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-400/40 bg-red-950/60 px-4 py-3 text-sm text-red-200"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
            <span>{dataError}</span>
          </div>
          <button
            type="button"
            onClick={() => void loadDashboard(token)}
            className="rounded-md bg-red-500/20 px-3 py-1.5 text-xs font-semibold text-red-100 transition-colors hover:bg-red-500/35 whitespace-nowrap"
          >
            Retry
          </button>
        </div>
      )}

      {/* 4-Column Summary KPI Strip */}
      <div className="mt-6 grid grid-cols-2 divide-y divide-pure-white/10 rounded-xl border border-gold-500/20 bg-navy-dark sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="px-5 py-4">
          <p className="text-xs text-cloud-300">Completion</p>
          <p className="mt-1.5 text-2xl font-bold text-pure-white tabular-nums">
            {dashboard ? `${dashboard.totalSubmitted} / ${dashboard.totalRegistered}` : '—'}
          </p>
          <p className="mt-0.5 text-xs text-gold-300 tabular-nums">
            {dashboard ? `${completionPct}% submitted` : 'Loading'}
          </p>
        </div>
        <div className="px-5 py-4">
          <p className="text-xs text-cloud-300">Average score</p>
          <p className="mt-1.5 text-2xl font-bold text-pure-white tabular-nums">
            {dashboard?.averageScore !== null && dashboard?.averageScore !== undefined
              ? `${dashboard.averageScore} / 40`
              : '—'}
          </p>
          <p className="mt-0.5 text-xs text-cloud-300 tabular-nums">
            {dashboard?.averageAccuracy !== null && dashboard?.averageAccuracy !== undefined
              ? `${dashboard.averageAccuracy}% mean accuracy`
              : 'No submissions yet'}
          </p>
        </div>
        <div className="px-5 py-4">
          <p className="text-xs text-cloud-300">Average duration</p>
          <p className="mt-1.5 text-2xl font-bold text-pure-white tabular-nums">
            {dashboard?.averageDurationSeconds !== null &&
            dashboard?.averageDurationSeconds !== undefined
              ? formatDuration(dashboard.averageDurationSeconds)
              : '—'}
          </p>
          <p className="mt-0.5 text-xs text-cloud-300">
            Across timed attempts
          </p>
        </div>
        <div className="px-5 py-4">
          <p className="text-xs text-cloud-300">Pending students</p>
          <p className="mt-1.5 text-2xl font-bold text-pure-white tabular-nums">
            {dashboard ? pendingCount : '—'}
          </p>
          <p className="mt-0.5 text-xs text-cloud-300">
            Not yet submitted
          </p>
        </div>
      </div>

      {/* Division Filter Tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-1.5 rounded-xl border border-pure-white/10 bg-navy-dark p-1.5">
        <button
          type="button"
          onClick={() => {
            setPaperFilter('ALL');
            setExpandedKey(null);
          }}
          className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
            paperFilter === 'ALL'
              ? 'bg-gold-500 font-semibold text-navy-deep'
              : 'text-cloud-200 hover:bg-navy hover:text-pure-white'
          }`}
        >
          All Papers{dashboard ? ` (${dashboard.totalSubmitted}/${dashboard.totalRegistered})` : ''}
        </button>

        {(dashboard?.paperSummaries ?? []).map((summary) => (
          <button
            key={summary.paper}
            type="button"
            onClick={() => {
              setPaperFilter(summary.paper);
              setExpandedKey(null);
            }}
            className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
              paperFilter === summary.paper
                ? 'bg-gold-500 font-semibold text-navy-deep'
                : 'text-cloud-200 hover:bg-navy hover:text-pure-white'
            }`}
          >
            Paper {summary.paper} ({summary.submittedCount}/{summary.registeredCount})
          </button>
        ))}
      </div>

      {/* Selected Division Inline Metadata & Cohort Topic Diagnostics */}
      {activePaperSummary && (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-cloud-300 tabular-nums">
            <span className="font-semibold text-pure-white">
              {activePaperSummary.title}
            </span>
            <span aria-hidden="true">·</span>
            <span>{activePaperSummary.grades}</span>
            <span aria-hidden="true">·</span>
            <span>
              Submitted: {activePaperSummary.submittedCount} /{' '}
              {activePaperSummary.registeredCount}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Average:{' '}
              {activePaperSummary.averageScore !== null
                ? `${activePaperSummary.averageScore}/40 (${activePaperSummary.averageAccuracy}%)`
                : '—'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Highest:{' '}
              {activePaperSummary.highestScore !== null
                ? `${activePaperSummary.highestScore}/40`
                : '—'}
            </span>
          </div>

          {activePaperSummary.topicAverages.length > 0 && (
            <div className="rounded-xl border border-gold-500/20 bg-navy-dark p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
                <h2 className="text-xs font-semibold text-pure-white">
                  {activePaperSummary.title} cohort topic diagnostics
                </h2>
                <span className="text-xs text-cloud-300 tabular-nums">
                  Mean accuracy across {activePaperSummary.topicAverages[0]?.sampleCount ?? 0} tracked submission
                  {(activePaperSummary.topicAverages[0]?.sampleCount ?? 0) === 1 ? '' : 's'}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {activePaperSummary.topicAverages.map((t) => (
                  <div
                    key={t.topic}
                    className="border-t border-pure-white/10 pt-2.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="truncate text-xs font-medium text-pure-white">
                        {t.topic}
                      </p>
                      <span
                        className={`text-xs font-semibold tabular-nums whitespace-nowrap ${accuracyColorClass(t.averageAccuracy)}`}
                      >
                        {t.averageAccuracy}%
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 100 6"
                      preserveAspectRatio="none"
                      className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-navy"
                      role="progressbar"
                      aria-label={`${t.topic} cohort average accuracy`}
                      aria-valuenow={Math.min(100, Math.max(0, t.averageAccuracy))}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <rect
                        x="0"
                        y="0"
                        width={Math.min(100, Math.max(0, t.averageAccuracy))}
                        height="6"
                        rx="3"
                        className={accuracyBarClass(t.averageAccuracy)}
                      />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Search, Status Filter, and Sort Controls */}
      <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cloud-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by student name, email, or grade..."
            aria-label="Search students"
            className="min-h-[42px] w-full rounded-lg border border-pure-white/15 bg-navy-dark pl-10 pr-3.5 text-sm text-pure-white placeholder:text-cloud-400 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/35"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Submission status filter"
            className="inline-flex items-center gap-1 rounded-lg border border-pure-white/15 bg-navy-dark p-1"
          >
            {(
              [
                ['all', 'All'],
                ['submitted', 'Submitted'],
                ['pending', 'Pending'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setStatusFilter(val)}
                className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  statusFilter === val
                    ? 'bg-navy-light text-pure-white'
                    : 'text-cloud-300 hover:text-pure-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-cloud-300">
            <span className="whitespace-nowrap">Sort by</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-[42px] rounded-lg border border-pure-white/15 bg-navy-dark px-3 text-xs font-medium text-pure-white focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/35"
            >
              <option value="score">Score (High to Low)</option>
              <option value="paper_rank">Paper &amp; Rank</option>
              <option value="name">Name (A to Z)</option>
              <option value="recent">Latest Submitted</option>
              <option value="duration">Fastest Time</option>
            </select>
          </label>
        </div>
      </div>

      {/* High-Density Student Results Table */}
      <div className="mt-5 overflow-hidden rounded-xl border border-gold-500/20 bg-navy-dark">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-pure-white/10 bg-navy-deep/70 text-xs font-medium text-cloud-300">
                <th className="w-10 px-3 py-3" aria-label="Expand" />
                <th className="px-3 py-3 whitespace-nowrap">Paper</th>
                <th className="px-3 py-3 text-right whitespace-nowrap">Rank</th>
                <th className="px-3 py-3">Student</th>
                <th className="px-3 py-3 whitespace-nowrap">Grade</th>
                <th className="px-3 py-3 whitespace-nowrap">Status</th>
                <th className="px-3 py-3 text-right whitespace-nowrap">Score</th>
                <th className="px-3 py-3 text-right whitespace-nowrap">Time</th>
                <th className="px-3 py-3 text-right whitespace-nowrap">Submitted</th>
                <th className="px-4 py-3 text-right whitespace-nowrap">Diagnostics</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pure-white/10">
              {dataLoading && !dashboard ? (
                Array.from({ length: 8 }).map((_, idx) => (
                  <tr key={idx} className="h-[52px]">
                    <td colSpan={10} className="px-4 py-3">
                      <div className="h-4 w-full animate-pulse rounded bg-navy" />
                    </td>
                  </tr>
                ))
              ) : filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-6 py-12 text-center">
                    <p className="text-sm font-medium text-pure-white">
                      No students match the current filters.
                    </p>
                    <p className="mt-1 text-xs text-cloud-300">
                      Try clearing your search query or switching to All Papers.
                    </p>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="mt-4 inline-flex min-h-[38px] items-center rounded-lg border border-gold-500/40 px-4 py-1.5 text-xs font-medium text-gold-300 transition-colors hover:bg-gold-500/10 whitespace-nowrap"
                    >
                      Reset filters
                    </button>
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <StudentResultRow
                    key={`${student.email}::${student.paper}`}
                    student={student}
                    isExpanded={
                      expandedKey === `${student.email}::${student.paper}`
                    }
                    onToggleExpand={() => {
                      const key = `${student.email}::${student.paper}`;
                      setExpandedKey((prev) => (prev === key ? null : key));
                    }}
                    onInspectDiagnostic={() => void openStudentDiagnostic(student)}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        {dashboard && filteredStudents.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-pure-white/10 bg-navy-deep/50 px-4 py-2.5 text-xs text-cloud-300 tabular-nums">
            <span>
              Showing {filteredStudents.length} of {dashboard.totalRegistered}{' '}
              students
            </span>
            <span>
              Click any submitted row for topic scores or open View report for full question diagnostics
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

interface StudentResultRowProps {
  student: AdminStudentResult;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onInspectDiagnostic: () => void;
}

function StudentResultRow({
  student,
  isExpanded,
  onToggleExpand,
  onInspectDiagnostic,
}: StudentResultRowProps) {
  const isSubmitted = student.status === 'submitted';

  return (
    <Fragment>
      <tr
        onClick={isSubmitted ? onToggleExpand : undefined}
        className={`transition-colors ${
          isSubmitted
            ? 'cursor-pointer hover:bg-navy/75'
            : 'text-cloud-300/80 hover:bg-navy/35'
        } ${isExpanded ? 'bg-navy/65' : ''}`}
      >
        <td className="px-3 py-3 text-cloud-400">
          {isSubmitted ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleExpand();
              }}
              aria-expanded={isExpanded}
              aria-label={`Toggle topic breakdown for ${student.name}`}
              className="flex h-7 w-7 items-center justify-center rounded-md text-cloud-300 transition-colors hover:bg-navy-light hover:text-pure-white"
            >
              {isExpanded ? (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          ) : (
            <span className="inline-block w-7 text-center text-xs text-cloud-500">
              ·
            </span>
          )}
        </td>

        <td className="px-3 py-3 font-medium text-gold-300 whitespace-nowrap">
          Paper {student.paper}
        </td>

        <td className="px-3 py-3 text-right font-mono text-xs text-cloud-200 tabular-nums whitespace-nowrap">
          {student.paperRank !== null ? `#${student.paperRank}` : '—'}
        </td>

        <td className="px-3 py-3">
          <div className="font-medium text-pure-white">{student.name}</div>
          <div className="text-xs text-cloud-300">{student.email}</div>
        </td>

        <td className="px-3 py-3 text-xs text-cloud-200 whitespace-nowrap">
          {student.grade}
        </td>

        <td className="px-3 py-3 text-xs font-medium whitespace-nowrap">
          {isSubmitted ? (
            <span className="text-emerald-300">Submitted</span>
          ) : (
            <span className="text-cloud-400">Pending</span>
          )}
        </td>

        <td className="px-3 py-3 text-right tabular-nums whitespace-nowrap">
          {student.score !== null && student.accuracy !== null ? (
            <div>
              <span className="font-semibold text-pure-white">
                {student.score} / {student.totalQuestions}
              </span>
              <span
                className={`ml-2 text-xs font-medium ${accuracyColorClass(student.accuracy)}`}
              >
                {student.accuracy}%
              </span>
            </div>
          ) : (
            <span className="text-cloud-400">—</span>
          )}
        </td>

        <td className="px-3 py-3 text-right font-mono text-xs text-cloud-200 tabular-nums whitespace-nowrap">
          {student.durationSeconds !== null
            ? formatDuration(student.durationSeconds)
            : '—'}
        </td>

        <td className="px-3 py-3 text-right text-xs text-cloud-300 tabular-nums whitespace-nowrap">
          {formatSubmittedTimestamp(student.updatedAt)}
        </td>

        <td className="px-4 py-3 text-right whitespace-nowrap">
          {isSubmitted ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onInspectDiagnostic();
              }}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-gold-500/35 bg-navy-deep px-3 py-1 text-xs font-medium text-gold-300 transition-colors hover:border-gold-400 hover:bg-navy-light hover:text-pure-white whitespace-nowrap"
            >
              <FileBarChart2 className="h-3.5 w-3.5" aria-hidden="true" />
              View report
            </button>
          ) : (
            <span className="text-xs text-cloud-500">—</span>
          )}
        </td>
      </tr>

      {isSubmitted && isExpanded && (
        <tr className="bg-navy-deep/75">
          <td colSpan={10} className="px-6 py-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 text-xs text-cloud-300 tabular-nums">
              <span className="font-semibold text-pure-white">
                Topic diagnostic · {student.name}
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <span>
                  Paper {student.paper} Rank:{' '}
                  {student.paperRank !== null
                    ? `#${student.paperRank} of ${student.paperParticipants}`
                    : '—'}{' '}
                  · Attempts: {student.attempts}
                </span>
                <button
                  type="button"
                  onClick={onInspectDiagnostic}
                  className="font-medium text-gold-300 underline decoration-gold-400/60 underline-offset-2 transition-colors hover:text-pure-white whitespace-nowrap"
                >
                  Open full diagnostic report
                </button>
              </div>
            </div>

            {student.topicScores && student.topicScores.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {student.topicScores.map((topic) => (
                  <div
                    key={topic.topic}
                    className="border-t border-pure-white/10 pt-2.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="truncate text-xs font-medium text-pure-white">
                        {topic.topic}
                      </p>
                      <span
                        className={`text-xs font-semibold tabular-nums whitespace-nowrap ${accuracyColorClass(topic.accuracy)}`}
                      >
                        {topic.correct}/{topic.total} ({topic.accuracy}%)
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 100 6"
                      preserveAspectRatio="none"
                      className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-navy"
                      role="progressbar"
                      aria-label={`${topic.topic} accuracy`}
                      aria-valuenow={Math.min(100, Math.max(0, topic.accuracy))}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <rect
                        x="0"
                        y="0"
                        width={Math.min(100, Math.max(0, topic.accuracy))}
                        height="6"
                        rx="3"
                        className={accuracyBarClass(topic.accuracy)}
                      />
                    </svg>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-cloud-300">
                Per-topic breakdown was not recorded for this earlier submission. Future submissions automatically include full topic accuracy and question-level diagnostics.
              </p>
            )}
          </td>
        </tr>
      )}
    </Fragment>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { AdminView } from './components/AdminView';
import { BriefingView } from './components/BriefingView';
import { PortalView } from './components/PortalView';
import { ReportView } from './components/ReportView';
import { WorksheetView } from './components/WorksheetView';
import { EMBEDDED_ROSTER } from './data/roster';
import type {
  AppView,
  DiagnosticReport,
  PaperRankingResponse,
  Question,
  SavedSession,
  StudentRecord,
} from './types';
import {
  buildStudentWorksheet,
  clearSession,
  evaluateWorksheet,
  getQuestionsByIds,
  getVariantCode,
  loadAttemptCount,
  loadReport,
  loadSession,
  normalizeEmail,
  saveAttemptCount,
  saveReport,
  saveSession,
} from './utils/personalization';
import { fetchPaperRanking, submitPaperRanking } from './utils/rankingsApi';

function isAdminRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === '/admin' || window.location.hash === '#admin';
}

export default function App() {
  const [view, setView] = useState<AppView>(() =>
    isAdminRoute() ? 'admin' : 'portal'
  );
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [activeStudent, setActiveStudent] = useState<StudentRecord | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [questionTimes, setQuestionTimes] = useState<Record<string, number>>({});
  const [savedSession, setSavedSession] = useState<SavedSession | null>(null);
  const [activeReport, setActiveReport] = useState<DiagnosticReport | null>(null);
  const [ranking, setRanking] = useState<PaperRankingResponse | null>(null);
  const [rankingLoading, setRankingLoading] = useState(false);
  const [rankingError, setRankingError] = useState<string | null>(null);
  const rankingReqRef = useRef(0);
  const currentQuestionId = questions[currentIndex]?.id ?? null;

  useEffect(() => {
    const handlePopState = () => {
      if (isAdminRoute()) {
        setView('admin');
      } else {
        setView((prev) => (prev === 'admin' ? 'portal' : prev));
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Track active study time per second (pauses automatically when tab is hidden)
  useEffect(() => {
    if (view !== 'worksheet' || !currentQuestionId) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      setElapsedSeconds((prev) => prev + 1);
      setQuestionTimes((prev) => ({
        ...prev,
        [currentQuestionId]: (prev[currentQuestionId] ?? 0) + 1,
      }));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [view, currentQuestionId]);

  const loadRankingForStudent = useCallback(async (student: StudentRecord) => {
    const reqId = ++rankingReqRef.current;
    setRankingLoading(true);
    setRankingError(null);
    try {
      const data = await fetchPaperRanking(student.paper, student.email);
      if (rankingReqRef.current === reqId) {
        setRanking(data);
      }
    } catch (err) {
      if (rankingReqRef.current === reqId) {
        setRankingError(
          err instanceof Error ? err.message : 'Unable to load paper ranking.'
        );
      }
    } finally {
      if (rankingReqRef.current === reqId) {
        setRankingLoading(false);
      }
    }
  }, []);

  // Persist active worksheet progress whenever state changes
  useEffect(() => {
    if (view !== 'worksheet' || !activeStudent || questions.length === 0) return;
    const session: SavedSession = {
      email: normalizeEmail(activeStudent.email),
      paper: activeStudent.paper,
      questionIds: questions.map((q) => q.id),
      answers,
      flaggedIds,
      currentIndex,
      attempt,
      elapsedSeconds,
      questionTimes,
    };
    saveSession(session);
  }, [
    view,
    activeStudent,
    attempt,
    questions,
    answers,
    flaggedIds,
    currentIndex,
    elapsedSeconds,
    questionTimes,
  ]);

  const handleAccessEmail = useCallback(
    (rawEmail: string): { ok: boolean; error?: string } => {
      const normalized = normalizeEmail(rawEmail);
      const match = EMBEDDED_ROSTER.find(
        (s) => normalizeEmail(s.email) === normalized
      );
      if (!match) {
        return {
          ok: false,
          error: `"${rawEmail.trim()}" is not registered for STAR GENERATION SEAMO X Camp.`,
        };
      }

      const storedAttempt = loadAttemptCount(match.email);
      const existingSession = loadSession(match.email);
      const restoredQuestions =
        existingSession && existingSession.paper === match.paper
          ? getQuestionsByIds(existingSession.questionIds)
          : null;
      const built = buildStudentWorksheet(match, storedAttempt);
      const validSession =
        existingSession &&
        restoredQuestions &&
        restoredQuestions.length === built.length
          ? existingSession
          : null;
      const activeAttempt = validSession?.attempt ?? storedAttempt;
      const existingReport = loadReport(match.email);

      setActiveStudent(match);
      setAttempt(activeAttempt);
      setQuestions(validSession && restoredQuestions ? restoredQuestions : built);
      setSavedSession(validSession);
      setActiveReport(existingReport);
      setRanking(null);
      setRankingError(null);
      setView('briefing');
      void loadRankingForStudent(match);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return { ok: true };
    },
    [loadRankingForStudent]
  );

  const handleStartFresh = useCallback(() => {
    if (!activeStudent) return;
    clearSession(activeStudent.email);
    const shouldAdvanceAttempt = Boolean(savedSession || activeReport);
    const nextAttempt = shouldAdvanceAttempt ? attempt + 1 : attempt;
    if (shouldAdvanceAttempt) {
      saveAttemptCount(activeStudent.email, nextAttempt);
      setAttempt(nextAttempt);
    }
    const built = buildStudentWorksheet(activeStudent, nextAttempt);
    setQuestions(built);
    setAnswers({});
    setFlaggedIds([]);
    setCurrentIndex(0);
    setElapsedSeconds(0);
    setQuestionTimes({});
    setSavedSession(null);
    setView('worksheet');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeReport, activeStudent, attempt, savedSession]);

  const handleResume = useCallback(() => {
    if (!savedSession || !activeStudent) return;
    const restored = getQuestionsByIds(savedSession.questionIds);
    const activeQuestions =
      restored && restored.length > 0 ? restored : questions;
    setQuestions(activeQuestions);
    setAttempt(savedSession.attempt ?? attempt);
    setAnswers(savedSession.answers);
    setFlaggedIds(savedSession.flaggedIds);
    setElapsedSeconds(savedSession.elapsedSeconds ?? 0);
    setQuestionTimes(savedSession.questionTimes ?? {});
    setCurrentIndex(
      Math.min(
        Math.max(0, savedSession.currentIndex),
        Math.max(0, activeQuestions.length - 1)
      )
    );
    setView('worksheet');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeStudent, attempt, questions, savedSession]);

  const handleChangeAnswer = useCallback(
    (questionId: string, value: string) => {
      setAnswers((prev) => ({ ...prev, [questionId]: value }));
    },
    []
  );

  const handleClearAnswer = useCallback((questionId: string) => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  }, []);

  const handleToggleFlag = useCallback((questionId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  }, []);

  const handleSubmitWorksheet = useCallback(() => {
    if (!activeStudent) return;
    const report = evaluateWorksheet(
      activeStudent,
      questions,
      answers,
      flaggedIds,
      attempt,
      elapsedSeconds,
      questionTimes
    );
    saveReport(report);
    clearSession(activeStudent.email);
    setSavedSession(null);
    setActiveReport(report);
    setView('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const reqId = ++rankingReqRef.current;
    setRankingLoading(true);
    setRankingError(null);
    void submitPaperRanking(
      activeStudent.email,
      questions.map((q) => q.id),
      answers,
      elapsedSeconds,
      {
        flaggedIds,
        questionTimes,
        attempt,
      }
    )
      .then((data) => {
        if (rankingReqRef.current === reqId) {
          setRanking(data);
        }
      })
      .catch((err) => {
        if (rankingReqRef.current === reqId) {
          setRankingError(
            err instanceof Error
              ? err.message
              : 'Unable to save score to paper ranking.'
          );
        }
      })
      .finally(() => {
        if (rankingReqRef.current === reqId) {
          setRankingLoading(false);
        }
      });
  }, [
    activeStudent,
    answers,
    attempt,
    elapsedSeconds,
    flaggedIds,
    questionTimes,
    questions,
  ]);

  const handleExitWorksheet = useCallback(() => {
    if (activeStudent) {
      setSavedSession(loadSession(activeStudent.email));
    }
    setView('briefing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeStudent]);

  const handleSwitchStudent = useCallback(() => {
    rankingReqRef.current += 1;
    setActiveStudent(null);
    setAttempt(0);
    setQuestions([]);
    setAnswers({});
    setFlaggedIds([]);
    setElapsedSeconds(0);
    setQuestionTimes({});
    setSavedSession(null);
    setActiveReport(null);
    setRanking(null);
    setRankingLoading(false);
    setRankingError(null);
    setView('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goToPortal = useCallback(() => {
    if (window.location.pathname.replace(/\/+$/, '') === '/admin' || window.location.hash === '#admin') {
      window.history.pushState(null, '', '/');
    }
    if (view !== 'portal') {
      handleSwitchStudent();
    }
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 30);
  }, [handleSwitchStudent, view]);

  const goToAdmin = useCallback(() => {
    if (window.location.pathname.replace(/\/+$/, '') !== '/admin') {
      window.history.pushState(null, '', '/admin');
    }
    setView('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAdminSignOut = useCallback(() => {
    setAdminToken(null);
  }, []);

  const activeVariantCode = activeStudent
    ? getVariantCode(activeStudent, attempt)
    : '';

  return (
    <div className="flex min-h-screen flex-col bg-navy-deep text-pure-white">
      {/* Exact 3-Zone Top Bar Contract — Star Generation #19253E Navy Header */}
      <header className="sticky top-0 z-40 border-b border-gold-500/20 bg-navy-deep/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 md:px-10">
          {/* Zone 1: Brand Lockup */}
          <button
            type="button"
            onClick={goToPortal}
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-wide text-pure-white whitespace-nowrap shrink-0"
          >
            <img
              src="/assets/aistudio/tab-icon_c729981f.png"
              alt="STAR GENERATION logo"
              referrerPolicy="no-referrer"
              className="h-9 w-9 shrink-0 object-contain"
            />
            <span>STAR GENERATION</span>
          </button>

          {/* Zone 2: Clean Single-Line Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden sm:flex items-center gap-6 text-sm font-medium text-cloud-200"
          >
            <button
              type="button"
              onClick={goToPortal}
              className={`transition-colors whitespace-nowrap shrink-0 ${
                view !== 'admin'
                  ? 'text-pure-white underline decoration-gold-400 underline-offset-4'
                  : 'hover:text-pure-white'
              }`}
            >
              Student Portal
            </button>
            <button
              type="button"
              onClick={goToAdmin}
              className={`transition-colors whitespace-nowrap shrink-0 ${
                view === 'admin'
                  ? 'text-pure-white underline decoration-gold-400 underline-offset-4'
                  : 'hover:text-pure-white'
              }`}
            >
              Admin
            </button>
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                goToPortal();
                window.setTimeout(() => {
                  document.getElementById('student-email-input')?.focus();
                }, 120);
              }}
              className="inline-flex min-h-[38px] items-center justify-center rounded-lg bg-gold-500 px-4 py-2 text-xs font-semibold text-navy-deep transition-colors duration-150 hover:bg-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep whitespace-nowrap shrink-0"
            >
              Open Worksheet
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {view === 'portal' && (
          <PortalView onAccessEmail={handleAccessEmail} />
        )}

        {view === 'briefing' && activeStudent && (
          <BriefingView
            student={activeStudent}
            questionCount={questions.length}
            variantCode={activeVariantCode}
            savedSession={savedSession}
            previousReport={activeReport}
            ranking={ranking}
            rankingLoading={rankingLoading}
            rankingError={rankingError}
            onRefreshRanking={() => void loadRankingForStudent(activeStudent)}
            onStartFresh={handleStartFresh}
            onResume={handleResume}
            onViewReport={() => {
              setView('report');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSwitchStudent={handleSwitchStudent}
          />
        )}

        {view === 'worksheet' && activeStudent && (
          <WorksheetView
            student={activeStudent}
            variantCode={activeVariantCode}
            questions={questions}
            answers={answers}
            flaggedIds={flaggedIds}
            currentIndex={currentIndex}
            elapsedSeconds={elapsedSeconds}
            onChangeAnswer={handleChangeAnswer}
            onClearAnswer={handleClearAnswer}
            onToggleFlag={handleToggleFlag}
            onChangeIndex={setCurrentIndex}
            onSubmit={handleSubmitWorksheet}
            onExit={handleExitWorksheet}
          />
        )}

        {view === 'report' && activeReport && (
          <ReportView
            report={activeReport}
            ranking={ranking}
            rankingLoading={rankingLoading}
            rankingError={rankingError}
            onRefreshRanking={() => {
              if (activeStudent) {
                void loadRankingForStudent(activeStudent);
              }
            }}
            onRetake={handleStartFresh}
            onSwitchStudent={handleSwitchStudent}
          />
        )}

        {view === 'admin' && (
          <AdminView
            token={adminToken}
            onAuthSuccess={setAdminToken}
            onSignOut={handleAdminSignOut}
            onBackToPortal={goToPortal}
          />
        )}
      </main>

      {/* Star Generation Signature Navy-to-Gold Footer */}
      <footer className="border-t border-gold-500/25 bg-gradient-to-b from-navy to-gold-1000 text-pure-white">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-5 px-6 py-7 text-xs text-gold-200 md:flex-row md:items-center md:px-10">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2.5">
              <img
                src="/assets/aistudio/tab-icon_c729981f.png"
                alt="STAR GENERATION logo"
                referrerPolicy="no-referrer"
                className="h-6 w-6 shrink-0 object-contain"
              />
              <p className="font-semibold tracking-wide text-pure-white">
                STAR GENERATION · Pre-camp Diagnostics for SEAMO X
              </p>
            </div>
            <p className="max-w-xl leading-relaxed text-gold-200/90">
              Ruko Northbridge Business Center blok A6 no. 17, Jl. BSD Raya Utama, Tangerang, Banten, 15331
            </p>
          </div>

          <div className="flex flex-col gap-1.5 text-gold-200 md:items-end md:text-right">
            <a
              href="https://wa.me/62817769319"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-pure-white"
            >
              WhatsApp: <span className="font-medium text-pure-white">+62 817 769 319</span>
            </a>
            <a
              href="https://www.instagram.com/stargeneration_id/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-pure-white"
            >
              Instagram: <span className="font-medium text-pure-white">@stargeneration_id</span>
            </a>
          </div>
        </div>
        <div className="border-t border-pure-white/10">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-6 py-3.5 text-xs text-gold-200/90 md:px-10">
            <p>
              All diagnostic questions are written by <span className="font-semibold text-pure-white">Imanuel Rava</span>. If you have any questions, please contact{' '}
              <a
                href="https://wa.me/6281380925935"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-pure-white underline decoration-gold-400/70 underline-offset-2 transition-colors hover:text-gold-300"
              >
                Imanuel Rava
              </a>
              .
            </p>
            <button
              type="button"
              onClick={goToAdmin}
              className="font-medium text-gold-200/90 underline decoration-gold-400/50 underline-offset-2 transition-colors hover:text-pure-white whitespace-nowrap"
            >
              Admin results
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { ArrowLeft, ArrowRight, FileCheck2, RotateCcw } from 'lucide-react';
import { PAPER_MAP } from '../data/papers';
import { PaperRankingCard } from './PaperRankingCard';
import type {
  DiagnosticReport,
  PaperRankingResponse,
  SavedSession,
  StudentRecord,
} from '../types';

interface BriefingViewProps {
  student: StudentRecord;
  questionCount: number;
  variantCode: string;
  savedSession: SavedSession | null;
  previousReport: DiagnosticReport | null;
  ranking: PaperRankingResponse | null;
  rankingLoading: boolean;
  rankingError: string | null;
  onRefreshRanking: () => void;
  onStartFresh: () => void;
  onResume: () => void;
  onViewReport: () => void;
  onSwitchStudent: () => void;
}

export function BriefingView({
  student,
  questionCount,
  variantCode,
  savedSession,
  previousReport,
  ranking,
  rankingLoading,
  rankingError,
  onRefreshRanking,
  onStartFresh,
  onResume,
  onViewReport,
  onSwitchStudent,
}: BriefingViewProps) {
  const paperMeta = PAPER_MAP[student.paper];
  const answeredInSession = savedSession
    ? Object.values(savedSession.answers).filter((v) => v.trim().length > 0).length
    : 0;

  return (
    <div className="mx-auto max-w-[820px] px-6 py-12 md:px-10 md:py-16">
      <button
        type="button"
        onClick={onSwitchStudent}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-cloud-300 transition-colors hover:text-gold-400"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Switch email
      </button>

      <div className="mt-6 rounded-2xl border border-gold-500/30 bg-navy p-7 shadow-xl md:p-9">
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-pure-white/10 pb-6">
          <div>
            <p className="text-xs font-semibold tracking-wide text-gold-400">
              STAR GENERATION · SEAMO X Camp
            </p>
            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-pure-white sm:text-3xl">
              Welcome, {student.name}
            </h1>
            <p className="mt-1 text-sm text-cloud-300">
              {student.email} · {student.grade}
              {student.cohort ? ` · ${student.cohort}` : ''}
            </p>
          </div>
        </div>

        {/* Assignment Specifications */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div>
            <p className="text-xs text-cloud-300/80">Assigned paper</p>
            <p className="mt-1 text-base font-semibold text-pure-white">
              {paperMeta.title} ({paperMeta.grades})
            </p>
          </div>
          <div>
            <p className="text-xs text-cloud-300/80">Questions</p>
            <p className="mt-1 font-mono text-base font-semibold text-pure-white tabular-nums">
              {questionCount} items · Untimed
            </p>
          </div>
          <div>
            <p className="text-xs text-cloud-300/80">Variant code</p>
            <p className="mt-1 font-mono text-base font-semibold text-gold-400 tabular-nums">
              {variantCode}
            </p>
          </div>
        </div>

        {/* Topics Assessed */}
        <div className="mt-7 border-t border-pure-white/10 pt-6">
          <h2 className="text-sm font-semibold text-pure-white">
            Topics assessed
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {paperMeta.topics.map((topic, idx) => (
              <div
                key={topic.name}
                className="flex items-baseline gap-2.5 text-sm text-cloud-200"
              >
                <span className="font-mono text-xs text-gold-400 tabular-nums">
                  0{idx + 1}.
                </span>
                <span>{topic.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Progress / Previous Report Banners */}
        {savedSession && answeredInSession > 0 && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold-500/45 bg-gold-500/15 px-4 py-3 text-sm text-gold-200">
            <span className="tabular-nums">
              Saved progress: {answeredInSession}/{questionCount} answered
            </span>
          </div>
        )}

        {previousReport && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-400/35 bg-emerald-950/45 px-4 py-3 text-sm text-emerald-100">
            <div className="inline-flex items-center gap-2">
              <FileCheck2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
              <span className="tabular-nums">
                Last attempt: {previousReport.score}/{previousReport.totalQuestions} (
                {previousReport.accuracy}%)
              </span>
            </div>
            <button
              type="button"
              onClick={onViewReport}
              className="font-semibold text-gold-400 underline-offset-2 hover:underline whitespace-nowrap shrink-0"
            >
              View Report
            </button>
          </div>
        )}

        {/* Primary Actions */}
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-pure-white/10 pt-6">
          {savedSession ? (
            <>
              <button
                type="button"
                onClick={onResume}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gold-500 px-6 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-400 whitespace-nowrap shrink-0"
              >
                Resume Worksheet
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onStartFresh}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-pure-white/25 bg-navy-deep/60 px-5 py-2.5 text-sm font-medium text-pure-white transition-colors hover:border-gold-400 hover:text-gold-400 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Start Over
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onStartFresh}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gold-500 px-6 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-400 whitespace-nowrap shrink-0"
            >
              {previousReport ? 'Retake Worksheet' : 'Start Worksheet'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-6">
        <PaperRankingCard
          paperTitle={paperMeta.title}
          gradesBand={paperMeta.grades}
          ranking={ranking}
          loading={rankingLoading}
          error={rankingError}
          onRefresh={onRefreshRanking}
        />
      </div>

      <p className="mt-5 text-center text-xs text-cloud-300/75">
        Progress saves automatically in this browser. Questions are written by Imanuel Rava; if you have any questions, please contact{' '}
        <a
          href="https://wa.me/6281380925935"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-pure-white underline decoration-gold-400/70 underline-offset-2 transition-colors hover:text-gold-400"
        >
          Imanuel Rava
        </a>
        .
      </p>
    </div>
  );
}

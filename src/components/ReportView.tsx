import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Copy,
  Check,
  Flag,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QuestionDiagram } from './QuestionDiagram';
import { MathText, formatUnitLatex, stripMathFormatting } from './MathText';
import { PaperRankingCard } from './PaperRankingCard';
import { toMathPreviewLatex } from '../utils/answerCheck';
import { formatDuration } from '../utils/personalization';
import type { DiagnosticReport, PaperRankingResponse } from '../types';

type ReviewFilter = 'all' | 'correct' | 'wrong' | 'empty' | 'flagged';

interface ReportViewProps {
  report: DiagnosticReport;
  ranking: PaperRankingResponse | null;
  rankingLoading: boolean;
  rankingError: string | null;
  onRefreshRanking: () => void;
  onRetake: () => void;
  onSwitchStudent: () => void;
  backLabel?: string;
  hideRetake?: boolean;
  hideLeaderboard?: boolean;
}

export function ReportView({
  report,
  ranking,
  rankingLoading,
  rankingError,
  onRefreshRanking,
  onRetake,
  onSwitchStudent,
  backLabel = 'Back to portal',
  hideRetake = false,
  hideLeaderboard = false,
}: ReportViewProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [copied, setCopied] = useState(false);

  const primaryWeakTopics = useMemo(
    () => report.topicBreakdown.filter((t) => t.status === 'Needs Focus'),
    [report.topicBreakdown]
  );

  const lowestTopic = report.weakestTopics[0] ?? null;

  const filteredItems = useMemo(() => {
    return report.reviewItems.filter((item) => {
      const hasAnswer = item.studentAnswer.trim().length > 0;
      if (filter === 'correct') return item.isCorrect;
      if (filter === 'wrong') return !item.isCorrect && hasAnswer;
      if (filter === 'empty') return !item.isCorrect && !hasAnswer;
      if (filter === 'flagged') return item.isFlagged;
      return true;
    });
  }, [filter, report.reviewItems]);

  const handleCopySummary = async () => {
    const lines = [
      `STAR GENERATION — SEAMO X Camp Diagnostic Report`,
      `Student: ${report.studentName} (${report.email})`,
      `Level: ${report.paperTitle} (${report.gradesBand}) · ${report.grade}`,
      `Variant: ${report.variantCode}`,
      `Score: ${report.score}/${report.totalQuestions} (${report.accuracy}%)`,
      ...(report.durationSeconds !== undefined
        ? [
            `Time Taken: ${formatDuration(report.durationSeconds)}${
              report.avgSecondsPerQuestion !== undefined
                ? ` (avg ${formatDuration(report.avgSecondsPerQuestion)}/question)`
                : ''
            }`,
          ]
        : []),
      ...(ranking && ranking.myRank !== null
        ? [`${report.paperTitle} Rank: #${ranking.myRank} of ${ranking.totalParticipants}`]
        : []),
      ``,
      `Topic Breakdown:`,
      ...report.topicBreakdown.map(
        (t) => `- ${t.topic}: ${t.correct}/${t.total} (${t.accuracy}%) [${t.status}]`
      ),
      ``,
      lowestTopic
        ? `Priority Area to Review: ${lowestTopic.topic} — ${stripMathFormatting(lowestTopic.focusAdvice)}`
        : `Result: All diagnostic topics mastered at 100%.`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored silently
    }
  };

  const formattedDate = new Date(report.submittedAt).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const wrongCount = report.reviewItems.filter(
    (i) => !i.isCorrect && i.studentAnswer.trim().length > 0
  ).length;
  const emptyCount = report.reviewItems.filter(
    (i) => !i.isCorrect && i.studentAnswer.trim().length === 0
  ).length;
  const flaggedCount = report.reviewItems.filter((i) => i.isFlagged).length;

  return (
    <div className="mx-auto max-w-[1040px] px-6 py-10 md:px-10 md:py-12">
      {/* Top Actions Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onSwitchStudent}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-cloud-300 transition-colors hover:text-gold-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {backLabel}
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-pure-white/25 bg-navy px-3.5 py-2 text-xs font-medium text-pure-white transition-colors hover:border-gold-400 hover:text-gold-400 whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy Summary
              </>
            )}
          </button>
          {!hideRetake && (
            <button
              type="button"
              onClick={onRetake}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-gold-500 px-4 py-2 text-xs font-semibold text-navy-deep transition-colors hover:bg-gold-400 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Retake
            </button>
          )}
        </div>
      </div>

      {/* Report Header Banner — Star Generation Navy & Gold */}
      <section className="rounded-2xl border border-gold-500/35 bg-navy p-6 text-pure-white shadow-xl md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-pure-white/15 pb-6">
          <div className="flex items-start gap-3.5">
            <img
              src="/assets/aistudio/tab-icon_c729981f.png"
              alt="STAR GENERATION logo"
              referrerPolicy="no-referrer"
              className="mt-0.5 h-11 w-11 shrink-0 object-contain"
            />
            <div>
              <p className="text-xs font-semibold tracking-wide text-gold-400">
                STAR GENERATION · SEAMO X Camp Report
              </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-pure-white sm:text-3xl">
              {report.studentName}
            </h1>
            <p className="mt-1 text-sm text-cloud-300">
              {report.email} · {report.grade} · {report.paperTitle} (
              {report.gradesBand}) · Variant{' '}
              <span className="font-mono text-gold-400">{report.variantCode}</span>
            </p>
            </div>
          </div>
          <p className="text-xs text-cloud-300/80 tabular-nums">
            Completed {formattedDate}
          </p>
        </div>

        {/* 4-Column Summary Strip */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs text-cloud-300/80">Total score</p>
            <p className="mt-1 font-mono text-3xl font-semibold text-gold-400 tabular-nums">
              {report.score}
              <span className="text-lg font-normal text-cloud-300/70">
                /{report.totalQuestions}
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs text-cloud-300/80">Accuracy</p>
            <p className="mt-1 font-mono text-3xl font-semibold text-pure-white tabular-nums">
              {report.accuracy}%
            </p>
          </div>
          <div>
            <p className="text-xs text-cloud-300/80">{report.paperTitle} rank</p>
            <p className="mt-1 font-mono text-3xl font-semibold text-gold-400 tabular-nums">
              {ranking && ranking.myRank !== null ? (
                <>
                  #{ranking.myRank}
                  <span className="text-lg font-normal text-cloud-300/70">
                    /{ranking.totalParticipants}
                  </span>
                </>
              ) : rankingLoading ? (
                <span className="text-base font-medium text-cloud-300">Updating...</span>
              ) : (
                <span className="text-lg font-normal text-cloud-300/70">—</span>
              )}
            </p>
          </div>
          <div>
            <p className="text-xs text-cloud-300/80">Time &amp; pace</p>
            {report.durationSeconds !== undefined ? (
              <>
                <p className="mt-1 font-mono text-2xl font-semibold text-pure-white tabular-nums">
                  {formatDuration(report.durationSeconds)}
                </p>
                {report.avgSecondsPerQuestion !== undefined && (
                  <p className="mt-0.5 font-mono text-xs text-cloud-300 tabular-nums">
                    Avg {formatDuration(report.avgSecondsPerQuestion)} / question
                  </p>
                )}
              </>
            ) : (
              <p
                className={`mt-1.5 text-base font-semibold leading-snug ${
                  lowestTopic ? 'text-gold-300' : 'text-emerald-300'
                }`}
              >
                {lowestTopic
                  ? `${lowestTopic.topic} (${lowestTopic.accuracy}%)`
                  : 'All topics mastered'}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Paper Ranking List (Censored Names & Scores Only) */}
      {!hideLeaderboard && (
        <div className="mt-6">
          <PaperRankingCard
            paperTitle={report.paperTitle}
            gradesBand={report.gradesBand}
            ranking={ranking}
            loading={rankingLoading}
            error={rankingError}
            onRefresh={onRefreshRanking}
          />
        </div>
      )}

      {/* Weak Area Diagnosis Spotlight */}
      <section className="mt-6 rounded-2xl border border-gold-500/35 bg-gold-100 p-6 text-navy-deep shadow-lg md:p-8">
        <h2 className="text-lg font-bold tracking-tight text-navy-deep">
          Priority focus areas
        </h2>

        {report.weakestTopics.length === 0 ? (
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <p className="font-semibold">Perfect score across all topics</p>
              <p className="mt-1 text-emerald-800">
                Every question on {report.paperTitle} was solved correctly. Stay sharp with timed mixed drills before camp.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <p className="text-sm text-cloud-500">
              {primaryWeakTopics.length > 0
                ? `${primaryWeakTopics.length} topic${
                    primaryWeakTopics.length > 1 ? 's' : ''
                  } below 60%. Review these first.`
                : 'No topics below 60%. Review missed items below to reach full mastery.'}
            </p>

            <div className="mt-4 divide-y divide-cloud-200 border-t border-cloud-200">
              {report.weakestTopics.map((topic, idx) => {
                const isWeak = topic.status === 'Needs Focus';
                return (
                  <div key={topic.topic} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-cloud-400 tabular-nums">
                          {idx + 1}.
                        </span>
                        <h3 className="text-base font-semibold text-navy">
                          {topic.topic}
                        </h3>
                        <span className="text-cloud-300" aria-hidden="true">
                          ·
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-medium ${
                            isWeak ? 'text-star-red' : 'text-gold-1000'
                          }`}
                        >
                          {isWeak ? (
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {topic.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-[2.05] text-cloud-500">
                        <MathText text={topic.focusAdvice} />
                      </p>
                    </div>
                    <div className="shrink-0 sm:text-right">
                      <p className="font-mono text-sm font-semibold text-navy tabular-nums">
                        {topic.correct}/{topic.total} correct
                      </p>
                      <p className="font-mono text-xs text-cloud-500 tabular-nums">
                        {topic.accuracy}% accuracy
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Topic-by-Topic Breakdown Chart + Table */}
      <section className="mt-6 rounded-2xl border border-gold-500/35 bg-gold-100 p-6 text-navy-deep shadow-lg md:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold tracking-tight text-navy-deep">
            Topic breakdown &amp; pacing
          </h2>
          {(() => {
            const timedTopics = report.topicBreakdown.filter(
              (t) => typeof t.avgSeconds === 'number' && t.avgSeconds > 0
            );
            if (timedTopics.length < 2) return null;
            const slowest = [...timedTopics].sort(
              (a, b) => (b.avgSeconds ?? 0) - (a.avgSeconds ?? 0)
            )[0];
            return (
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-cloud-500">
                <Clock className="h-3.5 w-3.5 text-gold-1000" aria-hidden="true" />
                <span>
                  Slowest pace: <strong className="text-navy">{slowest.topic}</strong> (
                  {formatDuration(slowest.avgSeconds ?? 0)} / Q)
                </span>
              </p>
            );
          })()}
        </div>

        <div className="mt-5 space-y-5">
          {report.topicBreakdown.map((topic) => {
            const barColor =
              topic.status === 'Mastered'
                ? 'bg-star-green'
                : topic.status === 'Developing'
                ? 'bg-gold-500'
                : 'bg-star-red';

            const statusColor =
              topic.status === 'Mastered'
                ? 'text-emerald-700'
                : topic.status === 'Developing'
                ? 'text-gold-1000'
                : 'text-star-red';

            return (
              <div key={topic.topic}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-navy">
                      {topic.topic}
                    </span>
                    <span className={`inline-flex items-center gap-1 text-xs font-medium ${statusColor}`}>
                      {topic.status === 'Mastered' && (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {topic.status === 'Developing' && (
                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {topic.status === 'Needs Focus' && (
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {topic.status}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-medium text-cloud-500 tabular-nums">
                    {topic.correct}/{topic.total} ({topic.accuracy}%)
                    {topic.unanswered > 0 ? ` · ${topic.unanswered} blank` : ''}
                    {typeof topic.avgSeconds === 'number' && topic.avgSeconds > 0
                      ? ` · avg ${formatDuration(topic.avgSeconds)}/Q`
                      : ''}
                  </span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-cloud-200">
                  <div
                    className={`h-full rounded-full ${barColor} transition-all duration-300`}
                    style={{ width: `${Math.max(topic.accuracy, 2)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Question-by-Question Review */}
      <section className="mt-6 rounded-2xl border border-gold-500/35 bg-gold-100 p-6 text-navy-deep shadow-lg md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold-500/25 pb-4">
          <h2 className="text-lg font-bold tracking-tight text-navy-deep">
            Worked solutions
          </h2>

          {/* Interactive Filter Segmented Control */}
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-gold-200 p-1">
            {(
              [
                { id: 'all', label: `All (${report.totalQuestions})`, active: 'bg-white text-navy' },
                { id: 'correct', label: `Correct (${report.score})`, active: 'bg-emerald-600 text-white' },
                { id: 'wrong', label: `Wrong (${wrongCount})`, active: 'bg-star-red text-white' },
                { id: 'empty', label: `Empty (${emptyCount})`, active: 'bg-blue-600 text-white' },
                { id: 'flagged', label: `Flagged (${flaggedCount})`, active: 'bg-navy text-white' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  filter === tab.id
                    ? `${tab.active} font-semibold shadow-xs`
                    : 'text-cloud-500 hover:text-navy'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Color-Coded Answer Overview Strip: Green = Correct, Red = Wrong, Blue = Empty */}
        <div className="mt-4 border-b border-gold-500/20 pb-5">
          <div className="mb-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-medium text-navy-dark">
            <span className="inline-flex items-center gap-1.5 text-emerald-700">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" aria-hidden="true" />
              Correct ({report.score})
            </span>
            <span className="inline-flex items-center gap-1.5 text-star-red">
              <span className="h-2.5 w-2.5 rounded-sm bg-star-red" aria-hidden="true" />
              Wrong ({wrongCount})
            </span>
            <span className="inline-flex items-center gap-1.5 text-blue-700">
              <span className="h-2.5 w-2.5 rounded-sm bg-blue-600" aria-hidden="true" />
              Empty ({emptyCount})
            </span>
          </div>
          <div className="grid grid-cols-10 gap-1.5 sm:grid-cols-20">
            {report.reviewItems.map((item) => {
              const hasAnswer = item.studentAnswer.trim().length > 0;
              const cellStyle = item.isCorrect
                ? 'border-emerald-300 bg-emerald-600 text-white hover:bg-emerald-700'
                : hasAnswer
                ? 'border-red-300 bg-star-red text-white hover:bg-red-700'
                : 'border-blue-300 bg-blue-600 text-white hover:bg-blue-700';

              return (
                <button
                  key={`overview-${item.question.id}`}
                  type="button"
                  onClick={() => {
                    setFilter('all');
                    window.setTimeout(() => {
                      document
                        .getElementById(`review-q-${item.number}`)
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 0);
                  }}
                  title={`Q${item.number}: ${
                    item.isCorrect ? 'Correct' : hasAnswer ? 'Wrong' : 'Empty'
                  }`}
                  className={`flex h-7 items-center justify-center rounded-md border text-xs font-semibold tabular-nums transition-colors ${cellStyle}`}
                >
                  {item.number}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-2 divide-y divide-cloud-200">
          {filteredItems.length === 0 ? (
            <p className="py-10 text-center text-sm text-cloud-500">
              No questions match this filter.
            </p>
          ) : (
            filteredItems.map((item) => {
              const hasStudentAnswer = item.studentAnswer.trim().length > 0;

              return (
                <article
                  key={item.question.id}
                  id={`review-q-${item.number}`}
                  className="scroll-mt-24 py-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2 text-cloud-500">
                      <span className="font-mono text-sm font-semibold text-navy tabular-nums">
                        Q{item.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.question.topic}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.question.difficulty}</span>
                      {typeof item.timeSpentSeconds === 'number' &&
                        item.timeSpentSeconds > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              {formatDuration(item.timeSpentSeconds)}
                            </span>
                          </>
                        )}
                      {item.isFlagged && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-gold-1000 font-medium">
                            <Flag className="h-3 w-3" fill="currentColor" aria-hidden="true" />
                            Flagged
                          </span>
                        </>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-semibold ${
                        item.isCorrect
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                          : hasStudentAnswer
                          ? 'border-red-300 bg-red-50 text-star-red'
                          : 'border-blue-300 bg-blue-50 text-blue-700'
                      }`}
                    >
                      {item.isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          Correct
                        </>
                      ) : hasStudentAnswer ? (
                        <>
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          Wrong
                        </>
                      ) : (
                        <>
                          <MinusCircle className="h-4 w-4" aria-hidden="true" />
                          Empty
                        </>
                      )}
                    </span>
                  </div>

                  <div className="mt-3 text-base font-medium leading-[2.2] text-navy">
                    <MathText text={item.question.prompt} />
                  </div>

                  {item.question.diagramId && (
                    <QuestionDiagram id={item.question.diagramId} />
                  )}

                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm">
                    <div
                      className={`rounded-lg border px-3.5 py-2.5 ${
                        item.isCorrect
                          ? 'border-emerald-300 bg-emerald-50/90'
                          : hasStudentAnswer
                          ? 'border-red-300 bg-red-50/90'
                          : 'border-blue-300 bg-blue-50/90'
                      }`}
                    >
                      <span
                        className={`text-xs font-medium ${
                          item.isCorrect
                            ? 'text-emerald-700'
                            : hasStudentAnswer
                            ? 'text-star-red'
                            : 'text-blue-700'
                        }`}
                      >
                        Your answer:{' '}
                      </span>
                      <span
                        className={`font-mono font-semibold ${
                          item.isCorrect
                            ? 'text-emerald-800'
                            : hasStudentAnswer
                            ? 'text-star-red'
                            : 'font-sans text-blue-700'
                        }`}
                      >
                        {hasStudentAnswer ? (
                          (() => {
                            const preview = toMathPreviewLatex(item.studentAnswer);
                            const numericMatch = /^-?\d+(?:\.\d+)?$/.test(item.studentAnswer.trim());
                            const mathDisplay = preview
                              ? preview
                              : numericMatch
                              ? item.studentAnswer.trim()
                              : null;
                            return (
                              <>
                                {mathDisplay ? (
                                  <MathText text={`$${mathDisplay}$`} />
                                ) : (
                                  item.studentAnswer
                                )}
                                {item.question.unit ? (
                                  <>
                                    {' '}
                                    <MathText text={formatUnitLatex(item.question.unit)} />
                                  </>
                                ) : null}
                              </>
                            );
                          })()
                        ) : (
                          'Empty'
                        )}
                      </span>
                    </div>
                    <div className="rounded-lg border border-emerald-300 bg-emerald-50/90 px-3.5 py-2.5">
                      <span className="text-xs font-medium text-emerald-700">Correct answer: </span>
                      <span className="font-semibold text-emerald-900">
                        <MathText text={item.question.answer} />
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 text-sm leading-[2.2] text-cloud-500">
                    <span className="font-semibold text-navy">Solution: </span>
                    <MathText text={item.question.solution} />
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>

      <p className="mt-6 text-center text-xs text-cloud-300/80">
        Questions are written by <span className="font-semibold text-pure-white">Imanuel Rava</span>. If you have any questions about any problem or solution, please contact{' '}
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

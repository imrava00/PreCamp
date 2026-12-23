import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Eye,
  EyeOff,
  Flag,
  Send,
  AlertTriangle,
} from 'lucide-react';
import { PAPER_MAP } from '../data/papers';
import { QuestionDiagram } from './QuestionDiagram';
import { MathText, formatUnitLatex } from './MathText';
import type { Question, StudentRecord } from '../types';
import { toMathPreviewLatex } from '../utils/answerCheck';
import { formatClock } from '../utils/personalization';

interface WorksheetViewProps {
  student: StudentRecord;
  variantCode: string;
  questions: Question[];
  answers: Record<string, string>;
  flaggedIds: string[];
  currentIndex: number;
  elapsedSeconds: number;
  onChangeAnswer: (questionId: string, value: string) => void;
  onClearAnswer: (questionId: string) => void;
  onToggleFlag: (questionId: string) => void;
  onChangeIndex: (index: number) => void;
  onSubmit: () => void;
  onExit: () => void;
}

export function WorksheetView({
  student,
  variantCode,
  questions,
  answers,
  flaggedIds,
  currentIndex,
  elapsedSeconds,
  onChangeAnswer,
  onClearAnswer,
  onToggleFlag,
  onChangeIndex,
  onSubmit,
  onExit,
}: WorksheetViewProps) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showTimer, setShowTimer] = useState(true);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const paperMeta = PAPER_MAP[student.paper];
  const currentQuestion = questions[currentIndex];
  const currentValue = currentQuestion ? answers[currentQuestion.id] ?? '' : '';
  const hasAnswer = currentValue.trim().length > 0;
  const isFlagged = currentQuestion
    ? flaggedIds.includes(currentQuestion.id)
    : false;
  const answeredCount = questions.filter(
    (q) => (answers[q.id] ?? '').trim().length > 0
  ).length;
  const unansweredCount = questions.length - answeredCount;
  const flaggedCount = flaggedIds.length;
  const flaggedSet = new Set(flaggedIds);

  const mathPreview = toMathPreviewLatex(currentValue);

  // Focus input smoothly when switching questions
  useEffect(() => {
    if (!showConfirmModal) {
      inputRef.current?.focus();
    }
  }, [currentIndex, showConfirmModal]);

  const handleInputKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (currentIndex < questions.length - 1) {
        onChangeIndex(currentIndex + 1);
      } else {
        setShowConfirmModal(true);
      }
    }
  };

  if (!currentQuestion) return null;

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-8 md:px-10 md:py-10">
      {/* Slim Workspace Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-gold-500/20 pb-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 font-medium text-cloud-300 transition-colors hover:text-gold-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Save & Exit
          </button>
          <span className="text-pure-white/20" aria-hidden="true">
            |
          </span>
          <span className="font-semibold text-pure-white">{student.name}</span>
          <span className="text-cloud-300">
            {paperMeta.title} ({paperMeta.grades}) · Variant{' '}
            <span className="font-mono text-gold-400">
              {variantCode}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-medium text-gold-300 tabular-nums">
          <button
            type="button"
            onClick={() => setShowTimer((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/30 bg-navy px-2.5 py-1 text-xs font-medium text-pure-white transition-colors hover:border-gold-400 hover:text-gold-300"
            title={showTimer ? 'Hide elapsed timer' : 'Show elapsed timer'}
          >
            <Clock className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
            <span className="font-mono">
              {showTimer ? formatClock(elapsedSeconds) : 'Hidden'}
            </span>
            {showTimer ? (
              <EyeOff className="h-3 w-3 text-cloud-300" aria-hidden="true" />
            ) : (
              <Eye className="h-3 w-3 text-cloud-300" aria-hidden="true" />
            )}
          </button>
          <span>
            Untimed · {answeredCount}/{questions.length} answered
          </span>
        </div>
      </div>

      {/* Main Two-Zone Layout */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Question Paper Sheet (Warm Star-Gold Ivory for crystal-clear KaTeX & SVG diagrams) */}
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-gold-500/40 bg-gold-100 p-6 shadow-xl md:p-8">
            {/* Question Metadata */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold-500/25 pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-cloud-500">
                <span className="font-mono text-sm font-semibold text-navy-deep tabular-nums">
                  Question {currentIndex + 1} of {questions.length}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-gold-1000">{currentQuestion.topic}</span>
                <span aria-hidden="true">·</span>
                <span>{currentQuestion.difficulty}</span>
              </div>

              <button
                type="button"
                onClick={() => onToggleFlag(currentQuestion.id)}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isFlagged
                    ? 'border-gold-brand bg-gold-300 text-gold-1000'
                    : 'border-cloud-300 bg-pure-white text-cloud-500 hover:border-navy/40 hover:text-navy-deep'
                }`}
              >
                <Flag
                  className="h-3.5 w-3.5"
                  fill={isFlagged ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                {isFlagged ? 'Flagged' : 'Flag'}
              </button>
            </div>

            {/* Prompt */}
            <div className="mt-6 text-lg leading-[2.2] font-medium text-navy-deep md:text-[19px]">
              <MathText text={currentQuestion.prompt} />
            </div>

            {/* Diagram when present */}
            {currentQuestion.diagramId && (
              <QuestionDiagram id={currentQuestion.diagramId} />
            )}

            {/* Open-Ended Answer Input */}
            <div className="mt-8 border-t border-gold-500/25 pt-6">
              <label
                htmlFor={`answer-input-${currentQuestion.id}`}
                className="block text-sm font-semibold text-navy-deep"
              >
                Final answer
              </label>

              <div className="mt-2.5 flex max-w-md items-stretch overflow-hidden rounded-xl border border-navy/25 bg-pure-white transition-colors focus-within:border-navy focus-within:ring-2 focus-within:ring-gold-500/45">
                <input
                  ref={inputRef}
                  id={`answer-input-${currentQuestion.id}`}
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={currentQuestion.answerHint ?? 'Type your answer'}
                  value={currentValue}
                  onChange={(e) => onChangeAnswer(currentQuestion.id, e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  className="min-h-[52px] flex-1 bg-transparent px-4 font-mono text-lg text-navy-deep placeholder:font-sans placeholder:text-sm placeholder:text-cloud-400 focus:outline-none"
                />
                {currentQuestion.unit && (
                  <span className="flex items-center border-l border-cloud-300 bg-gold-200 px-4 text-sm font-medium text-navy-deep shrink-0">
                    <MathText text={formatUnitLatex(currentQuestion.unit)} />
                  </span>
                )}
              </div>

              <div className="mt-2.5 flex min-h-[24px] flex-wrap items-center justify-between gap-2 text-xs text-cloud-500">
                <span>
                  {currentQuestion.answerHint ?? 'Enter your answer'} · Press Enter to continue
                </span>
                {mathPreview && (
                  <span className="inline-flex items-center gap-1.5 text-navy-deep">
                    <span className="text-cloud-400">Preview:</span>
                    <MathText text={`$${mathPreview}$`} className="text-sm font-medium" />
                  </span>
                )}
              </div>
            </div>

            {/* Stage Footer Navigation */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gold-500/25 pt-5">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => onChangeIndex(currentIndex - 1)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-navy/25 bg-pure-white px-4 py-2 text-sm font-medium text-navy-deep transition-colors hover:bg-gold-200 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Previous
                </button>
                {hasAnswer && (
                  <button
                    type="button"
                    onClick={() => onClearAnswer(currentQuestion.id)}
                    className="text-xs font-medium text-cloud-500 underline-offset-2 hover:text-navy-deep hover:underline whitespace-nowrap shrink-0"
                  >
                    Clear
                  </button>
                )}
              </div>

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => onChangeIndex(currentIndex + 1)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-navy px-5 py-2 text-sm font-semibold text-pure-white transition-colors hover:bg-navy-deep whitespace-nowrap shrink-0"
                >
                  Next
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(true)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-gold-500 px-5 py-2 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-400 whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Finish & Grade
                </button>
              )}
            </div>
          </div>

          <p className="mt-3 text-xs leading-[2] text-cloud-300/85">
            Supports fractions (<MathText text="$\dfrac{9}{10}$" /> as <span className="font-mono text-gold-300">9/10</span>), decimals (<MathText text="$0.9$" />), and roots (<MathText text="$\sqrt{57}$" /> as <span className="font-mono text-gold-300">sqrt(57)</span>).
          </p>
        </div>

        {/* Right: Star Generation Navy Navigator & Submit Panel */}
        <aside className="lg:col-span-4">
          <div className="rounded-2xl border border-gold-500/30 bg-navy p-6 shadow-xl">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-sm font-semibold text-pure-white">
                Navigator
              </h2>
              <span className="font-mono text-xs font-medium text-gold-400 tabular-nums">
                {answeredCount}/{questions.length} answered
              </span>
            </div>

            {/* Gold Progress Bar */}
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-navy-deep">
              <div
                className="h-full bg-gold-500 transition-transform duration-200 origin-left"
                style={{
                  transform: `scaleX(${
                    questions.length > 0 ? answeredCount / questions.length : 0
                  })`,
                }}
              />
            </div>

            {/* Grid of Question Numbers */}
            <div className="mt-5 grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-5">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = (answers[q.id] ?? '').trim().length > 0;
                const qFlagged = flaggedSet.has(q.id);

                let styleClasses =
                  'border-pure-white/15 bg-navy-deep/70 text-cloud-200 hover:border-gold-400/60';
                if (isAnswered && qFlagged) {
                  styleClasses =
                    'border-gold-400 bg-gold-300 text-navy-deep font-semibold';
                } else if (isAnswered) {
                  styleClasses =
                    'border-gold-500 bg-gold-500 text-navy-deep font-semibold';
                } else if (qFlagged) {
                  styleClasses =
                    'border-gold-400 bg-gold-500/20 text-gold-300 font-semibold';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => onChangeIndex(idx)}
                    aria-label={`Question ${idx + 1}${
                      isAnswered ? ', answered' : ', unanswered'
                    }${qFlagged ? ', flagged' : ''}`}
                    className={`relative flex h-10 items-center justify-center rounded-lg border font-mono text-xs tabular-nums transition-colors ${styleClasses} ${
                      isCurrent ? 'ring-2 ring-pure-white ring-offset-2 ring-offset-navy' : ''
                    }`}
                  >
                    {idx + 1}
                    {qFlagged && (
                      <Flag
                        className={`absolute right-0.5 top-0.5 h-2.5 w-2.5 ${
                          isAnswered ? 'text-navy-deep' : 'text-gold-400'
                        }`}
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explicit Legend */}
            <div className="mt-5 grid grid-cols-2 gap-y-2 border-t border-pure-white/10 pt-4 text-xs text-cloud-300">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-gold-500" aria-hidden="true" />
                <span>Answered ({answeredCount})</span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded border border-pure-white/25 bg-navy-deep"
                  aria-hidden="true"
                />
                <span>Blank ({unansweredCount})</span>
              </div>
              <div className="flex items-center gap-2">
                <Flag
                  className="h-3 w-3 text-gold-400"
                  fill="currentColor"
                  aria-hidden="true"
                />
                <span>Flagged ({flaggedCount})</span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded border border-pure-white ring-1 ring-pure-white"
                  aria-hidden="true"
                />
                <span>Current (#{currentIndex + 1})</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowConfirmModal(true)}
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-400 whitespace-nowrap"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit & View Report
            </button>
          </div>
        </aside>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/75 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-gold-500/40 bg-navy p-6 shadow-2xl">
            <h3
              id="submit-modal-title"
              className="text-lg font-bold text-pure-white"
            >
              Submit worksheet?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-cloud-200/90">
              Your answers are graded immediately with a topic breakdown and worked solutions.
            </p>

            {(unansweredCount > 0 || flaggedCount > 0) && (
              <div className="mt-4 space-y-2 rounded-xl border border-gold-500/40 bg-gold-500/15 p-3.5 text-sm text-gold-200">
                {unansweredCount > 0 && (
                  <p className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                    <span className="tabular-nums">
                      {unansweredCount} unanswered.
                    </span>
                  </p>
                )}
                {flaggedCount > 0 && (
                  <p className="flex items-center gap-2">
                    <Flag className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                    <span className="tabular-nums">
                      {flaggedCount} flagged for review.
                    </span>
                  </p>
                )}
              </div>
            )}

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="min-h-[42px] rounded-lg border border-pure-white/25 bg-navy-deep/60 px-4 py-2 text-sm font-medium text-pure-white hover:border-gold-400 hover:text-gold-400"
              >
                Keep working
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowConfirmModal(false);
                  onSubmit();
                }}
                className="min-h-[42px] rounded-lg bg-gold-500 px-5 py-2 text-sm font-semibold text-navy-deep hover:bg-gold-400"
              >
                Submit & Grade
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

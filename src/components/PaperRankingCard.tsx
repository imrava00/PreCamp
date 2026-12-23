import { RefreshCw, Trophy } from 'lucide-react';
import type { PaperRankingResponse } from '../types';

interface PaperRankingCardProps {
  paperTitle: string;
  gradesBand: string;
  ranking: PaperRankingResponse | null;
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
}

export function PaperRankingCard({
  paperTitle,
  gradesBand,
  ranking,
  loading,
  error,
  onRefresh,
}: PaperRankingCardProps) {
  return (
    <section className="rounded-2xl border border-gold-500/35 bg-navy p-6 text-pure-white shadow-xl md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-pure-white/10 pb-5">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-500/40 bg-gold-500/15 text-gold-400">
            <Trophy className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wide text-gold-400">
              {paperTitle} ({gradesBand})
            </p>
            <h2 className="mt-0.5 text-lg font-bold tracking-tight text-pure-white sm:text-xl">
              Paper ranking
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-pure-white/20 bg-navy-deep/70 px-3 py-1.5 text-xs font-medium text-cloud-200 transition-colors hover:border-gold-400 hover:text-gold-400 disabled:opacity-50 whitespace-nowrap shrink-0"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
          Refresh
        </button>
      </div>

      {/* Student's own rank callout */}
      {ranking && ranking.myRank !== null && ranking.myScore !== null && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold-500/45 bg-gold-500/15 px-4 py-3 text-sm">
          <span className="font-medium text-gold-200">
            Your ranking in {paperTitle}
          </span>
          <span className="font-mono font-semibold text-pure-white tabular-nums">
            #{ranking.myRank} of {ranking.totalParticipants} · Score{' '}
            <span className="text-gold-400">
              {ranking.myScore}/{ranking.rankings[0]?.totalQuestions ?? 40}
            </span>
          </span>
        </div>
      )}

      {/* Body states */}
      {error ? (
        <div className="mt-5 rounded-xl border border-red-400/35 bg-red-950/45 px-4 py-3.5 text-sm text-red-200">
          <p>{error}</p>
        </div>
      ) : loading && !ranking ? (
        <p className="mt-6 text-center text-sm text-cloud-300">
          Loading {paperTitle} ranking...
        </p>
      ) : !ranking || ranking.rankings.length === 0 ? (
        <p className="mt-6 rounded-xl border border-pure-white/10 bg-navy-deep/50 px-4 py-6 text-center text-sm text-cloud-300">
          No completed submissions for {paperTitle} yet. Submit your worksheet to set the first score.
        </p>
      ) : (
        <div className="mt-5 overflow-hidden rounded-xl border border-pure-white/15 bg-navy-deep/65">
          <div className="grid grid-cols-[64px_1fr_96px] items-center border-b border-pure-white/10 bg-navy-deep/90 px-4 py-2.5 text-xs font-semibold tracking-wide text-cloud-300">
            <span>Rank</span>
            <span>Name</span>
            <span className="text-right">Score</span>
          </div>
          <div className="divide-y divide-pure-white/10">
            {ranking.rankings.map((entry, idx) => {
              const isTopThree = entry.rank <= 3;
              return (
                <div
                  key={`${entry.rank}-${entry.censoredName}-${idx}`}
                  className={`grid grid-cols-[64px_1fr_96px] items-center px-4 py-3 text-sm transition-colors ${
                    entry.isCurrentStudent
                      ? 'bg-gold-500/20 font-semibold text-pure-white'
                      : 'text-cloud-200'
                  }`}
                >
                  <span
                    className={`font-mono tabular-nums ${
                      isTopThree || entry.isCurrentStudent
                        ? 'font-bold text-gold-400'
                        : 'text-cloud-300'
                    }`}
                  >
                    #{entry.rank}
                  </span>
                  <span className="flex items-center gap-2 truncate pr-3 font-mono tracking-wide">
                    <span className="truncate">{entry.censoredName}</span>
                    {entry.isCurrentStudent && (
                      <span className="shrink-0 font-sans text-xs font-semibold text-gold-400">
                        (You)
                      </span>
                    )}
                  </span>
                  <span className="text-right font-mono font-semibold tabular-nums text-pure-white">
                    {entry.score}
                    <span className="text-xs font-normal text-cloud-300/75">
                      /{entry.totalQuestions}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

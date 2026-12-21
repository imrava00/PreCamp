import { useState, type FormEvent } from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { PAPER_LIST } from '../data/papers';
import { PaperMotif } from './PaperMotif';
import { MathText } from './MathText';

const HERO_IMAGE = '/assets/aistudio/image_a3bb2ed5.png';

interface PortalViewProps {
  onAccessEmail: (email: string) => { ok: boolean; error?: string };
}

export function PortalView({ onAccessEmail }: PortalViewProps) {
  const [emailInput, setEmailInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = emailInput.trim();
    if (!cleaned) {
      setError('Enter your registered camp student email.');
      return;
    }
    const result = onAccessEmail(cleaned);
    if (!result.ok) {
      setError(
        result.error ??
          'Email not found on the STAR GENERATION SEAMO X Camp roster. Check spelling or contact your coach.'
      );
    } else {
      setError(null);
    }
  };

  return (
    <div>
      {/* Band 1: Premium Star Generation Navy Hero */}
      <section className="bg-gradient-to-b from-navy-deep via-navy-dark to-navy pb-16 pt-12 md:pb-20 md:pt-16">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-10 px-6 md:px-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold tracking-wide text-gold-400">
              STAR GENERATION · SEAMO X Camp
            </p>
            <h1 className="mt-3 text-balance text-3xl font-bold leading-[1.14] tracking-tight text-pure-white sm:text-4xl lg:text-[44px]">
              Pre-camp Diagnostics for{' '}
              <span className="text-gold-400">SEAMO X</span>
            </h1>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-cloud-200/90">
              Built for Star Generation SEAMO X 2027 camp students. Sign in with your registered email to complete your assigned paper and pinpoint weak topics before camp starts.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 max-w-lg rounded-2xl border border-gold-500/35 bg-navy-deep/85 p-5 shadow-lg"
              noValidate
            >
              <label
                htmlFor="student-email-input"
                className="block text-sm font-semibold text-pure-white"
              >
                Camp student email
              </label>
              <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
                <input
                  id="student-email-input"
                  type="email"
                  autoComplete="email"
                  placeholder="student@email.com"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    if (error) setError(null);
                  }}
                  className="min-h-[44px] flex-1 rounded-lg border border-gold-500/30 bg-pure-white px-3.5 text-sm text-navy-deep placeholder:text-cloud-400 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/50"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors duration-150 hover:bg-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
                >
                  Open Worksheet
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-3 flex items-start gap-2 rounded-lg border border-red-400/40 bg-red-950/60 px-3 py-2 text-sm text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <p className="mt-3.5 border-t border-pure-white/10 pt-3 text-xs text-cloud-300/80">
                Unlocks only your assigned SEAMO X 2027 Pre-camp paper.
              </p>
            </form>
          </div>

          {/* Visual Anchor */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-gold-500/35 bg-navy-deep shadow-xl lg:min-h-[380px]">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="STAR GENERATION interior wall featuring the gold star emblem and navy lettering"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-navy p-8 text-center">
                  <img
                    src="/assets/aistudio/tab-icon_c729981f.png"
                    alt="STAR GENERATION logo"
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 object-contain"
                  />
                  <p className="mt-3 text-sm font-semibold tracking-wide text-pure-white">
                    STAR GENERATION · SEAMO X Camp
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: SEAMO X Camp Papers (Deep Navy & Gold Cards) */}
      <section id="papers" className="border-t border-gold-500/20 bg-navy-deep py-16 md:py-20">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-gold-400">
                Competition Divisions
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-pure-white sm:text-3xl">
                SEAMO X camp papers
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-cloud-300">
                Six divisions across Grades 1–12. Each camp email unlocks one assigned paper.
              </p>
            </div>
            <p className="text-xs font-medium text-gold-300 tabular-nums shrink-0">
              40 questions · 4–5 topics each
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PAPER_LIST.map((paper) => (
              <div
                key={paper.code}
                className="flex flex-col justify-between rounded-2xl border border-gold-500/20 bg-navy p-6 transition-colors duration-200 hover:border-gold-500/75 hover:bg-navy-light/90"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-pure-white">
                        {paper.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-gold-400 tabular-nums">
                        {paper.grades} · {paper.questionCount} questions · Untimed
                      </p>
                    </div>
                    <PaperMotif paper={paper.code} className="text-gold-400" />
                  </div>

                  <p className="mt-4 text-sm leading-[1.9] text-cloud-200/95">
                    <MathText text={paper.description} />
                  </p>
                </div>

                <div className="mt-5 border-t border-pure-white/10 pt-3">
                  <p className="text-xs text-cloud-300/80">
                    {paper.topics.map((t) => t.name).join(' · ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3: Preparing for SEAMO X Camp (Brand Navy + Gold Indices) */}
      <section id="how-it-works" className="border-t border-gold-500/20 bg-navy py-16 md:py-20">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <p className="text-xs font-semibold tracking-wide text-gold-400">
            Pre-Camp Workflow
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-pure-white sm:text-3xl">
            Preparing for SEAMO X Camp
          </h2>
          <div className="mt-9 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="border-t border-gold-500/35 pt-5">
              <p className="font-mono text-sm font-semibold text-gold-400 tabular-nums">
                01
              </p>
              <h3 className="mt-2.5 text-base font-semibold text-pure-white">
                Assigned by division
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cloud-200/85">
                Enter your Star Generation camp email to open your exact SEAMO X 2027 Pre-camp paper.
              </p>
            </div>
            <div className="border-t border-gold-500/35 pt-5">
              <p className="font-mono text-sm font-semibold text-gold-400 tabular-nums">
                02
              </p>
              <h3 className="mt-2.5 text-base font-semibold text-pure-white">
                Personal variant order
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cloud-200/85">
                Each student gets a unique variant code and ordered set of 40 open ended problems.
              </p>
            </div>
            <div className="border-t border-gold-500/35 pt-5">
              <p className="font-mono text-sm font-semibold text-gold-400 tabular-nums">
                03
              </p>
              <h3 className="mt-2.5 text-base font-semibold text-pure-white">
                Coach-ready report
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cloud-200/85">
                Get topic accuracy, priority weak areas, worked solutions, and a printable PDF for camp prep.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

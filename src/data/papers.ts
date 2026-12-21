import type { PaperCode, PaperMeta } from '../types';

export const PAPER_LIST: PaperMeta[] = [
  {
    code: 'A',
    title: 'Paper A',
    grades: 'G.1–2',
    questionCount: 40,
    description:
      'Integer-only arithmetic, remainder puzzles, composite shapes, and systematic counting—no algebra.',
    topics: [
      {
        name: 'Arithmetic',
        focusAdvice:
          'Pair friendly numbers, check place values column by column, and spot sequence rules.',
      },
      {
        name: 'Number Theory',
        focusAdvice:
          'List multiples and factor pairs systematically, group remainders evenly, and track digit constraints.',
      },
      {
        name: 'Geometry',
        focusAdvice:
          'Separate area from perimeter and push recessed L-shape corners outward to find total edge length.',
      },
      {
        name: 'Combinatorics',
        focusAdvice:
          'List cases in order from smallest to largest so every arrangement is counted once.',
      },
    ],
  },
  {
    code: 'B',
    title: 'Paper B',
    grades: 'G.3–4',
    questionCount: 40,
    description:
      'Telescoping sums, rate and divisibility puzzles, angle chasing, cube solids, and grid paths.',
    topics: [
      {
        name: 'Arithmetic',
        focusAdvice:
          'Cancel telescoping fraction pairs, follow custom operations step by step, and use average speed $v = \\dfrac{d}{t}$ (total distance divided by total time).',
      },
      {
        name: 'Number Theory',
        focusAdvice:
          'Use parity invariants, divisibility rules ($4, 6, 9, 11, 12$), and repeating remainder cycles.',
      },
      {
        name: 'Geometry',
        focusAdvice:
          'Draw helper parallel lines for angles, shift recessed edges for perimeter, and subtract overlaps on $4 \\times 4 \\times 4$ cube solids.',
      },
      {
        name: 'Combinatorics',
        focusAdvice:
          'Add path counts at grid corners, subtract Venn overlaps once, and split counting into disjoint cases.',
      },
    ],
  },
  {
    code: 'C',
    title: 'Paper C',
    grades: 'G.5–6',
    questionCount: 40,
    description:
      'Repeating decimals, ratio and motion modeling, recurrences, circle areas, and casework counting.',
    topics: [
      {
        name: 'Number Theory & Arithmetic',
        focusAdvice:
          'Drill divisibility ($9, 11, 99$), prime divisor counts, last-two-digit cycles, and repeating decimals.',
      },
      {
        name: 'Word Problems & Applied Math',
        focusAdvice:
          'Track invariant totals in ratio shifts, chain percentage factors, and use net rates for motion and queues.',
      },
      {
        name: 'Patterns, Algebra & Logic',
        focusAdvice:
          'Find repeating ones-digit periods, invert custom operations, and apply Pigeonhole logic.',
      },
      {
        name: 'Geometry',
        focusAdvice:
          'Chase isosceles angles, combine circle sectors with $\\pi = \\dfrac{22}{7}$, and use equal-height area ratios.',
      },
      {
        name: 'Combinatorics',
        focusAdvice:
          'Split restricted counts into disjoint cases, subtract collinear triples, and apply Stars and Bars or Inclusion–Exclusion.',
      },
    ],
  },
  {
    code: 'D',
    title: 'Paper D',
    grades: 'G.7–8',
    questionCount: 40,
    description:
      'Algebraic factorizations, inequalities, modular arithmetic, triangle trigonometry, 3D paths, and recurrences.',
    topics: [
      {
        name: 'Algebra & Inequalities',
        focusAdvice:
          'Drill Remainder Theorem, telescoping products, AM–GM bounds, Vieta’s formulas, and floor equations.',
      },
      {
        name: 'Number Theory',
        focusAdvice:
          'Practice modular exponentiation, composite moduli, divisor formulas, Sophie Germain factoring, SFFT, and Legendre’s formula.',
      },
      {
        name: 'Geometry & Trigonometry',
        focusAdvice:
          'Use double-angle identities, shoelace areas, unfolded 3D nets, similarity, and the Incenter–Excenter Lemma.',
      },
      {
        name: 'Combinatorics & Counting',
        focusAdvice:
          'Review set partitions, Catalan paths, tiling recurrences, graph colorings, and rotational counting.',
      },
    ],
  },
  {
    code: 'E',
    title: 'Paper E',
    grades: 'G.9–10',
    questionCount: 40,
    description:
      'Olympiad inequalities, quartic factorizations, floor and log equations, modular systems, and Euclidean geometry.',
    topics: [
      {
        name: 'Algebra, Surds & Expressions',
        focusAdvice:
          'Practice Titu’s Lemma, AM–GM, conjugate-surd floor bounds, $n^4 + n^2 + 1$ telescoping, and cubic factorizations.',
      },
      {
        name: 'Logarithms & Exponents',
        focusAdvice:
          'Drill change-of-base AM–GM, floor-log sums, reciprocal log pairings, and bounds on $2^x + 2^{-x}$.',
      },
      {
        name: 'Number Theory & Arithmetic',
        focusAdvice:
          'Focus on Sophie Germain factoring, Legendre’s formula, floor-root sums, non-monic SFFT, and CRT.',
      },
      {
        name: 'Geometry & Trigonometry',
        focusAdvice:
          'Combine Alternate Segment angles, Pitot’s theorem, fold similarity, common chords, and trig Cauchy–Schwarz.',
      },
      {
        name: 'Combinatorics & Logic',
        focusAdvice:
          'Apply Inclusion–Exclusion, spacing constraints, sequential probability, mod Pigeonhole, and bounded Stars and Bars.',
      },
    ],
  },
  {
    code: 'F',
    title: 'Paper F',
    grades: 'G.11–12',
    questionCount: 40,
    description:
      'Piecewise and functional equations, divisor and repunit theory, 3D pyramids, cyclic geometry, and game logic.',
    topics: [
      {
        name: 'Algebra & Functional/Piecewise Equations',
        focusAdvice:
          'Drill floor/fractional splits, nested absolute values, functional equations, Ravi triangle inequalities, and Vieta shifts.',
      },
      {
        name: 'Number Theory',
        focusAdvice:
          'Master $\\tau(n)$ ratios, superfactorial $v_5$ sums, Eisenstein/SFFT Diophantine equations, Euler/CRT towers, and repunits.',
      },
      {
        name: 'Geometry & Trigonometry',
        focusAdvice:
          'Link 3D pyramid circumradii with Ptolemy’s theorem, Power of a Point, tangent circles, Stewart’s theorem, and trig roots.',
      },
      {
        name: 'Combinatorics, Graph/Path Counting & Game Logic',
        focusAdvice:
          'Practice chord intersections, circular symmetry, grid transfer matrices, capped Stars and Bars, Eulerian trails, and backward induction.',
      },
    ],
  },
];

export const PAPER_MAP: Record<PaperCode, PaperMeta> = PAPER_LIST.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<PaperCode, PaperMeta>
);

export function getTopicAdvice(paper: PaperCode, topicName: string): string {
  const paperMeta = PAPER_MAP[paper];
  const match = paperMeta.topics.find((t) => t.name === topicName);
  return (
    match?.focusAdvice ??
    'Review the worked solutions for missed questions and solve three similar practice items before camp.'
  );
}

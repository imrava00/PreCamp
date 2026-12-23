import type { Question } from '../types.js';

export const PAPER_F_EXTRA_QUESTIONS: Question[] = [
  // ==================== ALGEBRA & FUNCTIONAL/PIECEWISE EQUATIONS (10) ====================
  {
    id: 'F-AF-11',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Find the sum of all real numbers $x$ satisfying $2\\lfloor x \\rfloor + 6\\{x\\} = 16$, where $\\{x\\} = x - \\lfloor x \\rfloor$ denotes the fractional part of $x$.',
    answer: '$22$',
    acceptedAnswers: ['22'],
    answerHint: 'Whole number',
    solution:
      'Let $n = \\lfloor x \\rfloor$ and $f = \\{x\\} \\in [0, 1)$. Then $6f = 16 - 2n \\in [0, 6)$, so $10 < 2n \\le 16$, giving $n \\in \\{6, 7, 8\\}$ ($n = 5$ yields $f = 1$, which is invalid). The solutions are $x = 6 + \\dfrac{4}{6} = \\dfrac{20}{3}$, $x = 7 + \\dfrac{2}{6} = \\dfrac{22}{3}$, and $x = 8$. Their sum is $\\dfrac{20}{3} + \\dfrac{22}{3} + 8 = 14 + 8 = 22$.',
  },
  {
    id: 'F-AF-12',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Find the number of real solutions $x \\in [0, 10)$ to the equation $\\{x^2\\} = \\{x\\}$, where $\\{t\\} = t - \\lfloor t \\rfloor$.',
    answer: '$91$',
    acceptedAnswers: ['91'],
    answerHint: 'Whole number',
    solution:
      'The condition $\\{x^2\\} = \\{x\\}$ holds if and only if $g(x) = x^2 - x$ is an integer. On $[0, 1]$, $g(x) \\in [-\\dfrac{1}{4}, 0]$, hitting $0$ at $x = 0$ and $x = 1$ ($2$ solutions). On $(1, 10)$, $g(x)$ increases strictly from $0$ to $90$, hitting every integer $k \\in \\{1, 2, \\dots, 89\\}$ exactly once ($89$ solutions). Total $= 2 + 89 = 91$.',
  },
  {
    id: 'F-AF-13',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Find the total length of the set of all real numbers $x$ satisfying $1 \\le \\big||x - 5| - 3\\big| \\le 4$.',
    answer: '$10$',
    acceptedAnswers: ['10'],
    answerHint: 'Whole number',
    solution:
      'Let $u = |x - 5| \\ge 0$. The inequality $1 \\le |u - 3| \\le 4$ splits into $u - 3 \\in [1, 4]$ (giving $u \\in [4, 7]$) and $u - 3 \\in [-4, -1]$ intersected with $u \\ge 0$ (giving $u \\in [0, 2]$). Thus $x \\in [-2, 1] \\cup [9, 12] \\cup [3, 7]$, whose total length is $3 + 3 + 4 = 10$.',
  },
  {
    id: 'F-AF-14',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'A function $f : \\mathbb{R} \\setminus \\{0\\} \\to \\mathbb{R}$ satisfies $3f(x) - 2f\\!\\left(\\dfrac{12}{x}\\right) = x^2 + 3x$ for all nonzero real numbers $x$. Find the value of $f(4)$.',
    answer: '$24$',
    acceptedAnswers: ['24'],
    answerHint: 'Whole number',
    solution:
      'Substituting $x = 4$ and $x = 3$ gives $3f(4) - 2f(3) = 28$ and $3f(3) - 2f(4) = 18$. Multiply the first equation by $3$ and the second by $2$: $9f(4) - 6f(3) = 84$ and $-4f(4) + 6f(3) = 36$. Adding gives $5f(4) = 120$, so $f(4) = 24$.',
  },
  {
    id: 'F-AF-15',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'A function $f : \\mathbb{Z}^+ \\to \\mathbb{Z}$ satisfies $f(1) = 4$ and $f(m + n) = f(m) + f(n) + 3mn - 1$ for all positive integers $m$ and $n$. Find $f(10)$.',
    answer: '$166$',
    acceptedAnswers: ['166'],
    answerHint: 'Whole number',
    solution:
      'Setting $n = 1$ gives $f(m + 1) - f(m) = 3m + 3$. Summing from $m = 1$ to $9$: $f(10) = f(1) + 3\\sum_{m=1}^{9} (m + 1) = 4 + 3(2 + 3 + \\dots + 10) = 4 + 3(54) = 166$. (In general, $f(n) = \\dfrac{3n(n + 1)}{2} + 1$.)',
  },
  {
    id: 'F-AF-16',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Let $r, s,$ and $t$ be the roots of $x^3 - 3x^2 + x - 2 = 0$. Find the value of $r^4 + s^4 + t^4$.',
    answer: '$71$',
    acceptedAnswers: ['71'],
    answerHint: 'Whole number',
    solution:
      'Let $p_k = r^k + s^k + t^k$. By Vieta’s formulas, $e_1 = 3$, $e_2 = 1$, $e_3 = 2$, so $p_1 = 3$ and $p_2 = 3^2 - 2(1) = 7$. Using Newton’s sums: $p_3 = 3p_2 - 1p_1 + 3(2) = 21 - 3 + 6 = 24$, and $p_4 = 3p_3 - 1p_2 + 2p_1 = 72 - 7 + 6 = 71$.',
  },
  {
    id: 'F-AF-17',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Real numbers $x$ and $y$ satisfy $x^2 - 2xy + 2y^2 = 10$. Find the maximum possible value of $x + 2y$.',
    answer: '$10$',
    acceptedAnswers: ['10'],
    answerHint: 'Whole number',
    solution:
      'Complete the square: $(x - y)^2 + y^2 = 10$. Rewrite $x + 2y = (x - y) + 3y$. By Cauchy–Schwarz, $((x - y) + 3y)^2 \\le (1^2 + 3^2)((x - y)^2 + y^2) = 10 \\cdot 10 = 100$, so $x + 2y \\le 10$, achieved at $(x, y) = (4, 3)$.',
  },
  {
    id: 'F-AF-18',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Positive real numbers $a, b,$ and $c$ satisfy $a + b + c = 6$. Find the minimum possible value of $\\dfrac{a^2 + 4}{b + c} + \\dfrac{b^2 + 4}{c + a} + \\dfrac{c^2 + 4}{a + b}$.',
    answer: '$6$',
    acceptedAnswers: ['6'],
    answerHint: 'Whole number',
    solution:
      'Split into two sums and apply Titu’s Lemma to each: $\\sum \\dfrac{a^2}{b + c} \\ge \\dfrac{(a + b + c)^2}{2(a + b + c)} = \\dfrac{6}{2} = 3$, and $4\\sum \\dfrac{1}{b + c} \\ge 4 \\cdot \\dfrac{9}{2(a + b + c)} = \\dfrac{36}{12} = 3$. Adding gives a minimum of $3 + 3 = 6$, achieved at $a = b = c = 2$.',
  },
  {
    id: 'F-AF-19',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Let $r_1, r_2, r_3,$ and $r_4$ be the four roots of $P(x) = x^4 - 2x^3 + 3x^2 - 4x + 5$. Find the exact value of $(r_1^2 + 1)(r_2^2 + 1)(r_3^2 + 1)(r_4^2 + 1)$.',
    answer: '$13$',
    acceptedAnswers: ['13'],
    answerHint: 'Whole number',
    solution:
      'Factor $r_k^2 + 1 = (i - r_k)(-i - r_k)$, so the product equals $P(i)P(-i) = |P(i)|^2$. Computing $P(i) = i^4 - 2i^3 + 3i^2 - 4i + 5 = 1 + 2i - 3 - 4i + 5 = 3 - 2i$, we obtain $|P(i)|^2 = 3^2 + (-2)^2 = 13$.',
  },
  {
    id: 'F-AF-20',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Let $a, b,$ and $c$ be the side lengths of a triangle. Find the minimum possible value of $\\dfrac{a + b}{a + b - c} + \\dfrac{b + c}{b + c - a} + \\dfrac{c + a}{c + a - b}$.',
    answer: '$6$',
    acceptedAnswers: ['6'],
    answerHint: 'Whole number',
    solution:
      'Use the Ravi substitution $a = y + z$, $b = z + x$, $c = x + y$ with $x, y, z > 0$. Then $a + b - c = 2z$ and $\\dfrac{a + b}{a + b - c} = 1 + \\dfrac{x + y}{2z}$. Summing cyclically gives $3 + \\dfrac{1}{2}\\left[\\left(\\dfrac{x}{y} + \\dfrac{y}{x}\\right) + \\left(\\dfrac{y}{z} + \\dfrac{z}{y}\\right) + \\left(\\dfrac{z}{x} + \\dfrac{x}{z}\\right)\\right] \\ge 3 + \\dfrac{1}{2}(6) = 6$, with equality for an equilateral triangle.',
  },

  // ==================== NUMBER THEORY (10) ====================
  {
    id: 'F-NT-11',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Let $\\tau(k)$ denote the number of positive divisors of a positive integer $k$. How many positive integers $n \\le 100$ satisfy $\\tau(6n) = 3\\tau(n)$?',
    answer: '$28$',
    acceptedAnswers: ['28'],
    answerHint: 'Whole number',
    solution:
      'Write $n = 2^a 3^b m$ with $\\gcd(m, 6) = 1$. Then $\\dfrac{\\tau(6n)}{\\tau(n)} = \\dfrac{(a + 2)(b + 2)}{(a + 1)(b + 1)} = 3$, which holds only for $(a, b) = (1, 0)$ or $(0, 1)$. For $n = 2m \\le 100$ ($m \\le 50$, $\\gcd(m, 6) = 1$), there are $50 - 25 - 16 + 8 = 17$ values. For $n = 3m \\le 100$ ($m \\le 33$, $\\gcd(m, 6) = 1$), there are $33 - 16 - 11 + 5 = 11$ values. Total $= 17 + 11 = 28$.',
  },
  {
    id: 'F-NT-12',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'How many unordered pairs $\\{a, b\\}$ of distinct positive integers satisfy $\\operatorname{lcm}(a, b) = 1800$?',
    answer: '$87$',
    acceptedAnswers: ['87'],
    answerHint: 'Whole number',
    solution:
      'Since $1800 = 2^3 \\cdot 3^2 \\cdot 5^2$, the number of ordered pairs $(a, b)$ with $\\operatorname{lcm}(a, b) = 1800$ is $(2 \\cdot 3 + 1)(2 \\cdot 2 + 1)(2 \\cdot 2 + 1) = 7 \\cdot 5 \\cdot 5 = 175$. Excluding the single pair $(1800, 1800)$ and dividing by $2$ gives $\\dfrac{175 - 1}{2} = 87$ unordered pairs of distinct integers.',
  },
  {
    id: 'F-NT-13',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'How many positive integers $k \\le 50$ have the property that no positive integer $n$ exists for which $n!$ ends in exactly $k$ trailing zeros?',
    answer: '$9$',
    acceptedAnswers: ['9'],
    answerHint: 'Whole number',
    solution:
      'The number of trailing zeros $v_5(n!)$ increases only at multiples of $5$. Since $v_5(205!) = \\lfloor 205/5 \\rfloor + \\lfloor 205/25 \\rfloor + \\lfloor 205/125 \\rfloor = 41 + 8 + 1 = 50$, the $41$ multiples of $5$ from $5$ to $205$ produce exactly $41$ distinct positive values of $v_5(n!) \\le 50$. Hence $50 - 41 = 9$ values in $\\{1, \\dots, 50\\}$ are impossible.',
  },
  {
    id: 'F-NT-14',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the number of trailing zeros in the decimal representation of the product $1! \\cdot 2! \\cdot 3! \\cdots 35!$.',
    answer: '$123$',
    acceptedAnswers: ['123'],
    answerHint: 'Whole number',
    solution:
      'Count factors of $5$ across all $k!$ ($1 \\le k \\le 35$). Each multiple $5j$ ($j = 1, \\dots, 7$) appears in $36 - 5j$ factorials, contributing $31 + 26 + 21 + 16 + 11 + 6 + 1 = 112$. In addition, $25$ contributes an extra factor of $5$ to $25!, 26!, \\dots, 35!$ ($11$ factorials). Total trailing zeros $= 112 + 11 = 123$.',
  },
  {
    id: 'F-NT-15',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the number of ordered pairs of positive integers $(x, y)$ satisfying $x^2 + 3xy + 2y^2 = 2520$.',
    answer: '$4$',
    acceptedAnswers: ['4'],
    answerHint: 'Whole number',
    solution:
      'Factor the left side as $(x + y)(x + 2y) = 2520$. Let $d_1 = x + y$ and $d_2 = x + 2y$, so $d_1 d_2 = 2520$. Positivity of $y = d_2 - d_1$ and $x = 2d_1 - d_2$ requires $d_1 < d_2 < 2d_1$, i.e. $1260 < d_1^2 < 2520$, so $36 \\le d_1 \\le 50$. The divisors of $2520$ in $[36, 50]$ are $36, 40, 42,$ and $45$, giving $4$ pairs.',
  },
  {
    id: 'F-NT-16',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the number of ordered pairs of positive integers $(x, y)$ satisfying $\\dfrac{3}{x} + \\dfrac{4}{y} = \\dfrac{1}{5}$.',
    answer: '$18$',
    acceptedAnswers: ['18'],
    answerHint: 'Whole number',
    solution:
      'Clear denominators to get $15y + 20x = xy$, which rearranges to $(x - 15)(y - 20) = 300$. Since $x, y > 0$ implies $x > 15$ and $y > 20$, both factors are positive divisors of $300 = 2^2 \\cdot 3^1 \\cdot 5^2$. Thus there are $(2 + 1)(1 + 1)(2 + 1) = 18$ ordered pairs.',
  },
  {
    id: 'F-NT-17',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the remainder when $13^{3^{2027}}$ is divided by $100$.',
    answer: '$17$',
    acceptedAnswers: ['17'],
    answerHint: 'Whole number',
    solution:
      'Note that $13^4 \\equiv 61 \\pmod{100}$ and $61^5 \\equiv 1 \\pmod{100}$, so $13^{20} \\equiv 1 \\pmod{100}$. Since $3^4 = 81 \\equiv 1 \\pmod{20}$ and $2027 \\equiv 3 \\pmod{4}$, we have $3^{2027} \\equiv 3^3 = 27 \\equiv 7 \\pmod{20}$. Thus $13^{3^{2027}} \\equiv 13^7 = 13^4 \\cdot 13^3 \\equiv 61 \\cdot 97 = 5917 \\equiv 17 \\pmod{100}$.',
  },
  {
    id: 'F-NT-18',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the remainder when $2^{2026} + 3^{2026} + 5^{2026}$ is divided by $77$.',
    answer: '$50$',
    acceptedAnswers: ['50'],
    answerHint: 'Whole number',
    solution:
      'Factor $77 = 7 \\cdot 11$. Modulo $7$: $2026 \\equiv 4 \\pmod{6}$, so $2^4 + 3^4 + 5^4 \\equiv 2 + 4 + 2 = 8 \\equiv 1 \\pmod{7}$. Modulo $11$: $2026 \\equiv 6 \\pmod{10}$, so $2^6 + 3^6 + 5^6 \\equiv 9 + 3 + 5 = 17 \\equiv 6 \\pmod{11}$. By the Chinese Remainder Theorem, $N \\equiv 1 \\pmod{7}$ and $N \\equiv 6 \\pmod{11}$ gives $N \\equiv 50 \\pmod{77}$.',
  },
  {
    id: 'F-NT-19',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Let $N$ be the $21$ digit integer $333\\dots 34$ consisting of twenty $3$’s followed by a single $4$. Find the sum of the digits of $N^2$.',
    answer: '$127$',
    acceptedAnswers: ['127'],
    answerHint: 'Whole number',
    solution:
      'Write $N = \\dfrac{10^{21} + 2}{3}$. Squaring gives $N^2 = \\dfrac{10^{42} + 4 \\cdot 10^{21} + 4}{9} = \\dfrac{10^{42} - 1}{9} + 4 \\cdot \\dfrac{10^{21} - 1}{9} + 1$, which consists of twenty one $1$’s, twenty $5$’s, and a final $6$. Its digit sum is $21(1) + 20(5) + 6 = 127$.',
  },
  {
    id: 'F-NT-20',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'For each positive integer $n$, let $R_n = \\dfrac{10^n - 1}{9}$ be the integer consisting of $n$ ones. Find the smallest positive integer $n$ such that $R_n$ is divisible by $9 \\times 13 \\times 41$.',
    answer: '$90$',
    acceptedAnswers: ['90'],
    answerHint: 'Whole number',
    solution:
      'Because $9, 13,$ and $41$ are pairwise coprime, check each factor separately: $9 \\mid R_n \\iff 9 \\mid n$ (by digit sum); $13 \\mid R_n \\iff 6 \\mid n$ (since $10^3 \\equiv -1 \\pmod{13}$); $41 \\mid R_n \\iff 5 \\mid n$ (since $R_5 = 11111 = 41 \\cdot 271$). Thus $n = \\operatorname{lcm}(9, 6, 5) = 90$.',
  },

  // ==================== GEOMETRY & TRIGONOMETRY (10) ====================
  {
    id: 'F-GT-11',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'A right rectangular pyramid $V$-$ABCD$ has base $ABCD$ with $AB = 12\\text{ cm}$ and $BC = 16\\text{ cm}$. If all four lateral edges $VA, VB, VC,$ and $VD$ have length $26\\text{ cm}$, find the height of the pyramid in $\\text{cm}$.',
    answer: '$24\\text{ cm}$',
    acceptedAnswers: ['24'],
    unit: 'cm',
    answerHint: 'Whole number',
    solution:
      'The base diagonal is $AC = \\sqrt{12^2 + 16^2} = 20\\text{ cm}$, so the distance from the base center $O$ to each base vertex is $OA = 10\\text{ cm}$. In right $\\triangle VOA$, the height is $VO = \\sqrt{VA^2 - OA^2} = \\sqrt{26^2 - 10^2} = 24\\text{ cm}$.',
    diagramId: 'paperF_rect_pyramid_12_16_26',
  },
  {
    id: 'F-GT-12',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'A triangular pyramid $V$-$ABC$ has base $\\triangle ABC$ with $AB = 13\\text{ cm}$, $BC = 14\\text{ cm}$, and $CA = 15\\text{ cm}$. If $VA = VB = VC = \\dfrac{97}{8}\\text{ cm}$, find the height of the pyramid in $\\text{cm}$.',
    answer: '$9\\text{ cm}$',
    acceptedAnswers: ['9'],
    unit: 'cm',
    answerHint: 'Whole number',
    solution:
      'Because $VA = VB = VC$, the foot $O$ of the altitude from $V$ to plane $ABC$ is the circumcenter of $\\triangle ABC$. By Heron’s formula, $[\\triangle ABC] = 84\\text{ cm}^2$, so the circumradius is $R = \\dfrac{13 \\cdot 14 \\cdot 15}{4 \\cdot 84} = \\dfrac{65}{8}\\text{ cm}$. Thus the height is $VO = \\sqrt{\\left(\\dfrac{97}{8}\\right)^2 - \\left(\\dfrac{65}{8}\\right)^2} = \\dfrac{72}{8} = 9\\text{ cm}$.',
    diagramId: 'paperF_tri_pyramid_13_14_15',
  },
  {
    id: 'F-GT-13',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Cyclic quadrilateral $ABCD$ is inscribed in a circle with diameter $AC = 65\\text{ cm}$. If $AB = 16\\text{ cm}$ and $AD = 25\\text{ cm}$, find the length of diagonal $BD$ in $\\text{cm}$.',
    answer: '$39\\text{ cm}$',
    acceptedAnswers: ['39'],
    unit: 'cm',
    answerHint: 'Whole number',
    solution:
      'Since $AC$ is a diameter, $\\angle ABC = \\angle ADC = 90^\\circ$. By Pythagoras, $BC = \\sqrt{65^2 - 16^2} = 63\\text{ cm}$ and $CD = \\sqrt{65^2 - 25^2} = 60\\text{ cm}$. By Ptolemy’s theorem, $65 \\cdot BD = AB \\cdot CD + BC \\cdot AD = 16(60) + 63(25) = 960 + 1575 = 2535$, so $BD = 39\\text{ cm}$.',
    diagramId: 'paperF_cyclic_65',
  },
  {
    id: 'F-GT-14',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Two perpendicular chords $AB$ and $CD$ of a circle intersect at an interior point $P$ such that $PA = 9\\text{ cm}$, $PB = 39\\text{ cm}$, and $PC = 13\\text{ cm}$. Find the radius of the circle in $\\text{cm}$.',
    answer: '$25\\text{ cm}$',
    acceptedAnswers: ['25'],
    unit: 'cm',
    answerHint: 'Whole number',
    solution:
      'By Power of a Point, $PD = \\dfrac{PA \\cdot PB}{PC} = \\dfrac{9 \\cdot 39}{13} = 27\\text{ cm}$. For perpendicular chords in a circle of radius $R$, $4R^2 = PA^2 + PB^2 + PC^2 + PD^2 = 81 + 1521 + 169 + 729 = 2500$. Hence $2R = 50\\text{ cm}$ and $R = 25\\text{ cm}$.',
    diagramId: 'paperF_perp_chords_9_39_13',
  },
  {
    id: 'F-GT-15',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Two circles of radii $36\\text{ cm}$ and $144\\text{ cm}$ are externally tangent to each other, and both are tangent to the same straight line $\\ell$. A third smaller circle is tangent to both circles and to line $\\ell$. Find the radius of the third circle in $\\text{cm}$.',
    answer: '$16\\text{ cm}$',
    acceptedAnswers: ['16'],
    unit: 'cm',
    answerHint: 'Whole number',
    solution:
      'Using the horizontal tangent distance identity $2\\sqrt{R r} = 2\\sqrt{R x} + 2\\sqrt{r x}$, divide by $2\\sqrt{R r x}$ to get $\\dfrac{1}{\\sqrt{x}} = \\dfrac{1}{\\sqrt{144}} + \\dfrac{1}{\\sqrt{36}} = \\dfrac{1}{12} + \\dfrac{1}{6} = \\dfrac{1}{4}$. Therefore $\\sqrt{x} = 4$ and $x = 16\\text{ cm}$.',
    diagramId: 'paperF_three_tangent_circles',
  },
  {
    id: 'F-GT-16',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In $\\triangle ABC$, $AB = 14\\text{ cm}$, $AC = 21\\text{ cm}$, and $BC = 25\\text{ cm}$. The internal angle bisector of $\\angle BAC$ meets $BC$ at $D$. Find the length of $AD$ in $\\text{cm}$.',
    answer: '$12\\text{ cm}$',
    acceptedAnswers: ['12'],
    unit: 'cm',
    answerHint: 'Whole number',
    solution:
      'By the Angle Bisector Theorem, $BD : DC = 14 : 21 = 2 : 3$, so $BD = 10\\text{ cm}$ and $DC = 15\\text{ cm}$. Using the angle bisector length formula (from Stewart’s theorem), $AD^2 = AB \\cdot AC - BD \\cdot DC = 14(21) - 10(15) = 294 - 150 = 144$, so $AD = 12\\text{ cm}$.',
    diagramId: 'paperF_bisector_14_21_25',
  },
  {
    id: 'F-GT-17',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Evaluate the product $\\displaystyle \\prod_{k=1}^{15} \\big(1 + \\tan(3k)^\\circ\\big)$.',
    answer: '$256$',
    acceptedAnswers: ['256'],
    answerHint: 'Whole number',
    solution:
      'Whenever $\\alpha + \\beta = 45^\\circ$, $\\tan\\alpha + \\tan\\beta = 1 - \\tan\\alpha\\tan\\beta$, so $(1 + \\tan\\alpha)(1 + \\tan\\beta) = 2$. Pairing $(3^\\circ, 42^\\circ), (6^\\circ, 39^\\circ), \\dots, (21^\\circ, 24^\\circ)$ gives $7$ pairs with product $2^7$, and the remaining term $k = 15$ is $1 + \\tan 45^\\circ = 2$. The total product is $2^8 = 256$.',
  },
  {
    id: 'F-GT-18',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In acute $\\triangle ABC$, the orthocenter is $H$, the circumcenter is $O$, and the circumradius is $13\\text{ cm}$. If $BC = 24\\text{ cm}$, find the length of $AH$ in $\\text{cm}$.',
    answer: '$10\\text{ cm}$',
    acceptedAnswers: ['10'],
    unit: 'cm',
    answerHint: 'Whole number',
    solution:
      'Let $M$ be the midpoint of $BC$. Since $OB = 13\\text{ cm}$ and $BM = 12\\text{ cm}$, $OM = \\sqrt{13^2 - 12^2} = 5\\text{ cm}$. By the Euler line / orthocenter distance theorem for an acute triangle, $AH = 2OM = 2(5) = 10\\text{ cm}$.',
    diagramId: 'paperF_orthocenter_13_24',
  },
  {
    id: 'F-GT-19',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In $\\triangle ABC$ of area $90\\text{ cm}^2$, point $D$ lies on side $BC$ with $BD : DC = 2 : 3$, and point $E$ lies on side $AC$ with $AE : EC = 1 : 2$. Segments $AD$ and $BE$ intersect at point $P$. Find the area of quadrilateral $CDPE$ in $\\text{cm}^2$.',
    answer: '$44\\text{ cm}^2$',
    acceptedAnswers: ['44'],
    unit: 'cm²',
    answerHint: 'Whole number',
    solution:
      'Assign masses $m_C = 2$, $m_B = 3$ (balancing $D$ with $BD : DC = 2 : 3$), and $m_A = 4$ (balancing $E$ with $AE : EC = 1 : 2$). Then $m_E = 6$, so $BP : PE = m_E : m_B = 2 : 1$. We have $[\\triangle ACD] = \\dfrac{3}{5}(90) = 54\\text{ cm}^2$ and $[\\triangle ABE] = \\dfrac{1}{3}(90) = 30\\text{ cm}^2$, giving $[\\triangle APE] = \\dfrac{1}{3}(30) = 10\\text{ cm}^2$. Thus $[CDPE] = 54 - 10 = 44\\text{ cm}^2$.',
    diagramId: 'paperF_mass_points_90',
  },
  {
    id: 'F-GT-20',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In isosceles $\\triangle ABC$, $AB = AC = 40\\text{ cm}$ and $BC = 48\\text{ cm}$. Let $I$ be the incenter and $O$ be the circumcenter of $\\triangle ABC$. Find the distance $OI$ in $\\text{cm}$.',
    answer: '$5\\text{ cm}$',
    acceptedAnswers: ['5'],
    unit: 'cm',
    answerHint: 'Whole number',
    solution:
      'The altitude to $BC$ is $\\sqrt{40^2 - 24^2} = 32\\text{ cm}$, so the area is $\\dfrac{1}{2}(48)(32) = 768\\text{ cm}^2$ and semiperimeter is $s = 64\\text{ cm}$. Thus $r = \\dfrac{768}{64} = 12\\text{ cm}$ and $R = \\dfrac{40 \\cdot 40 \\cdot 48}{4 \\cdot 768} = 25\\text{ cm}$. By Euler’s formula, $OI = \\sqrt{R(R - 2r)} = \\sqrt{25(25 - 24)} = 5\\text{ cm}$.',
    diagramId: 'paperF_iso_oi_40_48',
  },

  // ==================== COMBINATORICS, COUNTING & GAME LOGIC (10) ====================
  {
    id: 'F-CG-11',
    paper: 'F',
    topic: 'Combinatorics, Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'Eight distinct points are placed on a circle. In how many ways can we draw $3$ chords with $6$ distinct endpoints (using $6$ of the $8$ points) such that no two of the $3$ chords intersect?',
    answer: '$140$',
    acceptedAnswers: ['140'],
    answerHint: 'Whole number',
    solution:
      'First choose which $6$ of the $8$ points are used in $\\binom{8}{6} = 28$ ways. The number of noncrossing pairings of $6$ points on a circle is the Catalan number $C_3 = \\dfrac{1}{4}\\binom{6}{3} = 5$. Thus there are $28 \\times 5 = 140$ valid configurations.',
  },
  {
    id: 'F-CG-12',
    paper: 'F',
    topic: 'Combinatorics, Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'Around a circular table there are $12$ numbered chairs. In how many ways can we choose $4$ chairs so that no two chosen chairs are adjacent?',
    answer: '$105$',
    acceptedAnswers: ['105'],
    answerHint: 'Whole number',
    solution:
      'Split by whether chair $1$ is chosen. If chair $1$ is chosen, chairs $2$ and $12$ are excluded, leaving $3$ nonadjacent chairs to choose from the remaining $9$ in a row: $\\binom{9 - 3 + 1}{3} = \\binom{7}{3} = 35$. If chair $1$ is not chosen, choose $4$ nonadjacent chairs from $11$ in a row: $\\binom{11 - 4 + 1}{4} = \\binom{8}{4} = 70$. Total $= 35 + 70 = 105$.',
  },
  {
    id: 'F-CG-13',
    paper: 'F',
    topic: 'Combinatorics, Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'How many $6$ letter strings formed from the alphabet $\\{A, B, C\\}$ contain no two consecutive A’s and no two consecutive B’s?',
    answer: '$239$',
    acceptedAnswers: ['239'],
    answerHint: 'Whole number',
    solution:
      'Let $u_n$ be the number of valid length $n$ strings ending in C, and $v_n$ the number ending in A or B. Then $u_1 = 1$, $v_1 = 2$, $u_{n+1} = u_n + v_n$, and $v_{n+1} = 2u_n + v_n$. Computing $(u_n, v_n)$ gives $(1, 2), (3, 4), (7, 10), (17, 24), (41, 58), (99, 140)$. Thus the total for $n = 6$ is $99 + 140 = 239$.',
  },
  {
    id: 'F-CG-14',
    paper: 'F',
    topic: 'Combinatorics, Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'Find the number of ordered $4$ tuples of integers $(a, b, c, d)$ such that $a + b + c + d = 16$ and $1 \\le a, b, c, d \\le 6$.',
    answer: '$125$',
    acceptedAnswers: ['125'],
    answerHint: 'Whole number',
    solution:
      'Substitute $y_i = 6 - a_i$ for each variable, so $y_1 + y_2 + y_3 + y_4 = 24 - 16 = 8$ with $0 \\le y_i \\le 5$. By Inclusion–Exclusion, start with $\\binom{8 + 3}{3} = 165$ nonnegative solutions and subtract those with one $y_i \\ge 6$: $\\binom{4}{1}\\binom{2 + 3}{3} = 4 \\cdot 10 = 40$. Since two variables cannot both be $\\ge 6$, the count is $165 - 40 = 125$.',
  },
  {
    id: 'F-CG-15',
    paper: 'F',
    topic: 'Combinatorics, Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'Find the number of ordered $4$ tuples of positive integers $(a, b, c, d)$ satisfying $a + b + c + d \\le 12$.',
    answer: '$495$',
    acceptedAnswers: ['495'],
    answerHint: 'Whole number',
    solution:
      'Introduce a slack variable $s = 12 - (a + b + c + d) \\ge 0$ and shift $x_i = a_i - 1 \\ge 0$. Then $x_1 + x_2 + x_3 + x_4 + s = 8$ in nonnegative integers. By Stars and Bars, there are $\\binom{8 + 4}{4} = \\binom{12}{4} = 495$ solutions.',
  },
  {
    id: 'F-CG-16',
    paper: 'F',
    topic: 'Combinatorics, Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'Six distinct cards numbered $1, 2, 3, 4, 5, 6$ are distributed into three labeled boxes $A, B,$ and $C$ so that <strong>no box is empty</strong> and cards $1$ and $2$ do <strong>not</strong> end up in the same box. How many valid distributions exist?',
    answer: '$390$',
    acceptedAnswers: ['390'],
    answerHint: 'Whole number',
    solution:
      'First place card $1$ into any of the $3$ boxes ($3$ choices) and card $2$ into either of the remaining $2$ boxes ($2$ choices), giving $3 \\times 2 = 6$ ways. At this stage, $2$ boxes are already nonempty and exactly $1$ box is still empty. The remaining $4$ cards ($3, 4, 5, 6$) can be assigned to the $3$ boxes in $3^4 = 81$ total ways, of which $2^4 = 16$ ways leave that third box empty. Thus there are $6 \\times (81 - 16) = 6 \\times 65 = 390$ valid distributions.',
  },
  {
    id: 'F-CG-17',
    paper: 'F',
    topic: 'Combinatorics, Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'On a coordinate grid, how many shortest paths connect $(0, 0)$ to $(6, 4)$ moving only $1$ unit right or $1$ unit up at each step, while avoiding <strong>both</strong> blocked points $(2, 1)$ and $(4, 2)$?',
    answer: '$69$',
    acceptedAnswers: ['69'],
    unit: 'paths',
    answerHint: 'Whole number',
    solution:
      'Without restrictions, there are $\\binom{6 + 4}{4} = \\binom{10}{4} = 210$ paths. Apply Inclusion–Exclusion on the two blocked points: paths through $(2, 1)$ number $\\binom{3}{1}\\binom{7}{3} = 3 \\times 35 = 105$; paths through $(4, 2)$ number $\\binom{6}{2}\\binom{4}{2} = 15 \\times 6 = 90$; paths through both $(2, 1)$ and $(4, 2)$ number $\\binom{3}{1}\\binom{3}{1}\\binom{4}{2} = 3 \\times 3 \\times 6 = 54$. Hence the number of valid paths is $210 - 105 - 90 + 54 = 69$.',
    diagramId: 'paperF_grid_6x4_avoid_two',
  },
  {
    id: 'F-CG-18',
    paper: 'F',
    topic: 'Combinatorics, Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'Five rational pirates ranked $1$ (most senior) to $5$ (most junior) divide $120$ gold coins. The most senior surviving pirate proposes an integer division, and all surviving pirates (including the proposer) vote. A proposal passes only with a strict majority (more than half voting YES); otherwise the proposer is thrown overboard and the next senior pirate proposes. Each pirate prioritizes: (1) surviving, (2) maximizing coins, and (3) throwing another pirate overboard on a coin tie. How many coins does Pirate $1$ keep?',
    answer: '$117$',
    acceptedAnswers: ['117'],
    answerHint: 'Whole number',
    solution:
      'Work backward: with $2$ pirates ($P_4, P_5$), strict majority needs $2$ votes, so $P_5$ always rejects and $P_4$ dies. With $3$ pirates ($P_3, P_4, P_5$), $P_4$ votes YES even for $0$ coins to survive, so $P_3$ gets $(120, 0, 0)$. With $4$ pirates ($P_2..P_5$), $P_2$ needs $2$ allies and bribes $P_4, P_5$ with $1$ coin each: $(118, 0, 1, 1)$. With $5$ pirates, $P_1$ needs $2$ allies and bribes $P_3$ ($1$ coin) and either $P_4$ or $P_5$ ($2$ coins), keeping $120 - 3 = 117$ coins.',
  },
  {
    id: 'F-CG-19',
    paper: 'F',
    topic: 'Combinatorics, Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'Alice and Bob play a game starting with a single pile of $N$ stones. On each turn, a player removes $1, 3,$ or $4$ stones, and the player taking the last stone wins. Alice moves first. For how many integers $N \\in \\{1, 2, \\dots, 100\\}$ does Bob have a winning strategy?',
    answer: '$29$',
    acceptedAnswers: ['29'],
    answerHint: 'Whole number',
    solution:
      'Label $N$ as Losing (L) for the first player if every move leads to a Winning (W) position: $0$ is L, $1$ is W, $2$ is L, $3, 4, 5, 6$ are W, $7$ is L, $8$ is W, $9$ is L. This repeats with period $7$: $N$ is L if and only if $N \\equiv 0$ or $2 \\pmod{7}$. In $\\{1, \\dots, 100\\}$, there are $14$ multiples of $7$ and $15$ numbers congruent to $2 \\pmod{7}$, giving $14 + 15 = 29$ losing positions for Alice.',
  },
  {
    id: 'F-CG-20',
    paper: 'F',
    topic: 'Combinatorics, Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'Four players $A, B, C,$ and $D$ stand in a circle playing a passing game. Player $A$ starts with the ball, and on each turn the player holding the ball passes it uniformly at random to one of the other $3$ players. What is the probability that Player $A$ holds the ball again after $4$ passes?',
    answer: '$\\dfrac{7}{27}$',
    acceptedAnswers: ['7/27'],
    answerHint: 'Simplified fraction, e.g. 3/4',
    solution:
      'Let $p_n$ be the probability that Player $A$ holds the ball after $n$ passes. If Player $A$ has the ball, it always leaves $A$ on the next pass; if another player has the ball, it reaches $A$ with probability $\\dfrac{1}{3}$. Thus $p_0 = 1$ and $p_{n+1} = \\dfrac{1}{3}(1 - p_n)$, giving $p_1 = 0$, $p_2 = \\dfrac{1}{3}$, $p_3 = \\dfrac{2}{9}$, and $p_4 = \\dfrac{1}{3}\\left(1 - \\dfrac{2}{9}\\right) = \\dfrac{7}{27}$.',
  },
];

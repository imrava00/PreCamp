import type { Question } from '../types.js';

/**
 * Paper D Expansion (Grades 7–8): 40 Additional Open-Ended Questions (D-AI-11..D-CO-20).
 * Matches Paper D's exact 4-topic and difficulty distribution.
 */
export const PAPER_D_EXTRA_QUESTIONS: Question[] = [
  // Algebra & Inequalities (10: 1 Intermediate, 9 Challenge)
  {
    id: 'D-AI-11',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Intermediate',
    prompt:
      'Let $P(x)$ be a monic cubic polynomial such that $P(1) = 1$, $P(2) = 4$, and $P(3) = 9$. Find the value of $P(5)$.',
    answer: '$49$',
    acceptedAnswers: ['49'],
    answerHint: 'Enter an integer',
    solution:
      'Notice $P(x) - x^2$ is a monic cubic vanishing at $1, 2, 3$, so $P(x) = x^2 + (x - 1)(x - 2)(x - 3)$. Substituting $x = 5$ gives $P(5) = 25 + 4 \\cdot 3 \\cdot 2 = 49$.',
  },
  {
    id: 'D-AI-12',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'Evaluate the exact value of $$\\dfrac{1}{1 - 2^{1/8}} + \\dfrac{1}{1 + 2^{1/8}} + \\dfrac{2}{1 + 2^{1/4}} + \\dfrac{4}{1 + 2^{1/2}}.$$',
    answer: '$-8$',
    acceptedAnswers: ['-8'],
    answerHint: 'Enter an integer',
    solution:
      'Let $a = 2^{1/8}$. Combine pairwise from left to right: $\\dfrac{1}{1 - a} + \\dfrac{1}{1 + a} = \\dfrac{2}{1 - a^2}$, then $+ \\dfrac{2}{1 + a^2} = \\dfrac{4}{1 - a^4}$, and finally $+ \\dfrac{4}{1 + a^4} = \\dfrac{8}{1 - a^8} = \\dfrac{8}{1 - 2} = -8$.',
  },
  {
    id: 'D-AI-13',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'Real numbers $x > 1$ and $y > 1$ satisfy $\\log_3 x \\cdot \\log_3 y = 9$. Find the minimum possible value of $\\log_3(x^4 y)$.',
    answer: '$12$',
    acceptedAnswers: ['12'],
    answerHint: 'Enter a whole number',
    solution:
      'Let $u = \\log_3 x > 0$ and $v = \\log_3 y > 0$, so $uv = 9$. By AM–GM, $\\log_3(x^4 y) = 4u + v \\ge 2\\sqrt{4uv} = 2\\sqrt{36} = 12$, attained when $4u = v = 6$.',
  },
  {
    id: 'D-AI-14',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'Find the minimum possible value of $$\\sqrt{x^2 - 6x + 18} + \\sqrt{x^2 - 22x + 130}$$ over all real numbers $x$.',
    answer: '$10$',
    acceptedAnswers: ['10'],
    answerHint: 'Enter a whole number',
    solution:
      'Rewrite as $\\sqrt{(x - 3)^2 + (0 - 3)^2} + \\sqrt{(x - 11)^2 + (0 - (-3))^2}$, which is the sum of distances from $P(x, 0)$ to $A(3, 3)$ and $B(11, -3)$. By the triangle inequality, the minimum equals $AB = \\sqrt{(11 - 3)^2 + (-3 - 3)^2} = \\sqrt{64 + 36} = 10$.',
  },
  {
    id: 'D-AI-15',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'For each positive integer $n$, define $B_n = \\dfrac{12^n}{n!}$. Find the largest positive integer $n$ for which $B_n$ attains its maximum value.',
    answer: '$12$',
    acceptedAnswers: ['12'],
    answerHint: 'Enter a positive integer',
    solution:
      'Compare consecutive terms: $\\dfrac{B_n}{B_{n-1}} = \\dfrac{12}{n}$. Thus $B_n > B_{n-1}$ for $n < 12$, $B_{12} = B_{11}$, and $B_n < B_{n-1}$ for $n > 12$. The largest maximizing index is $n = 12$.',
  },
  {
    id: 'D-AI-16',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'When the exact sum $$\\sum_{k=1}^{12} \\dfrac{k}{k^4 + k^2 + 1}$$ is written as a reduced fraction $\\dfrac{p}{q}$ with $\\gcd(p,\\ q) = 1$, find $p + q$.',
    answer: '$235$',
    acceptedAnswers: ['235'],
    answerHint: 'Enter a whole number',
    solution:
      'Factor $k^4 + k^2 + 1 = (k^2 - k + 1)(k^2 + k + 1)$, so $\\dfrac{k}{k^4 + k^2 + 1} = \\dfrac{1}{2}\\left(\\dfrac{1}{k^2 - k + 1} - \\dfrac{1}{k^2 + k + 1}\\right)$. Telescoping from $k = 1$ to $12$ gives $\\dfrac{1}{2}\\left(1 - \\dfrac{1}{157}\\right) = \\dfrac{78}{157}$, so $p + q = 78 + 157 = 235$.',
  },
  {
    id: 'D-AI-17',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'Real numbers $a,\\ b,$ and $c$ satisfy $a + b + c = 12$ and $ab + bc + ca = 45$. Find the maximum possible value of $a$.',
    answer: '$6$',
    acceptedAnswers: ['6'],
    answerHint: 'Enter a whole number',
    solution:
      'We have $b + c = 12 - a$ and $bc = 45 - a(12 - a) = a^2 - 12a + 45$. Since $b, c$ are real, $(b + c)^2 - 4bc \\ge 0 \\implies (12 - a)^2 - 4(a^2 - 12a + 45) = -3(a - 2)(a - 6) \\ge 0$, so $2 \\le a \\le 6$. Equality at $a = 6, b = c = 3$.',
  },
  {
    id: 'D-AI-18',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'Let $r$ and $s$ be the roots of $x^2 - 7x + 3 = 0$. Find the exact value of $r^3 + s^3$.',
    answer: '$280$',
    acceptedAnswers: ['280'],
    answerHint: 'Enter an integer',
    solution:
      'By Vieta’s formulas, $r + s = 7$ and $rs = 3$. Therefore $r^3 + s^3 = (r + s)^3 - 3rs(r + s) = 343 - 3(3)(7) = 343 - 63 = 280$.',
  },
  {
    id: 'D-AI-19',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'Positive real numbers $x$, $y$, and $z$ with $xyz > 1$ satisfy $$x + \\dfrac{1}{y} = 3, \\qquad y + \\dfrac{1}{z} = \\dfrac{5}{3}, \\qquad z + \\dfrac{1}{x} = 2.$$ Find the exact value of $xyz$.',
    answer: '$3$',
    acceptedAnswers: ['3'],
    answerHint: 'Enter a whole number',
    solution:
      'Multiply all three equations: $xyz + \\dfrac{1}{xyz} + \\left(x + \\dfrac{1}{y}\\right) + \\left(y + \\dfrac{1}{z}\\right) + \\left(z + \\dfrac{1}{x}\\right) = 3 \\cdot \\dfrac{5}{3} \\cdot 2 = 10$. Subtracting $3 + \\dfrac{5}{3} + 2 = \\dfrac{20}{3}$ gives $xyz + \\dfrac{1}{xyz} = \\dfrac{10}{3}$, so with $xyz > 1$ we obtain $xyz = 3$.',
  },
  {
    id: 'D-AI-20',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'Let $\\lfloor u \\rfloor$ denote the greatest integer less than or equal to $u$. Find the sum of all positive integers $n$ satisfying $$\\left\\lfloor \\dfrac{n}{3} \\right\\rfloor + \\left\\lfloor \\dfrac{n}{5} \\right\\rfloor = 6.$$',
    answer: '$39$',
    acceptedAnswers: ['39'],
    answerHint: 'Enter a whole number',
    solution:
      'Since $f(n) = \\lfloor n/3 \\rfloor + \\lfloor n/5 \\rfloor$ is nondecreasing, test values near $\\dfrac{8n}{15} \\approx 6$: $f(11) = 3 + 2 = 5$, $f(12) = 4 + 2 = 6$, $f(13) = 4 + 2 = 6$, $f(14) = 4 + 2 = 6$, and $f(15) = 5 + 3 = 8$. The sum is $12 + 13 + 14 = 39$.',
  },

  // Number Theory (10: 10 Challenge)
  {
    id: 'D-NT-11',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt: 'Find the last two digits of $$7^{3^{2025}}.$$',
    answer: '$43$',
    acceptedAnswers: ['43'],
    answerHint: 'Enter a two digit integer',
    solution:
      'Since $7^4 = 2401 \\equiv 1 \\pmod{100}$, we reduce the exponent modulo $4$: $3^{2025} \\equiv (-1)^{2025} \\equiv 3 \\pmod{4}$. Thus $7^{3^{2025}} \\equiv 7^3 = 343 \\equiv 43 \\pmod{100}$.',
  },
  {
    id: 'D-NT-12',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the single digit $a$ ($0$ to $9$) such that the six digit integer $\\overline{4a725a}$ is divisible by $11$.',
    answer: '$7$',
    acceptedAnswers: ['7'],
    answerHint: 'Enter a single digit',
    solution:
      'By the divisibility rule for $11$, the alternating digit sum $(4 + 7 + 5) - (a + 2 + a) = 14 - 2a$ must be divisible by $11$. Setting $14 - 2a = 0$ gives $a = 7$.',
  },
  {
    id: 'D-NT-13',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the smallest positive integer $N$ that leaves a remainder of $2$ when divided by $5$, a remainder of $3$ when divided by $7$, and a remainder of $5$ when divided by $9$.',
    answer: '$122$',
    acceptedAnswers: ['122'],
    answerHint: 'Enter a positive integer',
    solution:
      'Numbers satisfying $N \\equiv 2 \\pmod{5}$ and $N \\equiv 3 \\pmod{7}$ are $N \\equiv 17 \\pmod{35}$ ($17, 52, 87, 122, \\dots$). Testing modulo $9$ gives $122 = 13 \\times 9 + 5$, so $N = 122$.',
  },
  {
    id: 'D-NT-14',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'A positive integer $n$ has exactly $12$ positive divisors, $2n$ has exactly $16$ positive divisors, and $3n$ has exactly $18$ positive divisors. Find the smallest possible value of $n$.',
    answer: '$60$',
    acceptedAnswers: ['60'],
    answerHint: 'Enter a positive integer',
    solution:
      'Write $n = 2^a 3^b m$ with $\\gcd(m, 6) = 1$. Then $\\dfrac{a + 2}{a + 1} = \\dfrac{16}{12} = \\dfrac{4}{3} \\implies a = 2$ and $\\dfrac{b + 2}{b + 1} = \\dfrac{18}{12} = \\dfrac{3}{2} \\implies b = 1$. Then $3 \\cdot 2 \\cdot \\tau(m) = 12 \\implies \\tau(m) = 2$, so the smallest choice is $m = 5$, giving $n = 2^2 \\cdot 3 \\cdot 5 = 60$.',
  },
  {
    id: 'D-NT-15',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt: 'Determine the sum of all distinct prime factors of $2^{12} + 1$.',
    answer: '$258$',
    acceptedAnswers: ['258'],
    answerHint: 'Enter a positive integer',
    solution:
      'Factor $2^{12} + 1 = (2^4)^3 + 1 = (2^4 + 1)(2^8 - 2^4 + 1) = 17 \\times 241$. Both $17$ and $241$ are prime, so their sum is $17 + 241 = 258$.',
  },
  {
    id: 'D-NT-16',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'How many ordered pairs of positive integers $(a,\\ b)$ satisfy $\\gcd(a,\\ b) = 6$ and $\\operatorname{lcm}(a,\\ b) = 720$?',
    answer: '$8$',
    acceptedAnswers: ['8'],
    unit: 'pairs',
    answerHint: 'Enter a whole number',
    solution:
      'Write $a = 6x$ and $b = 6y$ with $\\gcd(x, y) = 1$. Then $xy = 720 \\div 6 = 120 = 2^3 \\cdot 3 \\cdot 5$. Each of the $3$ distinct prime power factors ($8, 3, 5$) goes wholly to $x$ or $y$, giving $2^3 = 8$ ordered pairs.',
  },
  {
    id: 'D-NT-17',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the sum of $x + y$ over all ordered pairs of positive integers $(x,\\ y)$ satisfying $$xy - 3x - 5y = 9.$$',
    answer: '$184$',
    acceptedAnswers: ['184'],
    answerHint: 'Enter a whole number',
    solution:
      'Add $15$ to both sides: $(x - 5)(y - 3) = 24$. Since $x, y \\ge 1$, no negative factor pair of $24$ yields $y \\ge 1$, so all $8$ positive factor pairs of $24$ are valid. Because the sum of divisors of $24$ is $60$, summing $x + y = (x - 5) + (y - 3) + 8$ across all $8$ pairs gives $60 + 60 + 8 \\times 8 = 184$.',
  },
  {
    id: 'D-NT-18',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the sum of all integer bases $b \\ge 5$ for which the base $b$ integer $(243)_b$ is divisible by $b - 3$.',
    answer: '$56$',
    acceptedAnswers: ['56'],
    answerHint: 'Enter a whole number',
    solution:
      'In base $10$, $(243)_b = 2b^2 + 4b + 3$. By the Remainder Theorem, dividing by $b - 3$ leaves remainder $2(3^2) + 4(3) + 3 = 33$, so $(b - 3) \\mid 33$. With $b \\ge 5$ ($b - 3 \\ge 2$), the divisors are $b - 3 \\in \\{3, 11, 33\\}$, giving $b \\in \\{6, 14, 36\\}$ whose sum is $56$.',
  },
  {
    id: 'D-NT-19',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the exact exponent of $3$ in the prime factorization of $40!$.',
    answer: '$18$',
    acceptedAnswers: ['18'],
    answerHint: 'Enter a whole number',
    solution:
      'By Legendre’s formula, $v_3(40!) = \\left\\lfloor \\dfrac{40}{3} \\right\\rfloor + \\left\\lfloor \\dfrac{40}{9} \\right\\rfloor + \\left\\lfloor \\dfrac{40}{27} \\right\\rfloor = 13 + 4 + 1 = 18$.',
  },
  {
    id: 'D-NT-20',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt: 'Determine the last nonzero digit of $20!$ when written in base $10$.',
    answer: '$4$',
    acceptedAnswers: ['4'],
    answerHint: 'Enter a single digit',
    solution:
      'Remove the $v_5(20!) = 4$ factors of $10$: strip $5, 10, 15, 20$ to leave $1 \\cdot 2 \\cdot 3 \\cdot 4 = 24$ and reduce the remaining numbers modulo $10$, compensating by dividing out $2^4 = 16$. Using $20! = 2^{18} \\cdot 3^8 \\cdot 5^4 \\cdot 7^2 \\cdot 11 \\cdot 13 \\cdot 17 \\cdot 19$, strip $10^4$ to get $2^{14} \\cdot 3^8 \\cdot 7^2 \\cdot 11 \\cdot 13 \\cdot 17 \\cdot 19 \\equiv 4 \\cdot 1 \\cdot 9 \\cdot 1 \\cdot 3 \\cdot 7 \\cdot 9 \\equiv 4 \\pmod{10}$.',
  },

  // Geometry & Trigonometry (10: 10 Challenge)
  {
    id: 'D-GT-11',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In right $\\triangle ABC$ with $\\angle B = 90^\\circ$, $AB = 8\\text{ cm}$ and $BC = 15\\text{ cm}$. Let $D$ be the foot of the altitude from $B$ to hypotenuse $AC$. Find the exact length of $BD$ as a reduced fraction in $\\text{cm}$.',
    answer: '$\\dfrac{120}{17}\\text{ cm}$',
    acceptedAnswers: ['120/17'],
    unit: 'cm',
    answerHint: 'Enter a reduced fraction (e.g. 120/17)',
    solution:
      'By Pythagoras, $AC = \\sqrt{8^2 + 15^2} = 17\\text{ cm}$. Equating twice the area gives $AB \\cdot BC = AC \\cdot BD \\implies BD = \\dfrac{8 \\times 15}{17} = \\dfrac{120}{17}\\text{ cm}$.',
    diagramId: 'paperD_right_alt_8_15',
  },
  {
    id: 'D-GT-12',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'For an acute angle $\\theta$ satisfying $\\sin\\theta = \\dfrac{5}{13}$, find the exact value of $169\\sin(2\\theta)$.',
    answer: '$120$',
    acceptedAnswers: ['120'],
    answerHint: 'Enter a whole number',
    solution:
      'Since $\\theta$ is acute, $\\cos\\theta = \\sqrt{1 - \\dfrac{25}{169}} = \\dfrac{12}{13}$. By the double angle identity, $\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta = \\dfrac{120}{169}$, so $169\\sin(2\\theta) = 120$.',
  },
  {
    id: 'D-GT-13',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Find the exact area of the convex quadrilateral with vertices $A(1,\\ 2)$, $B(6,\\ 1)$, $C(8,\\ 7)$, and $D(3,\\ 6)$ in square units.',
    answer: '$25$',
    acceptedAnswers: ['25'],
    answerHint: 'Enter a whole number',
    solution:
      'Apply the Shoelace Formula in counterclockwise order: $\\dfrac{1}{2}|(1 \\cdot 1 + 6 \\cdot 7 + 8 \\cdot 6 + 3 \\cdot 2) - (2 \\cdot 6 + 1 \\cdot 8 + 7 \\cdot 3 + 6 \\cdot 1)| = \\dfrac{1}{2}|97 - 47| = 25$.',
    diagramId: 'paperD_coord_quad',
  },
  {
    id: 'D-GT-14',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'An ant crawls along the outer surface of a solid rectangular box of dimensions $4\\text{ cm} \\times 5\\text{ cm} \\times 7\\text{ cm}$ from one corner to the diagonally opposite corner. Find the square of the shortest path length in $\\text{cm}^2$.',
    answer: '$130\\text{ cm}^2$',
    acceptedAnswers: ['130'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'Unfolding two adjacent faces yields three candidate squared distances: $(4 + 5)^2 + 7^2 = 130$, $(4 + 7)^2 + 5^2 = 146$, and $(5 + 7)^2 + 4^2 = 160$. The minimum is $130\\text{ cm}^2$.',
    diagramId: 'paperD_box_ant_4_5_7',
  },
  {
    id: 'D-GT-15',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In right $\\triangle ABC$ with $\\angle C = 90^\\circ$, the legs measure $AC = 7\\text{ cm}$ and $BC = 24\\text{ cm}$. Find the radius of the inscribed circle of $\\triangle ABC$ in $\\text{cm}$.',
    answer: '$3\\text{ cm}$',
    acceptedAnswers: ['3'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'The hypotenuse is $AB = \\sqrt{7^2 + 24^2} = 25\\text{ cm}$. For a right triangle, the inradius is $r = \\dfrac{AC + BC - AB}{2} = \\dfrac{7 + 24 - 25}{2} = 3\\text{ cm}$.',
    diagramId: 'paperD_right_incircle_7_24',
  },
  {
    id: 'D-GT-16',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In $\\triangle ABC$, the side lengths are $AB = 13\\text{ cm}$, $BC = 14\\text{ cm}$, and $CA = 15\\text{ cm}$. Find the exact area of $\\triangle ABC$ in $\\text{cm}^2$.',
    answer: '$84\\text{ cm}^2$',
    acceptedAnswers: ['84'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'The semiperimeter is $s = \\dfrac{13 + 14 + 15}{2} = 21\\text{ cm}$. By Heron’s formula, $[ABC] = \\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = \\sqrt{7056} = 84\\text{ cm}^2$.',
  },
  {
    id: 'D-GT-17',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In trapezoid $ABCD$ with $AB \\parallel CD$, bases measure $AB = 9\\text{ cm}$ and $CD = 15\\text{ cm}$. Diagonals $AC$ and $BD$ intersect at $P$. If $[ABP] = 27\\text{ cm}^2$, find the total area of trapezoid $ABCD$ in $\\text{cm}^2$.',
    answer: '$192\\text{ cm}^2$',
    acceptedAnswers: ['192'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'Because $\\triangle ABP \\sim \\triangle CDP$ with ratio $9 : 15 = 3 : 5$, the four triangle areas are proportional to $3^2 : 3 \\cdot 5 : 3 \\cdot 5 : 5^2 = 9 : 15 : 15 : 25$. Since $9k = 27 \\implies k = 3$, total area is $(9 + 15 + 15 + 25) \\times 3 = 192\\text{ cm}^2$.',
    diagramId: 'paperD_trap_9_15',
  },
  {
    id: 'D-GT-18',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Two chords $AB$ and $CD$ of a circle intersect inside the circle at point $P$. Given $AP = 6\\text{ cm}$, $PB = 8\\text{ cm}$, and $CP = 4\\text{ cm}$, find the length of $PD$ in $\\text{cm}$.',
    answer: '$12\\text{ cm}$',
    acceptedAnswers: ['12'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'By Power of a Point (Intersecting Chords Theorem), $AP \\cdot PB = CP \\cdot PD \\implies 6 \\times 8 = 4 \\cdot PD \\implies PD = 12\\text{ cm}$.',
    diagramId: 'paperD_chords_6_8_4',
  },
  {
    id: 'D-GT-19',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In $\\triangle ABC$, point $D$ lies on $AB$ and point $E$ lies on $AC$ with $DE \\parallel BC$. Given $AD = 6\\text{ cm}$, $DB = 4\\text{ cm}$, and $[ADE] = 18\\text{ cm}^2$, find the area of trapezoid $DBCE$ in $\\text{cm}^2$.',
    answer: '$32\\text{ cm}^2$',
    acceptedAnswers: ['32'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'Since $\\triangle ADE \\sim \\triangle ABC$ with side ratio $\\dfrac{6}{6 + 4} = \\dfrac{3}{5}$, their area ratio is $\\dfrac{9}{25}$. Hence $[ABC] = 18 \\times \\dfrac{25}{9} = 50\\text{ cm}^2$, and $[DBCE] = 50 - 18 = 32\\text{ cm}^2$.',
    diagramId: 'paperD_parallel_6_4',
  },
  {
    id: 'D-GT-20',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'A regular hexagon is inscribed in a circle of radius $8\\text{ cm}$. Its exact area can be written as $k\\sqrt{3}\\text{ cm}^2$. Find the integer $k$.',
    answer: '$96$',
    acceptedAnswers: ['96'],
    answerHint: 'Enter a whole number',
    solution:
      'A regular hexagon inscribed in a circle of radius $8\\text{ cm}$ decomposes into $6$ equilateral triangles of side $8\\text{ cm}$, giving total area $6 \\times \\dfrac{\\sqrt{3}}{4} \\cdot 8^2 = 96\\sqrt{3}\\text{ cm}^2$, so $k = 96$.',
    diagramId: 'paperD_hex_circle_8',
  },

  // Combinatorics & Counting (10: 10 Challenge)
  {
    id: 'D-CO-11',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'In how many ways can $6$ distinct people sit around a circular table (where rotations are considered identical) if Alice and Bob refuse to sit next to each other?',
    answer: '$72$',
    acceptedAnswers: ['72'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'Total circular seatings is $(6 - 1)! = 120$. Grouping Alice and Bob as a single block yields $(5 - 1)! \\times 2 = 48$ seatings where they sit together. Subtracting leaves $120 - 48 = 72$.',
  },
  {
    id: 'D-CO-12',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'On a coordinate grid, how many paths from $(0,\\ 0)$ to $(4,\\ 4)$ moving only $1$ unit right or $1$ unit up never rise strictly above the diagonal line $y = x$?',
    answer: '$14$',
    acceptedAnswers: ['14'],
    unit: 'paths',
    answerHint: 'Enter a whole number',
    solution:
      'This count is the $4$th Catalan number: $C_4 = \\dfrac{1}{4 + 1}\\binom{8}{4} = \\dfrac{70}{5} = 14$.',
    diagramId: 'paperD_dyck_4x4',
  },
  {
    id: 'D-CO-13',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'In how many ways can a $2 \\times 9$ rectangular board be completely tiled using identical $1 \\times 2$ dominoes?',
    answer: '$55$',
    acceptedAnswers: ['55'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'Let $t_n$ count tilings of a $2 \\times n$ board. Then $t_1 = 1$, $t_2 = 2$, and $t_n = t_{n-1} + t_{n-2}$ (one vertical domino or two horizontal dominoes at the right end), producing $1, 2, 3, 5, 8, 13, 21, 34, 55$, so $t_9 = 55$.',
  },
  {
    id: 'D-CO-14',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'How many binary strings of length $9$ (using only $0$ and $1$) contain no two consecutive $1$s?',
    answer: '$89$',
    acceptedAnswers: ['89'],
    unit: 'strings',
    answerHint: 'Enter a whole number',
    solution:
      'Let $a_n$ be the count for length $n$. Then $a_1 = 2$, $a_2 = 3$, and $a_n = a_{n-1} + a_{n-2}$ (append $0$ or append $01$), giving $2, 3, 5, 8, 13, 21, 34, 55, 89$, so $a_9 = 89$.',
  },
  {
    id: 'D-CO-15',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'Four distinct vertices $A, B, C, D$ are joined in a cycle $A - B - C - D - A$. In how many ways can the four vertices be colored using $4$ available colors so that no two adjacent vertices share the same color?',
    answer: '$84$',
    acceptedAnswers: ['84'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'Split by whether $A$ and $C$ share a color: if $A = C$ ($4$ choices), $B$ and $D$ each have $3$ choices ($4 \\times 3 \\times 3 = 36$). If $A \\ne C$ ($4 \\times 3 = 12$ choices), $B$ and $D$ each have $2$ choices ($12 \\times 2 \\times 2 = 48$). Total: $36 + 48 = 84$.',
    diagramId: 'paperD_cycle_c4',
  },
  {
    id: 'D-CO-16',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'Five distinct letters are placed into their $5$ corresponding addressed envelopes so that no letter ends up in its own matching envelope. How many such arrangements exist?',
    answer: '$44$',
    acceptedAnswers: ['44'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'By Inclusion–Exclusion, the number of derangements of $5$ items is $D_5 = 5!\\left(1 - \\dfrac{1}{1!} + \\dfrac{1}{2!} - \\dfrac{1}{3!} + \\dfrac{1}{4!} - \\dfrac{1}{5!}\\right) = 60 - 20 + 5 - 1 = 44$.',
  },
  {
    id: 'D-CO-17',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'How many triangles can be formed using $3$ vertices of a convex $9$ gon such that no side of the triangle is a side of the $9$ gon?',
    answer: '$30$',
    acceptedAnswers: ['30'],
    unit: 'triangles',
    answerHint: 'Enter a whole number',
    solution:
      'There are $\\binom{9}{3} = 84$ total triangles. Subtract $9$ triangles sharing $2$ sides with the $9$ gon and $9 \\times (9 - 4) = 45$ triangles sharing exactly $1$ side, leaving $84 - 9 - 45 = 30$.',
  },
  {
    id: 'D-CO-18',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'In how many ways can $6$ distinct toys be partitioned into $3$ nonempty indistinguishable boxes?',
    answer: '$90$',
    acceptedAnswers: ['90'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'By Inclusion–Exclusion, onto maps from $6$ toys to $3$ labeled boxes number $3^6 - 3 \\cdot 2^6 + 3 \\cdot 1^6 = 729 - 192 + 3 = 540$. Dividing by $3! = 6$ for indistinguishable boxes gives $S(6, 3) = 90$.',
  },
  {
    id: 'D-CO-19',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'Four beads are arranged in a circle to form a rotating ring, where rotations are considered identical (reflections are distinct). If each bead can be painted any of $3$ colors, how many distinct rings can be made?',
    answer: '$24$',
    acceptedAnswers: ['24'],
    unit: 'rings',
    answerHint: 'Enter a whole number',
    solution:
      'By Burnside’s Lemma over the $4$ rotations: the identity fixes $3^4 = 81$ colorings, the $180^\\circ$ rotation fixes $3^2 = 9$, and the two $90^\\circ$ rotations fix $3^1 = 3$ each. Averaging gives $\\dfrac{81 + 9 + 3 + 3}{4} = 24$.',
  },
  {
    id: 'D-CO-20',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'Eight straight lines are drawn in a plane so that no two are parallel and no three meet at the same point. Into how many regions do these $8$ lines divide the plane?',
    answer: '$37$',
    acceptedAnswers: ['37'],
    unit: 'regions',
    answerHint: 'Enter a whole number',
    solution:
      'Adding the $k$th line crosses all $k - 1$ previous lines and creates $k$ new regions, so the total is $1 + (1 + 2 + \\cdots + 8) = 1 + \\dfrac{8 \\times 9}{2} = 37$.',
  },
];

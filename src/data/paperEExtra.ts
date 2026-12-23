import type { Question } from '../types.js';

export const PAPER_E_EXTRA_QUESTIONS: Question[] = [
  // ==================== ALGEBRA, SURDS & EXPRESSIONS (8) ====================
  {
    id: 'E-AS-9',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'Positive real numbers $a, b,$ and $c$ satisfy $a + 2b + 4c = 7$. Find the minimum possible value of $\\dfrac{1}{a} + \\dfrac{2}{b} + \\dfrac{4}{c}$.',
    answer: '$7$',
    acceptedAnswers: ['7'],
    answerHint: 'Whole number',
    solution:
      'By Cauchy–Schwarz (or Titu’s Lemma), $(a + 2b + 4c)\\left(\\dfrac{1}{a} + \\dfrac{2}{b} + \\dfrac{4}{c}\\right) \\ge (1 + 2 + 4)^2 = 49$. Dividing by $a + 2b + 4c = 7$ gives $\\dfrac{1}{a} + \\dfrac{2}{b} + \\dfrac{4}{c} \\ge \\dfrac{49}{7} = 7$, with equality at $a = b = c = 1$.',
  },
  {
    id: 'E-AS-10',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'Find the greatest integer less than or equal to $(\\sqrt{5} + 2)^4$.',
    answer: '$321$',
    acceptedAnswers: ['321'],
    answerHint: 'Whole number',
    solution:
      'Let $\\alpha = \\sqrt{5} + 2$ and $\\beta = \\sqrt{5} - 2$. Then $\\alpha + \\beta = 2\\sqrt{5}$ and $\\alpha\\beta = 1$, so $\\alpha^2 + \\beta^2 = 20 - 2 = 18$ and $\\alpha^4 + \\beta^4 = 18^2 - 2 = 322$. Since $0 < \\beta < 1$, we have $0 < \\beta^4 < 1$, hence $321 < \\alpha^4 < 322$ and $\\lfloor \\alpha^4 \\rfloor = 321$.',
  },
  {
    id: 'E-AS-11',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'Evaluate the telescoping sum $\\displaystyle \\sum_{k=1}^{15} \\dfrac{2k + 1}{k^2(k + 1)^2}$ as a simplified fraction.',
    answer: '$\\dfrac{255}{256}$',
    acceptedAnswers: ['255/256'],
    answerHint: 'Simplified fraction, e.g. 3/4',
    solution:
      'Notice that $\\dfrac{2k + 1}{k^2(k + 1)^2} = \\dfrac{(k + 1)^2 - k^2}{k^2(k + 1)^2} = \\dfrac{1}{k^2} - \\dfrac{1}{(k + 1)^2}$. Summing from $k = 1$ to $15$ telescopes to $\\dfrac{1}{1^2} - \\dfrac{1}{16^2} = 1 - \\dfrac{1}{256} = \\dfrac{255}{256}$.',
  },
  {
    id: 'E-AS-12',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'Find the real value of $x$ satisfying $\\sqrt{x + \\sqrt{x + 11}} + \\sqrt{x - \\sqrt{x + 11}} = 4$.',
    answer: '$5$',
    acceptedAnswers: ['5'],
    answerHint: 'Whole number',
    solution:
      'Squaring both sides gives $2x + 2\\sqrt{x^2 - x - 11} = 16$, so $\\sqrt{x^2 - x - 11} = 8 - x$ with $x \\le 8$. Squaring again gives $x^2 - x - 11 = 64 - 16x + x^2$, which yields $15x = 75$ and $x = 5$. Checking $x = 5$: $\\sqrt{5 + 4} + \\sqrt{5 - 4} = 3 + 1 = 4$.',
  },
  {
    id: 'E-AS-13',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'Let $a, b,$ and $c$ be the roots of the cubic equation $x^3 - 5x^2 + 3x + 2 = 0$. Find the value of $a^3 + b^3 + c^3$.',
    answer: '$74$',
    acceptedAnswers: ['74'],
    answerHint: 'Whole number',
    solution:
      'By Vieta’s formulas, $a + b + c = 5$, $ab + bc + ca = 3$, and $abc = -2$. Then $a^2 + b^2 + c^2 = 5^2 - 2(3) = 19$. Using $a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$ gives $a^3 + b^3 + c^3 = 5(19 - 3) + 3(-2) = 80 - 6 = 74$.',
  },
  {
    id: 'E-AS-14',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'For positive real numbers $x$, find the minimum possible value of $\\dfrac{x^3 + 3x + 54}{x}$.',
    answer: '$30$',
    acceptedAnswers: ['30'],
    answerHint: 'Whole number',
    solution:
      'Rewrite the expression as $x^2 + 3 + \\dfrac{54}{x} = x^2 + \\dfrac{27}{x} + \\dfrac{27}{x} + 3$. By AM–GM on the first three terms, $x^2 + \\dfrac{27}{x} + \\dfrac{27}{x} \\ge 3\\sqrt[3]{x^2 \\cdot \\dfrac{27}{x} \\cdot \\dfrac{27}{x}} = 3 \\cdot 9 = 27$. Adding $3$ gives a minimum of $30$, achieved at $x = 3$.',
  },
  {
    id: 'E-AS-15',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'Find the sum of all real solutions to the quartic equation $x^4 - 4x^3 + 5x^2 - 4x + 1 = 0$.',
    answer: '$3$',
    acceptedAnswers: ['3'],
    answerHint: 'Whole number',
    solution:
      'Since $x = 0$ is not a root, divide by $x^2$ and set $t = x + \\dfrac{1}{x}$: $(t^2 - 2) - 4t + 5 = 0 \\implies (t - 1)(t - 3) = 0$. For $t = 1$, $x^2 - x + 1 = 0$ has discriminant $-3 < 0$ (no real roots). For $t = 3$, $x^2 - 3x + 1 = 0$ has discriminant $5 > 0$ (two real roots whose sum is $3$).',
  },
  {
    id: 'E-AS-16',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'Find the sum of the squares of all real numbers $x$ satisfying $x^2 - 4\\lfloor x \\rfloor + 3 = 0$.',
    answer: '$15$',
    acceptedAnswers: ['15'],
    answerHint: 'Whole number',
    solution:
      'Let $n = \\lfloor x \\rfloor$, so $n \\le x < n + 1$ and $x^2 = 4n - 3$. This requires $n^2 \\le 4n - 3 < (n + 1)^2$. From $n^2 - 4n + 3 \\le 0$ we get $n \\in \\{1, 2, 3\\}$, and all three satisfy $4n - 3 < (n + 1)^2$. Thus $x^2 \\in \\{1, 5, 9\\}$ (giving $x = 1, \\sqrt{5}, 3$), and the sum of squares is $1 + 5 + 9 = 15$.',
  },

  // ==================== LOGARITHMS & EXPONENTS (8) ====================
  {
    id: 'E-LE-9',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'Evaluate $(\\log_4 27 + \\log_8 9)(\\log_3 16 + \\log_9 16)$.',
    answer: '$13$',
    acceptedAnswers: ['13'],
    answerHint: 'Whole number',
    solution:
      'Convert all terms to base $2$ and base $3$: $\\log_4 27 + \\log_8 9 = \\left(\\dfrac{3}{2} + \\dfrac{2}{3}\\right)\\log_2 3 = \\dfrac{13}{6}\\log_2 3$, and $\\log_3 16 + \\log_9 16 = (4 + 2)\\log_3 2 = 6\\log_3 2$. Multiplying gives $\\dfrac{13}{6} \\cdot 6 \\cdot (\\log_2 3 \\cdot \\log_3 2) = 13$.',
  },
  {
    id: 'E-LE-10',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'Compute $\\displaystyle \\sum_{k=1}^{100} \\lfloor \\log_3 k \\rfloor$.',
    answer: '$284$',
    acceptedAnswers: ['284'],
    answerHint: 'Whole number',
    solution:
      'Group $k$ by powers of $3$: $\\lfloor \\log_3 k \\rfloor$ equals $0$ for $k \\in [1, 2]$ ($2$ terms), $1$ for $[3, 8]$ ($6$ terms), $2$ for $[9, 26]$ ($18$ terms), $3$ for $[27, 80]$ ($54$ terms), and $4$ for $[81, 100]$ ($20$ terms). The sum is $0(2) + 1(6) + 2(18) + 3(54) + 4(20) = 6 + 36 + 162 + 80 = 284$.',
  },
  {
    id: 'E-LE-11',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'Let $d_1, d_2, \\dots, d_k$ be all positive divisors of $3600$. Find the exact value of $\\displaystyle \\sum_{i=1}^{k} \\log_{60} d_i$.',
    answer: '$45$',
    acceptedAnswers: ['45'],
    answerHint: 'Whole number',
    solution:
      'Since $3600 = 2^4 \\cdot 3^2 \\cdot 5^2$, it has $k = (4 + 1)(2 + 1)(2 + 1) = 45$ positive divisors. The product of all divisors of $3600$ is $3600^{45/2} = (60^2)^{45/2} = 60^{45}$. Therefore $\\sum_{i=1}^{45} \\log_{60} d_i = \\log_{60}(60^{45}) = 45$.',
  },
  {
    id: 'E-LE-12',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'A real number $x$ satisfies $9^x + 9^{-x} - 5(3^x + 3^{-x}) + 6 = 0$. Find the value of $27^x + 27^{-x}$.',
    answer: '$52$',
    acceptedAnswers: ['52'],
    answerHint: 'Whole number',
    solution:
      'Let $t = 3^x + 3^{-x}$. By AM–GM, $t \\ge 2$. Since $9^x + 9^{-x} = t^2 - 2$, the equation becomes $(t^2 - 2) - 5t + 6 = 0 \\implies (t - 1)(t - 4) = 0$. Because $t \\ge 2$, we must have $t = 4$. Therefore $27^x + 27^{-x} = t^3 - 3t = 64 - 12 = 52$.',
  },
  {
    id: 'E-LE-13',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'Find the sum of all positive real solutions $x$ to the equation $x^{\\log_2 x - 5} = \\dfrac{1}{16}$.',
    answer: '$18$',
    acceptedAnswers: ['18'],
    answerHint: 'Whole number',
    solution:
      'Take $\\log_2$ of both sides and set $u = \\log_2 x$: $(u - 5)u = -4 \\implies u^2 - 5u + 4 = 0 \\implies (u - 1)(u - 4) = 0$. Thus $u = 1$ or $u = 4$, giving $x = 2$ or $x = 16$. Their sum is $2 + 16 = 18$.',
  },
  {
    id: 'E-LE-14',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'Positive real numbers $x$ and $y$ (both different from $1$) satisfy $\\log_3 x + \\log_3 y = 5$ and $\\log_x 3 + \\log_y 3 = \\dfrac{5}{6}$. Find the value of $x + y$.',
    answer: '$36$',
    acceptedAnswers: ['36'],
    answerHint: 'Whole number',
    solution:
      'Let $u = \\log_3 x$ and $v = \\log_3 y$. Then $u + v = 5$ and $\\dfrac{1}{u} + \\dfrac{1}{v} = \\dfrac{u + v}{uv} = \\dfrac{5}{6}$, so $uv = 6$. Solving $t^2 - 5t + 6 = 0$ gives $\\{u, v\\} = \\{2, 3\\}$, hence $\\{x, y\\} = \\{3^2, 3^3\\} = \\{9, 27\\}$ and $x + y = 36$.',
  },
  {
    id: 'E-LE-15',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'Find the sum of all real solutions $x$ to $(2 + \\sqrt{3})^{x^2 - 3x} + (2 - \\sqrt{3})^{x^2 - 3x} = 14$.',
    answer: '$6$',
    acceptedAnswers: ['6'],
    answerHint: 'Whole number',
    solution:
      'Since $(2 + \\sqrt{3})(2 - \\sqrt{3}) = 1$, set $t = (2 + \\sqrt{3})^{x^2 - 3x} > 0$. Then $t + \\dfrac{1}{t} = 14 \\implies t = 7 \\pm 4\\sqrt{3} = (2 + \\sqrt{3})^{\\pm 2}$, so $x^2 - 3x = 2$ or $x^2 - 3x = -2$. Both quadratics have positive discriminants ($17$ and $1$) and disjoint root sets, each contributing $3$ to the sum, for a total of $3 + 3 = 6$.',
  },
  {
    id: 'E-LE-16',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'Find the integer $n \\ge 2$ such that $\\displaystyle \\sum_{k=2}^{n} \\log_2\\!\\left(1 - \\dfrac{1}{k^2}\\right) = \\log_2\\!\\left(\\dfrac{11}{20}\\right)$.',
    answer: '$10$',
    acceptedAnswers: ['10'],
    answerHint: 'Whole number',
    solution:
      'Combine the logarithms into a single product: $\\displaystyle \\prod_{k=2}^{n} \\dfrac{(k - 1)(k + 1)}{k^2} = \\dfrac{1}{2} \\cdot \\dfrac{n + 1}{n} = \\dfrac{n + 1}{2n}$. Setting $\\dfrac{n + 1}{2n} = \\dfrac{11}{20}$ gives $20n + 20 = 22n$, so $n = 10$.',
  },

  // ==================== NUMBER THEORY & ARITHMETIC (8) ====================
  {
    id: 'E-NT-9',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Find the largest prime factor of $2^{18} + 1$.',
    answer: '$109$',
    acceptedAnswers: ['109'],
    answerHint: 'Whole number',
    solution:
      'Write $2^{18} + 1 = 4 \\cdot (2^4)^4 + 1 = 4 \\cdot 16^4 + 1$. By the Sophie Germain identity $4a^4 + 1 = (2a^2 - 2a + 1)(2a^2 + 2a + 1)$ with $a = 16$, we get $(512 - 32 + 1)(512 + 32 + 1) = 481 \\cdot 545 = (13 \\cdot 37)(5 \\cdot 109)$. The largest prime factor is $109$.',
  },
  {
    id: 'E-NT-10',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Find the largest positive integer $k$ such that $18^k$ divides $60!$.',
    answer: '$14$',
    acceptedAnswers: ['14'],
    answerHint: 'Whole number',
    solution:
      'Since $18 = 2 \\cdot 3^2$, we need $k = \\min\\!\\left(v_2(60!), \\left\\lfloor \\dfrac{v_3(60!)}{2} \\right\\rfloor\\right)$. By Legendre’s formula, $v_3(60!) = \\lfloor 60/3 \\rfloor + \\lfloor 60/9 \\rfloor + \\lfloor 60/27 \\rfloor = 20 + 6 + 2 = 28$, so $\\lfloor 28/2 \\rfloor = 14$. Since $v_2(60!) = 56 \\ge 14$, the largest $k$ is $14$.',
  },
  {
    id: 'E-NT-11',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Compute $\\displaystyle \\sum_{k=1}^{85} \\lfloor \\sqrt{k} \\rfloor$.',
    answer: '$489$',
    acceptedAnswers: ['489'],
    answerHint: 'Whole number',
    solution:
      'For each integer $m \\in \\{1, 2, \\dots, 8\\}$, there are $(m + 1)^2 - m^2 = 2m + 1$ integers with $\\lfloor \\sqrt{k} \\rfloor = m$. For $m = 9$, there are $85 - 81 + 1 = 5$ integers. Summing gives $1(3) + 2(5) + 3(7) + 4(9) + 5(11) + 6(13) + 7(15) + 8(17) + 9(5) = 3 + 10 + 21 + 36 + 55 + 78 + 105 + 136 + 45 = 489$.',
  },
  {
    id: 'E-NT-12',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Find the number of ordered pairs of positive integers $(x, y)$ satisfying $3xy - 2x - 5y = 14$.',
    answer: '$4$',
    acceptedAnswers: ['4'],
    answerHint: 'Whole number',
    solution:
      'Multiply by $3$ and factor: $9xy - 6x - 15y = 42 \\implies (3x - 5)(3y - 2) = 52$. Since $x, y \\ge 1$, both factors must be positive and congruent to $1 \\pmod{3}$. Checking divisors of $52$, the valid factorizations $(3x - 5, 3y - 2)$ are $(1, 52), (4, 13), (13, 4),$ and $(52, 1)$, giving $4$ pairs: $(2, 18), (3, 5), (6, 2), (19, 1)$.',
  },
  {
    id: 'E-NT-13',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Find the remainder when $3^{2027} + 7^{2027}$ is divided by $100$.',
    answer: '$30$',
    acceptedAnswers: ['30'],
    answerHint: 'Whole number',
    solution:
      'Note that $3^{20} = (81)^5 \\equiv 1 \\pmod{100}$, so $3^{2027} \\equiv 3^7 = 2187 \\equiv 87 \\pmod{100}$. Also $7^4 = 2401 \\equiv 1 \\pmod{100}$, so $7^{2027} \\equiv 7^3 = 343 \\equiv 43 \\pmod{100}$. Adding gives $87 + 43 = 130 \\equiv 30 \\pmod{100}$.',
  },
  {
    id: 'E-NT-14',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Find the number of positive integers $n$ such that $\\dfrac{3n^2 + 5n + 38}{3n - 1}$ is an integer.',
    answer: '$4$',
    acceptedAnswers: ['4'],
    answerHint: 'Whole number',
    solution:
      'Since $\\gcd(3, 3n - 1) = 1$, $(3n - 1)$ divides $3n^2 + 5n + 38$ if and only if it divides $3(3n^2 + 5n + 38) = (3n - 1)(3n + 6) + 120$. Thus $3n - 1$ must be a positive divisor of $120$ satisfying $3n - 1 \\equiv 2 \\pmod{3}$. The valid divisors are $2, 5, 8,$ and $20$, giving $n \\in \\{1, 2, 3, 7\\}$, for $4$ solutions.',
  },
  {
    id: 'E-NT-15',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Find the smallest positive integer $n$ that leaves remainders $3, 5,$ and $7$ when divided by $4, 7,$ and $9$, respectively.',
    answer: '$187$',
    acceptedAnswers: ['187'],
    answerHint: 'Whole number',
    solution:
      'From $n \\equiv 7 \\pmod{9}$, testing $7, 16, 25, 34, 43, 52, 61$ finds $61 \\equiv 5 \\pmod{7}$, so $n \\equiv 61 \\pmod{63}$. Checking $61 \\equiv 1$, $61 + 63 = 124 \\equiv 0$, and $61 + 126 = 187 \\equiv 3 \\pmod{4}$ yields the smallest positive solution $n = 187$.',
  },
  {
    id: 'E-NT-16',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'How many three digit positive integers are equal to $19$ times the sum of their digits?',
    answer: '$11$',
    acceptedAnswers: ['11'],
    answerHint: 'Whole number',
    solution:
      'Write the integer as $100a + 10b + c = 19(a + b + c)$ with $1 \\le a \\le 9$ and $0 \\le b, c \\le 9$. Simplifying gives $81a = 9b + 18c$, so $9a = b + 2c$. Since $b + 2c \\le 27$, we have $a \\in \\{1, 2, 3\\}$. For $a = 1$, $b + 2c = 9$ has $5$ solutions ($c = 0..4$); for $a = 2$, $b + 2c = 18$ has $5$ solutions ($c = 5..9$); for $a = 3$, $b + 2c = 27$ has $1$ solution ($b = c = 9$). Total $= 5 + 5 + 1 = 11$.',
  },

  // ==================== GEOMETRY & TRIGONOMETRY (8) ====================
  {
    id: 'E-GT-9',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Segment $AB$ is a diameter of a circle with center $O$. Point $C$ lies on the circle such that $\\angle CAB = 28^\\circ$, and the tangent to the circle at $C$ meets the extension of $AB$ beyond $B$ at point $P$. Find $\\angle CPB$ in degrees.',
    answer: '$34^\\circ$',
    acceptedAnswers: ['34', '34°'],
    unit: '°',
    answerHint: 'Whole number',
    solution:
      'Since $OA = OC$, $\\triangle OAC$ is isosceles with $\\angle OCA = \\angle CAB = 28^\\circ$, so the exterior central angle is $\\angle COB = 56^\\circ$. Because $PC$ is tangent at $C$, $\\angle OCP = 90^\\circ$. In right $\\triangle OCP$, $\\angle CPB = 90^\\circ - 56^\\circ = 34^\\circ$.',
    diagramId: 'paperE_diam_tangent_28',
  },
  {
    id: 'E-GT-10',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'A circle of radius $6\\text{ cm}$ is inscribed in an isosceles trapezium whose perimeter is $52\\text{ cm}$. Find the area of the trapezium in $\\text{cm}^2$.',
    answer: '$156\\text{ cm}^2$',
    acceptedAnswers: ['156'],
    unit: 'cm²',
    answerHint: 'Whole number',
    solution:
      'By Pitot’s theorem for a tangential quadrilateral, the sum of the two parallel bases equals the sum of the two legs, so the sum of the parallel bases is $\\dfrac{52}{2} = 26\\text{ cm}$. The height equals the diameter $2(6) = 12\\text{ cm}$, so the area is $\\dfrac{1}{2}(26)(12) = 156\\text{ cm}^2$.',
    diagramId: 'paperE_trap_incircle_6',
  },
  {
    id: 'E-GT-11',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'A square sheet of paper $ABCD$ has side length $16\\text{ cm}$. It is folded along a straight crease so that vertex $A$ lands on the midpoint $M$ of side $BC$, and the crease intersects side $AB$ at point $E$. Find the area of $\\triangle EBM$ in $\\text{cm}^2$.',
    answer: '$24\\text{ cm}^2$',
    acceptedAnswers: ['24'],
    unit: 'cm²',
    answerHint: 'Whole number',
    solution:
      'Let $AE = x$. By folding symmetry, $EM = AE = x$, while $EB = 16 - x$ and $BM = 8$. Applying the Pythagorean theorem to right $\\triangle EBM$ gives $(16 - x)^2 + 8^2 = x^2 \\implies 320 - 32x = 0 \\implies x = 10$. Thus $EB = 6\\text{ cm}$ and the area of $\\triangle EBM$ is $\\dfrac{1}{2}(6)(8) = 24\\text{ cm}^2$.',
    diagramId: 'paperE_square_fold_16',
  },
  {
    id: 'E-GT-12',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'An acute angle $\\theta$ satisfies $\\sin\\theta + \\cos\\theta = \\dfrac{6}{5}$. Find the value of $125(\\sin^3\\theta + \\cos^3\\theta)$.',
    answer: '$117$',
    acceptedAnswers: ['117'],
    answerHint: 'Whole number',
    solution:
      'Squaring $\\sin\\theta + \\cos\\theta = \\dfrac{6}{5}$ gives $1 + 2\\sin\\theta\\cos\\theta = \\dfrac{36}{25}$, so $\\sin\\theta\\cos\\theta = \\dfrac{11}{50}$. Then $\\sin^3\\theta + \\cos^3\\theta = (\\sin\\theta + \\cos\\theta)(1 - \\sin\\theta\\cos\\theta) = \\dfrac{6}{5}\\left(1 - \\dfrac{11}{50}\\right) = \\dfrac{117}{125}$, so $125(\\sin^3\\theta + \\cos^3\\theta) = 117$.',
  },
  {
    id: 'E-GT-13',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Two circles of radii $10\\text{ cm}$ and $17\\text{ cm}$ intersect at points $A$ and $B$. If the distance between their centers is $21\\text{ cm}$, find the length of the common chord $AB$ in $\\text{cm}$.',
    answer: '$16\\text{ cm}$',
    acceptedAnswers: ['16'],
    unit: 'cm',
    answerHint: 'Whole number',
    solution:
      'The triangle formed by $A$ and the two centers has side lengths $10, 17,$ and $21\\text{ cm}$, with semiperimeter $s = 24\\text{ cm}$. By Heron’s formula, its area is $\\sqrt{24 \\cdot 14 \\cdot 7 \\cdot 3} = 84\\text{ cm}^2$. The altitude to side $21$ is $\\dfrac{2 \\cdot 84}{21} = 8\\text{ cm}$, so $AB = 2(8) = 16\\text{ cm}$.',
    diagramId: 'paperE_circles_10_17_21',
  },
  {
    id: 'E-GT-14',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In $\\triangle ABC$, points $D$ and $E$ lie on sides $AB$ and $AC$, respectively, such that $DE \\parallel BC$ and $AD : DB = 2 : 3$. If the area of trapezium $DBCE$ is $63\\text{ cm}^2$, find the area of $\\triangle ADE$ in $\\text{cm}^2$.',
    answer: '$12\\text{ cm}^2$',
    acceptedAnswers: ['12'],
    unit: 'cm²',
    answerHint: 'Whole number',
    solution:
      'Since $DE \\parallel BC$, $\\triangle ADE \\sim \\triangle ABC$ with similarity ratio $\\dfrac{AD}{AB} = \\dfrac{2}{5}$. Hence the area ratio is $4 : 25$, so $[DBCE] : [\\triangle ADE] = (25 - 4) : 4 = 21 : 4$. Since $[DBCE] = 63\\text{ cm}^2$, $[\\triangle ADE] = \\dfrac{4}{21} \\cdot 63 = 12\\text{ cm}^2$.',
    diagramId: 'paperE_tri_de_2_3',
  },
  {
    id: 'E-GT-15',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'From a point $P$ outside a circle, a tangent touches the circle at $T$ with $PT = 12\\text{ cm}$, and a secant through $P$ intersects the circle at $A$ and $B$ (with $A$ between $P$ and $B$). If $AB = 10\\text{ cm}$, find the length of $PB$ in $\\text{cm}$.',
    answer: '$18\\text{ cm}$',
    acceptedAnswers: ['18'],
    unit: 'cm',
    answerHint: 'Whole number',
    solution:
      'Let $PA = x$, so $PB = x + 10$. By the Tangent Secant Theorem (Power of a Point), $PA \\cdot PB = PT^2$, so $x(x + 10) = 144 \\implies x^2 + 10x - 144 = 0 \\implies (x + 18)(x - 8) = 0$. Since $x > 0$, $x = 8$ and $PB = 8 + 10 = 18\\text{ cm}$.',
    diagramId: 'paperE_tangent_secant_12_10',
  },
  {
    id: 'E-GT-16',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In convex quadrilateral $ABCD$, $AB = 3\\text{ cm}$, $BC = 5\\text{ cm}$, $CD = 24\\text{ cm}$, $\\angle ABC = 120^\\circ$, and $\\angle ACD = 90^\\circ$. Find the length of $AD$ in $\\text{cm}$.',
    answer: '$25\\text{ cm}$',
    acceptedAnswers: ['25'],
    unit: 'cm',
    answerHint: 'Whole number',
    solution:
      'By the Law of Cosines in $\\triangle ABC$, $AC^2 = 3^2 + 5^2 - 2(3)(5)\\cos 120^\\circ = 9 + 25 + 15 = 49$, so $AC = 7\\text{ cm}$. In right $\\triangle ACD$, $AD = \\sqrt{AC^2 + CD^2} = \\sqrt{7^2 + 24^2} = 25\\text{ cm}$.',
    diagramId: 'paperE_quad_120_90',
  },

  // ==================== COMBINATORICS & LOGIC (8) ====================
  {
    id: 'E-CL-9',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'In how many ways can $6$ distinct prizes be distributed among $3$ students so that every student receives at least one prize?',
    answer: '$540$',
    acceptedAnswers: ['540'],
    answerHint: 'Whole number',
    solution:
      'By Inclusion–Exclusion, start with all $3^6 = 729$ distributions, subtract those missing at least one student $\\binom{3}{1}2^6 = 192$, and add back those missing two students $\\binom{3}{2}1^6 = 3$. This gives $729 - 192 + 3 = 540$ ways.',
  },
  {
    id: 'E-CL-10',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'How many distinct arrangements of the letters of the word PARALLEL have no two L’s adjacent?',
    answer: '$1200$',
    acceptedAnswers: ['1200'],
    answerHint: 'Whole number',
    solution:
      'First arrange the $5$ other letters (P, A, R, A, E) in $\\dfrac{5!}{2!} = 60$ distinct ways. This creates $6$ gaps (before, between, and after these letters). Choose $3$ of the $6$ gaps for the three identical L’s in $\\binom{6}{3} = 20$ ways. Total arrangements $= 60 \\times 20 = 1200$.',
  },
  {
    id: 'E-CL-11',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'A bag contains $5$ red marbles and $4$ blue marbles. Three marbles are drawn at random without replacement. What is the probability that at least $2$ of the drawn marbles are red?',
    answer: '$\\dfrac{25}{42}$',
    acceptedAnswers: ['25/42'],
    answerHint: 'Simplified fraction, e.g. 3/4',
    solution:
      'There are $\\binom{9}{3} = 84$ equally likely subsets of $3$ marbles. Exactly $2$ red marbles occur in $\\binom{5}{2}\\binom{4}{1} = 40$ ways, and $3$ red marbles occur in $\\binom{5}{3} = 10$ ways. The probability is $\\dfrac{40 + 10}{84} = \\dfrac{50}{84} = \\dfrac{25}{42}$.',
  },
  {
    id: 'E-CL-12',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'In a school of $150$ students, $125$ study Physics, $130$ study Chemistry, $120$ study Biology, and $135$ study Mathematics. What is the minimum possible number of students who study all four subjects?',
    answer: '$60$',
    acceptedAnswers: ['60'],
    answerHint: 'Whole number',
    solution:
      'The numbers of students not studying each subject are $25, 20, 30,$ and $15$, respectively. Even if these four groups are completely disjoint, at most $25 + 20 + 30 + 15 = 90$ students miss at least one subject. Thus at least $150 - 90 = 60$ students study all four subjects.',
  },
  {
    id: 'E-CL-13',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'A box contains $9$ red cards, $11$ blue cards, $7$ green cards, and $3$ yellow cards. What is the minimum number of cards that must be drawn at random without looking to guarantee at least $5$ cards of the same color?',
    answer: '$16$',
    acceptedAnswers: ['16'],
    answerHint: 'Whole number',
    solution:
      'In the worst case before getting $5$ of any color, you draw all $3$ yellow cards and $4$ cards each of red, blue, and green, totaling $3 + 4 + 4 + 4 = 15$ cards. The 16th card must be red, blue, or green, guaranteeing $5$ cards of one color.',
  },
  {
    id: 'E-CL-14',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'What is the maximum number of elements in a subset $S \\subseteq \\{1, 2, 3, \\dots, 39\\}$ such that no two elements of $S$ differ by $6$?',
    answer: '$21$',
    acceptedAnswers: ['21'],
    answerHint: 'Whole number',
    solution:
      'Partition $\\{1, \\dots, 39\\}$ into $6$ arithmetic progressions modulo $6$. Three classes (remainders $1, 2, 3$) have $7$ elements each, so each contributes at most $\\lceil 7/2 \\rceil = 4$ elements. The other three classes (remainders $4, 5, 0$) have $6$ elements each, contributing at most $\\lceil 6/2 \\rceil = 3$ each. Total $= 3(4) + 3(3) = 21$.',
  },
  {
    id: 'E-CL-15',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'Three standard six sided dice are rolled. How many of the $216$ equally likely outcomes have a product of the three numbers that is divisible by $4$?',
    answer: '$135$',
    acceptedAnswers: ['135'],
    answerHint: 'Whole number',
    solution:
      'Count the complement (product not divisible by $4$): either all three rolls are odd ($3^3 = 27$ outcomes), or two are odd and one is in $\\{2, 6\\}$ ($\\binom{3}{1} \\cdot 2 \\cdot 3^2 = 54$ outcomes). That gives $27 + 54 = 81$ outcomes not divisible by $4$, leaving $216 - 81 = 135$ valid outcomes.',
  },
  {
    id: 'E-CL-16',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'Find the number of nonnegative integer solutions to $x_1 + x_2 + x_3 = 14$ satisfying $x_1 \\le 6$, $x_2 \\le 6$, and $x_3 \\le 6$.',
    answer: '$15$',
    acceptedAnswers: ['15'],
    answerHint: 'Whole number',
    solution:
      'Substitute $y_i = 6 - x_i \\ge 0$ for each $i = 1, 2, 3$. Then $y_1 + y_2 + y_3 = 18 - 14 = 4$, and the bound $y_i \\le 6$ is automatically satisfied. By Stars and Bars, the number of solutions is $\\binom{4 + 2}{2} = \\binom{6}{2} = 15$.',
  },
];

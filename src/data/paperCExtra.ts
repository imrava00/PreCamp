import type { Question } from '../types.js';

/**
 * Paper C Expansion (Grades 5–6): 40 Additional Open-Ended Questions (C-NT-9..C-CO-16).
 * Matches Paper C's exact 5-topic and difficulty distribution.
 */
export const PAPER_C_EXTRA_QUESTIONS: Question[] = [
  // Number Theory & Arithmetic (8: 3 Intermediate, 5 Challenge)
  {
    id: 'C-NT-9',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'How many positive integer divisors of $1440$ are multiples of $12$?',
    answer: '$16$',
    acceptedAnswers: ['16'],
    unit: 'divisors',
    answerHint: 'Enter a whole number',
    solution:
      'A divisor $d$ of $1440$ is a multiple of $12$ if and only if $d = 12k$ where $k$ divides $1440 \\div 12 = 120$. Since $120 = 2^3 \\times 3 \\times 5$, the number of choices for $k$ is $(3 + 1)(1 + 1)(1 + 1) = 16$.',
  },
  {
    id: 'C-NT-10',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'Determine the two digit integer formed by the tens and units digits of $3^{2026}$.',
    answer: '$29$',
    acceptedAnswers: ['29'],
    answerHint: 'Enter a two digit whole number',
    solution:
      'Modulo $100$, powers of $3$ repeat every $20$ terms because $3^{20} \\equiv 1 \\pmod{100}$. Since $2026 = 101 \\times 20 + 6$, we have $3^{2026} \\equiv 3^6 = 729 \\equiv 29 \\pmod{100}$.',
  },
  {
    id: 'C-NT-11',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'What is the $2026$th digit after the decimal point in the repeating decimal expansion of $\\dfrac{5}{7}$?',
    answer: '$2$',
    acceptedAnswers: ['2'],
    answerHint: 'Enter a single digit',
    solution:
      'Long division gives $\\dfrac{5}{7} = 0.\\overline{714285}$, which repeats with period $6$. Since $2026 = 337 \\times 6 + 4$, the $2026$th digit is the $4$th digit of the block $714285$, which is $2$.',
  },
  {
    id: 'C-NT-12',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Let $N$ be the $100$ digit positive integer formed by repeating the four digit block $2025$ twenty five times: $$N = 20252025\\ldots 2025.$$ Find the remainder when $N$ is divided by $99$.',
    answer: '$36$',
    acceptedAnswers: ['36'],
    answerHint: 'Enter a whole number from 0 to 98',
    solution:
      'Because $100 \\equiv 1 \\pmod{99}$, sum the $50$ two digit blocks from right to left: twenty five blocks of $25$ and twenty five blocks of $20$. Their sum is $25 \\times (25 + 20) = 1125 = 11 \\times 99 + 36$, leaving remainder $36$.',
  },
  {
    id: 'C-NT-13',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'How many positive integers strictly less than $400$ have exactly $3$ positive integer divisors?',
    answer: '$8$',
    acceptedAnswers: ['8'],
    unit: 'integers',
    answerHint: 'Enter a whole number',
    solution:
      'A positive integer has exactly $3$ positive divisors if and only if it is the square of a prime $p^2$. We need $p^2 < 400 \\implies p < 20$, giving $p \\in \\{2, 3, 5, 7, 11, 13, 17, 19\\}$ ($8$ integers).',
  },
  {
    id: 'C-NT-14',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt: 'Find the remainder when $$3^{2026} + 5^{2026}$$ is divided by $7$.',
    answer: '$6$',
    acceptedAnswers: ['6'],
    answerHint: 'Enter a whole number from 0 to 6',
    solution:
      'Modulo $7$, both $3^6 \\equiv 1$ and $5^6 \\equiv 1$. Since $2026 = 337 \\times 6 + 4$, we compute $3^4 + 5^4 = 81 + 625 \\equiv 4 + 2 = 6 \\pmod{7}$.',
  },
  {
    id: 'C-NT-15',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Express $0.\\overline{36} + 0.2\\overline{3}$ as a reduced fraction $\\dfrac{p}{q}$ with $\\gcd(p,\\ q) = 1$, and find the value of $p + q$.',
    answer: '$527$',
    acceptedAnswers: ['527'],
    answerHint: 'Enter a whole number',
    solution:
      'Convert each decimal: $0.\\overline{36} = \\dfrac{36}{99} = \\dfrac{4}{11}$ and $0.2\\overline{3} = \\dfrac{23 - 2}{90} = \\dfrac{21}{90} = \\dfrac{7}{30}$. Adding gives $\\dfrac{120 + 77}{330} = \\dfrac{197}{330}$, which is reduced since $197$ is prime. Thus $p + q = 197 + 330 = 527$.',
  },
  {
    id: 'C-NT-16',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'How many ordered pairs of positive integers $(a,\\ b)$ with $a < b$ satisfy $$\\dfrac{1}{a} + \\dfrac{1}{b} = \\dfrac{1}{15}?$$',
    answer: '$4$',
    acceptedAnswers: ['4'],
    unit: 'pairs',
    answerHint: 'Enter a whole number',
    solution:
      'Rewrite as $(a - 15)(b - 15) = 15^2 = 225 = 3^2 \\times 5^2$. Since $225$ has $(2 + 1)(2 + 1) = 9$ positive divisors, excluding the equal case $a = b = 30$ leaves $(9 - 1) \\div 2 = 4$ pairs with $a < b$.',
  },

  // Word Problems & Applied Math (8: 5 Intermediate, 3 Challenge)
  {
    id: 'C-WP-9',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Intermediate',
    prompt:
      'Two positive quantities $A$ and $B$ are in the ratio $5 : 2$. After $A$ decreases by $18$ and $B$ increases by $18$, the new ratio becomes $4 : 3$. Find the original value of $A$.',
    answer: '$90$',
    acceptedAnswers: ['90'],
    answerHint: 'Enter a whole number',
    solution:
      'The sum $A + B$ stays unchanged, and both ratios sum to $7$ parts ($5 + 2 = 4 + 3 = 7$). Because $A$ drops from $5$ parts to $4$ parts, $1$ part equals $18$, so originally $A = 5 \\times 18 = 90$.',
  },
  {
    id: 'C-WP-10',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Intermediate',
    prompt:
      'A positive number is increased by $20\\%$, and the resulting value is then decreased by $25\\%$. By what percentage is the final value smaller than the original number?',
    answer: '$10\\%$',
    acceptedAnswers: ['10'],
    unit: '%',
    answerHint: 'Enter a whole number',
    solution:
      'Multiply the factors: $1.20 \\times 0.75 = 0.90$, which is $90\\%$ of the original number. Therefore it is $100\\% - 90\\% = 10\\%$ smaller.',
  },
  {
    id: 'C-WP-11',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Intermediate',
    prompt:
      'Towns $A$ and $B$ are $360\\text{ km}$ apart. Car $P$ leaves $A$ toward $B$ at $54\\text{ km/h}$ at the exact same moment Car $Q$ leaves $B$ toward $A$ at $66\\text{ km/h}$. How many minutes after they start do the two cars meet?',
    answer: '$180\\text{ minutes}$',
    acceptedAnswers: ['180'],
    unit: 'minutes',
    answerHint: 'Enter a whole number',
    solution:
      'Their combined closing speed is $54 + 66 = 120\\text{ km/h}$. They meet after $360 \\div 120 = 3\\text{ hours} = 180\\text{ minutes}$.',
  },
  {
    id: 'C-WP-12',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Intermediate',
    prompt:
      'A set of $15$ numbers has an arithmetic mean of $64$. When two numbers $x$ and $y$ satisfying $x - y = 14$ are removed, the arithmetic mean of the remaining $13$ numbers becomes $60$. Find the value of $x$.',
    answer: '$97$',
    acceptedAnswers: ['97'],
    answerHint: 'Enter a whole number',
    solution:
      'The original sum is $15 \\times 64 = 960$ and the remaining sum is $13 \\times 60 = 780$, so $x + y = 960 - 780 = 180$. Combining with $x - y = 14$ gives $2x = 194 \\implies x = 97$.',
  },
  {
    id: 'C-WP-13',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Intermediate',
    prompt:
      'A water tank loses $\\dfrac{1}{4}$ of its volume in the first hour, then loses $\\dfrac{1}{3}$ of the remaining water in the second hour, and finally loses $15\\text{ L}$ in the third hour, leaving $45\\text{ L}$. What was the initial volume of water in $\\text{L}$?',
    answer: '$120\\text{ L}$',
    acceptedAnswers: ['120'],
    unit: 'L',
    answerHint: 'Enter a whole number',
    solution:
      'Work backward: before losing $15\\text{ L}$, there were $45 + 15 = 60\\text{ L}$. That represents $\\dfrac{2}{3}$ of the amount after hour $1$, which was $60 \\div \\dfrac{2}{3} = 90\\text{ L}$. That represents $\\dfrac{3}{4}$ of the initial volume, so initially there were $90 \\div \\dfrac{3}{4} = 120\\text{ L}$.',
  },
  {
    id: 'C-WP-14',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Challenge',
    prompt:
      'A store marks an item $50\\%$ above its cost $C$ and then sells it at a $20\\%$ discount off the marked price. If the store makes a profit of $\\$36$, find the cost $C$ in dollars.',
    answer: '$\\$180$',
    acceptedAnswers: ['180'],
    unit: '$',
    answerHint: 'Enter a whole number',
    solution:
      'The sale price is $1.50 \\times 0.80 \\cdot C = 1.20C$, so the profit is $0.20C = 36$. Therefore $C = 36 \\div 0.20 = 180$.',
  },
  {
    id: 'C-WP-15',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Challenge',
    prompt:
      'Runner $A$ starts from point $O$ along a straight road at $12\\text{ km/h}$. Twenty minutes later, Runner $B$ starts from $O$ along the same road in the same direction at $16\\text{ km/h}$. How many minutes does Runner $B$ take to catch up with Runner $A$?',
    answer: '$60\\text{ minutes}$',
    acceptedAnswers: ['60'],
    unit: 'minutes',
    answerHint: 'Enter a whole number',
    solution:
      'In $20\\text{ minutes} = \\dfrac{1}{3}\\text{ hour}$, Runner $A$ gets a head start of $12 \\times \\dfrac{1}{3} = 4\\text{ km}$. Runner $B$ closes the gap at $16 - 12 = 4\\text{ km/h}$, taking $4 \\div 4 = 1\\text{ hour} = 60\\text{ minutes}$.',
  },
  {
    id: 'C-WP-16',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Challenge',
    prompt:
      'A reservoir starts with a fixed volume of water and receives inflow at a constant rate. Running $3$ identical pumps empties the reservoir in $12$ hours, while running $5$ identical pumps empties it in $6$ hours. How many hours would it take $7$ identical pumps to empty the reservoir?',
    answer: '$4\\text{ hours}$',
    acceptedAnswers: ['4'],
    unit: 'hours',
    answerHint: 'Enter a whole number',
    solution:
      'Let each pump remove $1$ unit per hour, let $V$ be the initial volume, and let $r$ be the hourly inflow. Then $V + 12r = 36$ and $V + 6r = 30$, giving $6r = 6 \\implies r = 1$ and $V = 24$. With $7$ pumps, the net emptying rate is $7 - 1 = 6$ units per hour, taking $24 \\div 6 = 4\\text{ hours}$.',
  },

  // Patterns, Algebra & Logic (8: 4 Intermediate, 4 Challenge)
  {
    id: 'C-PA-9',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Intermediate',
    prompt:
      'A sequence satisfies $a_1 = 1$, $a_2 = 3$, and for every integer $n \\ge 3$, $a_n$ is the ones digit of $a_{n-1} + a_{n-2}$. Find the value of $a_{2026}$.',
    answer: '$3$',
    acceptedAnswers: ['3'],
    answerHint: 'Enter a single digit',
    solution:
      'Generate terms: $1, 3, 4, 7, 1, 8, 9, 7, 6, 3, 9, 2, 1, 3, \\dots$. The sequence repeats every $12$ terms. Since $2026 = 168 \\times 12 + 10$, we have $a_{2026} = a_{10} = 3$.',
  },
  {
    id: 'C-PA-10',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Intermediate',
    prompt:
      'Determine the $15$th term of the sequence $$2,\\ 6,\\ 12,\\ 20,\\ 30,\\ \\dots$$',
    answer: '$240$',
    acceptedAnswers: ['240'],
    answerHint: 'Enter a whole number',
    solution:
      'The $n$th term is $n(n + 1)$ ($1 \\times 2, 2 \\times 3, 3 \\times 4, \\dots$). Thus the $15$th term is $15 \\times 16 = 240$.',
  },
  {
    id: 'C-PA-11',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Intermediate',
    prompt:
      'In a $3 \\times 3$ magic square, every row, column, and main diagonal has the same magic sum. If the center square contains $15$ and the top left corner contains $18$, what number is in the bottom right corner?',
    answer: '$12$',
    acceptedAnswers: ['12'],
    answerHint: 'Enter a whole number',
    solution:
      'In any $3 \\times 3$ magic square, the magic sum equals $3$ times the center entry: $3 \\times 15 = 45$. Along the main diagonal, $18 + 15 + x = 45 \\implies x = 12$.',
  },
  {
    id: 'C-PA-12',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Intermediate',
    prompt:
      'Exactly one of four boxes numbered $1, 2, 3, 4$ holds a gold coin. Their labels state: Box $1$: "The coin is not in Box $1$."; Box $2$: "The coin is in Box $3$."; Box $3$: "The coin is not in Box $3$."; Box $4$: "The coin is in Box $2$." If exactly one label is true, which box number holds the coin?',
    answer: '$1$',
    acceptedAnswers: ['1'],
    answerHint: 'Enter 1, 2, 3, or 4',
    solution:
      'Test each box: if the coin is in Box $1$, only Box $3$’s label is true ($1$ true label). Placing the coin in Box $2, 3,$ or $4$ produces $3, 2,$ or $2$ true labels respectively. Hence the coin is in Box $1$.',
  },
  {
    id: 'C-PA-13',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Challenge',
    prompt:
      'For all positive numbers $m$ and $n$, define $m \\odot n = \\dfrac{m + n}{1 + mn}$. Evaluate $(2 \\odot 3) \\odot 4$ as a reduced fraction.',
    answer: '$\\dfrac{11}{9}$',
    acceptedAnswers: ['11/9'],
    answerHint: 'Enter a reduced fraction (e.g. 11/9)',
    solution:
      'First compute $2 \\odot 3 = \\dfrac{2 + 3}{1 + 6} = \\dfrac{5}{7}$. Then $\\dfrac{5}{7} \\odot 4 = \\dfrac{\\frac{5}{7} + 4}{1 + \\frac{20}{7}} = \\dfrac{33/7}{27/7} = \\dfrac{33}{27} = \\dfrac{11}{9}$.',
  },
  {
    id: 'C-PA-14',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Challenge',
    prompt:
      'Two numbers $x$ and $y$ satisfy $$7x + 4y = 47, \\qquad 4x + 7y = 41.$$ Find the exact value of $x^2 - y^2$.',
    answer: '$16$',
    acceptedAnswers: ['16'],
    answerHint: 'Enter a whole number',
    solution:
      'Adding the equations gives $11(x + y) = 88 \\implies x + y = 8$. Subtracting gives $3(x - y) = 6 \\implies x - y = 2$. Therefore $x^2 - y^2 = (x + y)(x - y) = 8 \\times 2 = 16$.',
  },
  {
    id: 'C-PA-15',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Challenge',
    prompt:
      'What is the minimum number of elements that must be selected from $\\{1,\\ 2,\\ 3,\\ \\dots,\\ 30\\}$ to guarantee that at least two selected numbers add up to $31$?',
    answer: '$16$',
    acceptedAnswers: ['16'],
    unit: 'elements',
    answerHint: 'Enter a whole number',
    solution:
      'Partition the set into $15$ complementary pairs: $\\{1, 30\\}, \\{2, 29\\}, \\dots, \\{15, 16\\}$. Picking $15$ numbers allows at most one per pair, so by the Pigeonhole Principle, $15 + 1 = 16$ elements guarantee a pair summing to $31$.',
  },
  {
    id: 'C-PA-16',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Challenge',
    prompt:
      'Given $x > 0$ and $$x - \\dfrac{1}{x} = 4,$$ evaluate $$x^2 + \\dfrac{1}{x^2}.$$',
    answer: '$18$',
    acceptedAnswers: ['18'],
    answerHint: 'Enter a whole number',
    solution:
      'Square both sides: $\\left(x - \\dfrac{1}{x}\\right)^2 = x^2 - 2 + \\dfrac{1}{x^2} = 16$, so $x^2 + \\dfrac{1}{x^2} = 16 + 2 = 18$.',
  },

  // Geometry (8: 1 Foundation, 2 Intermediate, 5 Challenge)
  {
    id: 'C-GE-9',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Foundation',
    prompt:
      'In square $ABCD$ of side length $12\\text{ cm}$, $M$ is the midpoint of side $CD$. Find the area of $\\triangle ABM$ in $\\text{cm}^2$.',
    answer: '$72\\text{ cm}^2$',
    acceptedAnswers: ['72'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'Triangle $ABM$ has base $AB = 12\\text{ cm}$ and perpendicular height equal to the side of the square, $12\\text{ cm}$, so $[ABM] = \\dfrac{1}{2} \\times 12 \\times 12 = 72\\text{ cm}^2$.',
    diagramId: 'paperC_square_mid_abm',
  },
  {
    id: 'C-GE-10',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'Using $\\pi = \\dfrac{22}{7}$, find the perimeter of a semicircle (including its straight diameter) of radius $14\\text{ cm}$ in $\\text{cm}$.',
    answer: '$72\\text{ cm}$',
    acceptedAnswers: ['72'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'The curved arc has length $\\pi r = \\dfrac{22}{7} \\times 14 = 44\\text{ cm}$, and the diameter has length $2 \\times 14 = 28\\text{ cm}$. Total perimeter: $44 + 28 = 72\\text{ cm}$.',
    diagramId: 'paperC_semicircle_14',
  },
  {
    id: 'C-GE-11',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'Using $\\pi = \\dfrac{22}{7}$, find the area of a circular ring bounded by two concentric circles of radii $14\\text{ cm}$ and $7\\text{ cm}$ in $\\text{cm}^2$.',
    answer: '$462\\text{ cm}^2$',
    acceptedAnswers: ['462'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'The ring area is $\\pi(R^2 - r^2) = \\dfrac{22}{7}(14^2 - 7^2) = \\dfrac{22}{7}(196 - 49) = \\dfrac{22}{7} \\times 147 = 462\\text{ cm}^2$.',
    diagramId: 'paperC_annulus_14_7',
  },
  {
    id: 'C-GE-12',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'In $\\triangle ABC$ with $AB = AC$, point $D$ lies on side $BC$ and point $E$ lies on side $AC$ such that $AD = AE$. Given $\\angle BAD = 40^\\circ$, find the measure of $\\angle CDE$ in degrees.',
    answer: '$20^\\circ$',
    acceptedAnswers: ['20'],
    unit: '°',
    answerHint: 'Enter a whole number',
    solution:
      'Let $\\angle B = \\angle C = \\beta$ and $\\angle CDE = x$. By exterior angles, $\\angle ADC = \\beta + 40^\\circ$ and $\\angle AED = \\beta + x$. Since $AD = AE$, $\\angle ADE = \\angle AED = \\beta + x$. Thus $\\angle ADC = \\angle ADE + x \\implies \\beta + 40^\\circ = \\beta + 2x \\implies x = 20^\\circ$.',
    diagramId: 'paperC_iso_ade_40',
  },
  {
    id: 'C-GE-13',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'Using $\\pi = \\dfrac{22}{7}$, four identical quarter circles of radius $14\\text{ cm}$ are drawn inside a square of side length $28\\text{ cm}$, centered at its four vertices. Find the area of the central region inside the square but outside all four quarter circles in $\\text{cm}^2$.',
    answer: '$168\\text{ cm}^2$',
    acceptedAnswers: ['168'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'The four nonoverlapping quarter circles combine into one full circle of radius $14\\text{ cm}$, with area $\\dfrac{22}{7} \\times 14^2 = 616\\text{ cm}^2$. Subtracting from the square’s area gives $28^2 - 616 = 784 - 616 = 168\\text{ cm}^2$.',
    diagramId: 'paperC_four_quarters_28',
  },
  {
    id: 'C-GE-14',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'A square is inscribed inside a circle of radius $10\\text{ cm}$ so that all four vertices lie on the circle. Find the area of the inscribed square in $\\text{cm}^2$.',
    answer: '$200\\text{ cm}^2$',
    acceptedAnswers: ['200'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'The diagonal of the square equals the diameter of the circle, $d = 20\\text{ cm}$. The area of a square is $\\dfrac{d^2}{2} = \\dfrac{20^2}{2} = 200\\text{ cm}^2$.',
    diagramId: 'paperC_inscribed_square_10',
  },
  {
    id: 'C-GE-15',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'In convex quadrilateral $ABCD$, diagonals $AC$ and $BD$ intersect at $E$. Given $[ABE] = 15\\text{ cm}^2$, $[BCE] = 25\\text{ cm}^2$, and $[CDE] = 40\\text{ cm}^2$, find $[ADE]$ in $\\text{cm}^2$.',
    answer: '$24\\text{ cm}^2$',
    acceptedAnswers: ['24'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'Because triangles sharing heights along $AC$ or $BD$ have equal area ratios, $[ABE] \\cdot [CDE] = [BCE] \\cdot [ADE]$. Thus $15 \\times 40 = 25 \\times [ADE] \\implies [ADE] = 600 \\div 25 = 24\\text{ cm}^2$.',
    diagramId: 'paperC_quad_diag_15_25_40',
  },
  {
    id: 'C-GE-16',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'In $\\triangle ABC$ with $[ABC] = 60\\text{ cm}^2$, point $D$ lies on side $BC$ such that $BD : DC = 2 : 3$, and $E$ is the midpoint of segment $AD$. Find the area of $\\triangle BDE$ in $\\text{cm}^2$.',
    answer: '$12\\text{ cm}^2$',
    acceptedAnswers: ['12'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'Triangles $ABD$ and $ABC$ share the same altitude from $A$, so $[ABD] = \\dfrac{2}{2 + 3}[ABC] = \\dfrac{2}{5}(60) = 24\\text{ cm}^2$. Since $E$ is the midpoint of $AD$, $[BDE] = \\dfrac{1}{2}[ABD] = 12\\text{ cm}^2$.',
    diagramId: 'paperC_tri_ratio_2_3_mid',
  },

  // Combinatorics (8: 1 Foundation, 4 Intermediate, 3 Challenge)
  {
    id: 'C-CO-9',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Foundation',
    prompt:
      'How many three digit odd integers can be formed using distinct digits chosen from $\\{1,\\ 2,\\ 3,\\ 4,\\ 5,\\ 6\\}$?',
    answer: '$60$',
    acceptedAnswers: ['60'],
    answerHint: 'Enter a whole number',
    solution:
      'Choose the ones digit first from $\\{1, 3, 5\\}$ ($3$ choices), then $5$ remaining digits for hundreds and $4$ for tens: $3 \\times 5 \\times 4 = 60$.',
  },
  {
    id: 'C-CO-10',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'How many permutations of $\\{1,\\ 2,\\ 3,\\ 4,\\ 5\\}$ have $1$ and $2$ not standing next to each other?',
    answer: '$72$',
    acceptedAnswers: ['72'],
    answerHint: 'Enter a whole number',
    solution:
      'There are $5! = 120$ total permutations. Treating $\\{1, 2\\}$ as a single block gives $4! \\times 2 = 48$ permutations where they are adjacent. Subtracting leaves $120 - 48 = 72$.',
  },
  {
    id: 'C-CO-11',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'How many $3$ element subsets of $\\{1,\\ 2,\\ 3,\\ 4,\\ 5,\\ 6,\\ 7,\\ 8\\}$ contain at least one even number?',
    answer: '$52$',
    acceptedAnswers: ['52'],
    answerHint: 'Enter a whole number',
    solution:
      'Total $3$ element subsets is $\\binom{8}{3} = 56$. Subsets using only odd numbers $\\{1, 3, 5, 7\\}$ number $\\binom{4}{3} = 4$. Subtracting gives $56 - 4 = 52$.',
  },
  {
    id: 'C-CO-12',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'A convex polygon has exactly $35$ diagonals. How many sides does this polygon have?',
    answer: '$10$',
    acceptedAnswers: ['10'],
    answerHint: 'Enter a whole number',
    solution:
      'A convex $n$ gon has $\\dfrac{n(n - 3)}{2}$ diagonals. Solving $\\dfrac{n(n - 3)}{2} = 35 \\implies n(n - 3) = 70 = 10 \\times 7$, so $n = 10$.',
  },
  {
    id: 'C-CO-13',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'Two parallel straight lines have $5$ distinct points marked on the top line and $6$ distinct points marked on the bottom line. How many nondegenerate triangles have all three vertices among these $11$ points?',
    answer: '$135$',
    acceptedAnswers: ['135'],
    unit: 'triangles',
    answerHint: 'Enter a whole number',
    solution:
      'A valid triangle chooses either $2$ points from the top line and $1$ from the bottom ($\\binom{5}{2} \\times 6 = 60$), or $1$ from the top and $2$ from the bottom ($5 \\times \\binom{6}{2} = 75$). Total: $60 + 75 = 135$.',
    diagramId: 'paperC_parallel_5_6_pts',
  },
  {
    id: 'C-CO-14',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many ordered triples of nonnegative integers $(a,\\ b,\\ c)$ satisfy $$a + b + c = 10?$$',
    answer: '$66$',
    acceptedAnswers: ['66'],
    unit: 'triples',
    answerHint: 'Enter a whole number',
    solution:
      'By Stars and Bars for nonnegative integers, the count is $\\binom{10 + 3 - 1}{3 - 1} = \\binom{12}{2} = 66$.',
  },
  {
    id: 'C-CO-15',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many integers $n$ with $1 \\le n \\le 600$ are divisible by at least one of $2$, $3$, or $5$?',
    answer: '$440$',
    acceptedAnswers: ['440'],
    unit: 'integers',
    answerHint: 'Enter a whole number',
    solution:
      'By Inclusion–Exclusion: $300 + 200 + 120 - 100 - 60 - 40 + 20 = 440$.',
  },
  {
    id: 'C-CO-16',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many distinct arrangements can be formed using all $7$ letters of the word <strong>SUCCESS</strong>?',
    answer: '$420$',
    acceptedAnswers: ['420'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'The $7$ letters contain three $S$s and two $C$s, so the number of distinct permutations is $\\dfrac{7!}{3!\\,2!} = \\dfrac{5040}{12} = 420$.',
  },
];

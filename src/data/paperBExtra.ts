import type { Question } from '../types.js';

/**
 * Paper B Expansion (Grades 3–4): 40 Additional Open-Ended Questions (B-AR-11..B-CO-20).
 * Matches Paper B's exact topic and difficulty distribution.
 */
export const PAPER_B_EXTRA_QUESTIONS: Question[] = [
  // Arithmetic (10: 1 Foundation, 5 Intermediate, 4 Challenge)
  {
    id: 'B-AR-11',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Foundation',
    prompt: 'Compute $$(2027^2 - 2025^2) \\div 4 - 1013.$$',
    answer: '$1013$',
    acceptedAnswers: ['1013'],
    answerHint: 'Enter a whole number',
    solution:
      'Use difference of squares: $2027^2 - 2025^2 = (2027 - 2025)(2027 + 2025) = 2 \\times 4052 = 8104$. Dividing by $4$ gives $2026$, and $2026 - 1013 = 1013$.',
  },
  {
    id: 'B-AR-12',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt: 'Evaluate $$100^2 - 99^2 + 98^2 - 97^2 + \\cdots + 2^2 - 1^2.$$',
    answer: '$5050$',
    acceptedAnswers: ['5050'],
    answerHint: 'Enter a whole number',
    solution:
      'Pair consecutive squares using $a^2 - b^2 = (a - b)(a + b)$: $(100 + 99) + (98 + 97) + \\cdots + (2 + 1) = \\dfrac{100 \\times 101}{2} = 5050$.',
  },
  {
    id: 'B-AR-13',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'Evaluate $$15 \\times \\left(\\dfrac{1}{1 \\times 2} + \\dfrac{1}{2 \\times 3} + \\dfrac{1}{3 \\times 4} + \\cdots + \\dfrac{1}{14 \\times 15}\\right).$$',
    answer: '$14$',
    acceptedAnswers: ['14'],
    answerHint: 'Enter a whole number',
    solution:
      'Split each term as $\\dfrac{1}{k(k + 1)} = \\dfrac{1}{k} - \\dfrac{1}{k + 1}$. The sum telescopes to $1 - \\dfrac{1}{15} = \\dfrac{14}{15}$, so multiplying by $15$ gives $14$.',
  },
  {
    id: 'B-AR-14',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'Every whole number from $1$ through $250$ (inclusive) is written in order. How many times is the digit $2$ written in total?',
    answer: '$106$',
    acceptedAnswers: ['106'],
    unit: 'times',
    answerHint: 'Enter a whole number',
    solution:
      'Count by place value: in the hundreds place ($200$ to $250$), $51$ times; in the tens place ($20$–$29$, $120$–$129$, $220$–$229$), $30$ times; in the ones place ($2, 12, \\dots, 242$), $25$ times. Total: $51 + 30 + 25 = 106$.',
  },
  {
    id: 'B-AR-15',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'When multiplying a whole number by $17$, a student mistakenly multiplied by $71$ instead and obtained an answer that was $648$ too large. What was the correct product?',
    answer: '$204$',
    acceptedAnswers: ['204'],
    answerHint: 'Enter a whole number',
    solution:
      'Multiplying by $71$ instead of $17$ adds $71 - 17 = 54$ extra copies of the number, so the number is $648 \\div 54 = 12$. The correct product is $12 \\times 17 = 204$.',
  },
  {
    id: 'B-AR-16',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'A cyclist rides $30\\text{ km}$ uphill at $10\\text{ km/h}$ and immediately returns along the same $30\\text{ km}$ road downhill at $15\\text{ km/h}$. What is the cyclist’s average speed for the entire round trip in $\\text{km/h}$?',
    answer: '$12\\text{ km/h}$',
    acceptedAnswers: ['12'],
    unit: 'km/h',
    answerHint: 'Enter a whole number',
    solution:
      'Uphill time is $30 \\div 10 = 3\\text{ h}$ and downhill time is $30 \\div 15 = 2\\text{ h}$, for a total time of $5\\text{ h}$. Average speed is total distance divided by total time: $60 \\div 5 = 12\\text{ km/h}$.',
  },
  {
    id: 'B-AR-17',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'A three digit whole number has a hundreds digit that is $3$ greater than its ones digit. Its digits are reversed, and the new number is subtracted from the original number. What is the exact result?',
    answer: '$297$',
    acceptedAnswers: ['297'],
    answerHint: 'Enter a whole number',
    solution:
      'Let the number be $100a + 10b + c$ with $a - c = 3$. Subtracting its reversal $100c + 10b + a$ gives $99(a - c) = 99 \\times 3 = 297$.',
  },
  {
    id: 'B-AR-18',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Define the operation $a \\diamond b = 2a + 3b - 1$. Find the value of $$(4 \\diamond 5) \\diamond 2.$$',
    answer: '$49$',
    acceptedAnswers: ['49'],
    answerHint: 'Enter a whole number',
    solution:
      'First compute $4 \\diamond 5 = 2(4) + 3(5) - 1 = 22$. Then compute $22 \\diamond 2 = 2(22) + 3(2) - 1 = 49$.',
  },
  {
    id: 'B-AR-19',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'A snail climbs a $20\\text{ m}$ pole starting from the ground. During each daytime it climbs $4\\text{ m}$ up, and during each night it slips $2\\text{ m}$ down. On which day does the snail first reach the top of the pole?',
    answer: '$9$',
    acceptedAnswers: ['9'],
    answerHint: 'Enter a whole number',
    solution:
      'Each full day and night gives a net gain of $4 - 2 = 2\\text{ m}$. After $8$ full days and nights the snail is at $16\\text{ m}$. On Day $9$, it climbs $4\\text{ m}$ to reach $20\\text{ m}$ and does not slip back.',
  },
  {
    id: 'B-AR-20',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'A train $240\\text{ m}$ long passes completely through a tunnel $560\\text{ m}$ long in $40\\text{ s}$ at a constant speed. How many seconds does it take the same train to pass a stationary signal pole?',
    answer: '$12\\text{ s}$',
    acceptedAnswers: ['12'],
    unit: 's',
    answerHint: 'Enter a whole number',
    solution:
      'To clear the tunnel completely, the train travels $240 + 560 = 800\\text{ m}$ in $40\\text{ s}$, so its speed is $800 \\div 40 = 20\\text{ m/s}$. Passing a pole covers $240\\text{ m}$, taking $240 \\div 20 = 12\\text{ s}$.',
  },

  // Number Theory (10: 1 Foundation, 3 Intermediate, 6 Challenge)
  {
    id: 'B-NT-11',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Foundation',
    prompt: 'How many perfect squares lie strictly between $10$ and $200$?',
    answer: '$11$',
    acceptedAnswers: ['11'],
    answerHint: 'Enter a whole number',
    solution:
      'The squares strictly between $10$ and $200$ start at $4^2 = 16$ and end at $14^2 = 196$. That gives $14 - 4 + 1 = 11$ perfect squares.',
  },
  {
    id: 'B-NT-12',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Intermediate',
    prompt:
      'Find the single digit $d$ ($0$ to $9$) such that the six digit whole number $\\overline{53d472}$ is divisible by $9$.',
    answer: '$6$',
    acceptedAnswers: ['6'],
    answerHint: 'Enter a single digit',
    solution:
      'A number is divisible by $9$ when the sum of its digits is divisible by $9$. Here $5 + 3 + d + 4 + 7 + 2 = 21 + d$, so $21 + d = 27 \\implies d = 6$.',
  },
  {
    id: 'B-NT-13',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Intermediate',
    prompt: 'Find the ones digit of $$3^{2025} + 4^{2026} + 9^{2027}.$$',
    answer: '$8$',
    acceptedAnswers: ['8'],
    answerHint: 'Enter a single digit',
    solution:
      'Powers of $3$ cycle mod $10$ with period $4$ ($3, 9, 7, 1$), and $2025 \\equiv 1 \\pmod{4}$, so $3^{2025}$ ends in $3$. Even powers of $4$ end in $6$, and odd powers of $9$ end in $9$. Thus $3 + 6 + 9 = 18$, ending in $8$.',
  },
  {
    id: 'B-NT-14',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Intermediate',
    prompt:
      'How many whole numbers from $1$ through $240$ (inclusive) are divisible by $4$ or $6$?',
    answer: '$80$',
    acceptedAnswers: ['80'],
    answerHint: 'Enter a whole number',
    solution:
      'By Inclusion–Exclusion, there are $240 \\div 4 = 60$ multiples of $4$, $240 \\div 6 = 40$ multiples of $6$, and $240 \\div 12 = 20$ multiples of both. Total: $60 + 40 - 20 = 80$.',
  },
  {
    id: 'B-NT-15',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the largest five digit whole number of the form $\\overline{6a84b}$ that is divisible by $36$.',
    answer: '$69840$',
    acceptedAnswers: ['69840'],
    answerHint: 'Enter a five digit whole number',
    solution:
      'Divisibility by $36$ requires divisibility by both $4$ and $9$. For $4$, $\\overline{4b}$ must be $40, 44,$ or $48$, so $b \\in \\{0, 4, 8\\}$. For $9$, $6 + a + 8 + 4 + b = 18 + a + b$ must be a multiple of $9$, so $a + b \\in \\{0, 9, 18\\}$. Setting $a = 9$ and $b = 0$ maximizes the number at $69840$.',
  },
  {
    id: 'B-NT-16',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the smallest three digit whole number that leaves a remainder of $3$ when divided by $4$, by $5$, or by $6$.',
    answer: '$123$',
    acceptedAnswers: ['123'],
    answerHint: 'Enter a three digit whole number',
    solution:
      'Subtracting $3$ gives a common multiple of $4, 5,$ and $6$, which must be a multiple of $\\operatorname{lcm}(4, 5, 6) = 60$. The first multiple giving a three digit answer is $120$, yielding $120 + 3 = 123$.',
  },
  {
    id: 'B-NT-17',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt: 'How many positive whole numbers divide $72$ with no remainder?',
    answer: '$12$',
    acceptedAnswers: ['12'],
    unit: 'divisors',
    answerHint: 'Enter a whole number',
    solution:
      'Factor $72 = 2^3 \\times 3^2$. The number of positive divisors is $(3 + 1)(2 + 1) = 12$ (namely $1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72$).',
  },
  {
    id: 'B-NT-18',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'When $173$, $245$, and $353$ are each divided by the same whole number $d > 1$, they all leave the same remainder. What is the largest possible value of $d$?',
    answer: '$36$',
    acceptedAnswers: ['36'],
    answerHint: 'Enter a whole number',
    solution:
      'Equal remainders mean $d$ divides every difference: $245 - 173 = 72$ and $353 - 245 = 108$. The largest such divisor is $\\gcd(72, 108) = 36$.',
  },
  {
    id: 'B-NT-19',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Two whole numbers leave remainders of $5$ and $8$ when divided by $11$. What is the remainder when the sum of their squares is divided by $11$?',
    answer: '$1$',
    acceptedAnswers: ['1'],
    answerHint: 'Enter a whole number from 0 to 10',
    solution:
      'Compute modulo $11$: $5^2 + 8^2 = 25 + 64 = 89 = 8 \\times 11 + 1$, so the remainder is $1$.',
  },
  {
    id: 'B-NT-20',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'How many ordered pairs of positive whole numbers $(a,\\ b)$ satisfy $a \\times b = 120$ and $a < b$?',
    answer: '$8$',
    acceptedAnswers: ['8'],
    unit: 'pairs',
    answerHint: 'Enter a whole number',
    solution:
      'Since $120 = 2^3 \\times 3 \\times 5$, it has $(3 + 1)(1 + 1)(1 + 1) = 16$ positive divisors. Because $120$ is not a perfect square, these form $16 \\div 2 = 8$ pairs with $a < b$.',
  },

  // Geometry (10: 5 Intermediate, 5 Challenge)
  {
    id: 'B-GE-11',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'A $18\\text{ cm} \\times 12\\text{ cm}$ rectangle has a $5\\text{ cm} \\times 5\\text{ cm}$ square notch cut inward from the middle of one of its $18\\text{ cm}$ sides (not touching any corner). What is the perimeter of the resulting shape in $\\text{cm}$?',
    answer: '$70\\text{ cm}$',
    acceptedAnswers: ['70'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'The original perimeter is $2(18 + 12) = 60\\text{ cm}$. The inner horizontal bottom of the notch replaces the removed top segment of length $5\\text{ cm}$, while the two vertical notch sides add $2 \\times 5 = 10\\text{ cm}$, giving $60 + 10 = 70\\text{ cm}$.',
    diagramId: 'paperB_notch_18x12',
  },
  {
    id: 'B-GE-12',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'In a triangle, the second interior angle is twice the first angle, and the third angle is $20^\\circ$ greater than the first angle. What is the measure of the largest angle in degrees?',
    answer: '$80^\\circ$',
    acceptedAnswers: ['80'],
    unit: '°',
    answerHint: 'Enter a whole number',
    solution:
      'Let the first angle be $x$. Then $x + 2x + (x + 20^\\circ) = 180^\\circ \\implies 4x = 160^\\circ \\implies x = 40^\\circ$. The angles are $40^\\circ, 80^\\circ, 60^\\circ$, so the largest is $80^\\circ$.',
  },
  {
    id: 'B-GE-13',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'An outer square has side length $10\\text{ cm}$. Joining the midpoints of its four sides creates a second square, and joining the midpoints of the second square creates a third square. What is the area of the third square in $\\text{cm}^2$?',
    answer: '$25\\text{ cm}^2$',
    acceptedAnswers: ['25'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'Each midpoint square has exactly half the area of the square enclosing it. Starting from $10 \\times 10 = 100\\text{ cm}^2$, the second square has area $50\\text{ cm}^2$ and the third has area $25\\text{ cm}^2$.',
    diagramId: 'paperB_nested_squares_10',
  },
  {
    id: 'B-GE-14',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'Six identical squares are arranged in a $2 \\times 3$ grid to form a rectangle of perimeter $50\\text{ cm}$. What is the area of this rectangle in $\\text{cm}^2$?',
    answer: '$150\\text{ cm}^2$',
    acceptedAnswers: ['150'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'The outer perimeter consists of $2(2 + 3) = 10$ square sides, so each square has side length $50 \\div 10 = 5\\text{ cm}$. The total area is $6 \\times 5^2 = 150\\text{ cm}^2$.',
    diagramId: 'paperB_six_squares_2x3',
  },
  {
    id: 'B-GE-15',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'Two parallel straight lines are crossed by a transversal line, forming an acute angle of $52^\\circ$ and an adjacent obtuse angle along the straight line. What is the measure of the obtuse angle in degrees?',
    answer: '$128^\\circ$',
    acceptedAnswers: ['128'],
    unit: '°',
    answerHint: 'Enter a whole number',
    solution:
      'Angles along a straight line are supplementary, so the obtuse angle measures $180^\\circ - 52^\\circ = 128^\\circ$.',
    diagramId: 'paperB_transversal_52',
  },
  {
    id: 'B-GE-16',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'A large rectangle is divided by one horizontal line and one vertical line into four smaller rectangles. The top left, top right, and bottom left rectangles have areas $12\\text{ cm}^2$, $18\\text{ cm}^2$, and $20\\text{ cm}^2$, respectively. What is the area of the bottom right rectangle in $\\text{cm}^2$?',
    answer: '$30\\text{ cm}^2$',
    acceptedAnswers: ['30'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'In a $2 \\times 2$ split of a rectangle, products of diagonally opposite areas are equal: $12 \\times A = 18 \\times 20 = 360$, so $A = 360 \\div 12 = 30\\text{ cm}^2$.',
    diagramId: 'paperB_four_rects_12_18_20',
  },
  {
    id: 'B-GE-17',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'Four identical rectangles surround an inner square hole of side length $4\\text{ cm}$ to form a larger square of side length $14\\text{ cm}$. What is the perimeter of one of the four identical rectangles in $\\text{cm}$?',
    answer: '$28\\text{ cm}$',
    acceptedAnswers: ['28'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'Each outer side of the large square equals the length plus the width of one rectangle: $l + w = 14\\text{ cm}$. Thus the perimeter of one rectangle is $2(l + w) = 28\\text{ cm}$.',
    diagramId: 'paperB_pinwheel_14_4',
  },
  {
    id: 'B-GE-18',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'In a convex pentagon, four of the interior angles measure $105^\\circ$, $112^\\circ$, $98^\\circ$, and $120^\\circ$. What is the measure of the fifth interior angle in degrees?',
    answer: '$105^\\circ$',
    acceptedAnswers: ['105'],
    unit: '°',
    answerHint: 'Enter a whole number',
    solution:
      'The sum of interior angles of a pentagon is $(5 - 2) \\times 180^\\circ = 540^\\circ$. Subtracting the four known angles gives $540^\\circ - (105^\\circ + 112^\\circ + 98^\\circ + 120^\\circ) = 540^\\circ - 435^\\circ = 105^\\circ$.',
  },
  {
    id: 'B-GE-19',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'A solid $4 \\times 4 \\times 4$ cube built from $64$ unit cubes is painted red on all six outer faces. How many unit cubes have red paint on exactly $2$ faces?',
    answer: '$24$',
    acceptedAnswers: ['24'],
    unit: 'cubes',
    answerHint: 'Enter a whole number',
    solution:
      'Cubes painted on exactly $2$ faces lie along the $12$ edges excluding the corners. Each edge contributes $4 - 2 = 2$ cubes, giving $12 \\times 2 = 24$ unit cubes.',
    diagramId: 'paperB_cube_4x4_painted',
  },
  {
    id: 'B-GE-20',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'A solid $4 \\times 4 \\times 4$ cube built from $64$ unit cubes has a $2 \\times 2 \\times 2$ cube removed from one corner. What is the total surface area of the remaining solid in square units?',
    answer: '$96$',
    acceptedAnswers: ['96'],
    answerHint: 'Enter a whole number',
    solution:
      'Removing a corner cube exposes $3$ inner faces of size $2 \\times 2$ that match the $3$ outer faces removed. The total surface area stays equal to the full cube: $6 \\times 4^2 = 96$.',
    diagramId: 'paperB_cube_4x4_corner_2x2',
  },

  // Combinatorics (10: 1 Foundation, 2 Intermediate, 7 Challenge)
  {
    id: 'B-CO-11',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Foundation',
    prompt:
      'In a class of $38$ students, $24$ play piano, $19$ play violin, and every student plays at least one of these two instruments. How many students play both piano and violin?',
    answer: '$5$',
    acceptedAnswers: ['5'],
    unit: 'students',
    answerHint: 'Enter a whole number',
    solution:
      'By Inclusion–Exclusion, the number of students playing both instruments is $24 + 19 - 38 = 5$.',
  },
  {
    id: 'B-CO-12',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'How many shortest grid paths connect $(0,\\ 0)$ to $(5,\\ 2)$ moving only $1$ unit right or $1$ unit up at each step?',
    answer: '$21$',
    acceptedAnswers: ['21'],
    unit: 'paths',
    answerHint: 'Enter a whole number',
    solution:
      'Every shortest path uses $5$ right moves and $2$ up moves ($7$ moves total). Choosing which $2$ moves are up gives $\\binom{7}{2} = \\dfrac{7 \\times 6}{2} = 21$ paths.',
    diagramId: 'paperB_grid_5x2',
  },
  {
    id: 'B-CO-13',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'In a group of $50$ students, $31$ like math, $28$ like science, and $9$ like neither subject. How many students like both math and science?',
    answer: '$18$',
    acceptedAnswers: ['18'],
    unit: 'students',
    answerHint: 'Enter a whole number',
    solution:
      'There are $50 - 9 = 41$ students who like at least one subject. Therefore $31 + 28 - 41 = 18$ students like both.',
  },
  {
    id: 'B-CO-14',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many shortest grid paths connect $(0,\\ 0)$ to $(4,\\ 3)$ moving only $1$ unit right or $1$ unit up, while passing through $(2,\\ 1)$?',
    answer: '$18$',
    acceptedAnswers: ['18'],
    unit: 'paths',
    answerHint: 'Enter a whole number',
    solution:
      'Paths from $(0, 0)$ to $(2, 1)$: $\\binom{3}{1} = 3$. Paths from $(2, 1)$ to $(4, 3)$: $\\binom{4}{2} = 6$. Multiplying gives $3 \\times 6 = 18$ paths.',
    diagramId: 'paperB_grid_4x3_pass_2_1',
  },
  {
    id: 'B-CO-15',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many shortest grid paths connect $(0,\\ 0)$ to $(4,\\ 3)$ moving only $1$ unit right or $1$ unit up without passing through the blocked point $(2,\\ 2)$?',
    answer: '$17$',
    acceptedAnswers: ['17'],
    unit: 'paths',
    answerHint: 'Enter a whole number',
    solution:
      'Total paths from $(0, 0)$ to $(4, 3)$ is $\\binom{7}{3} = 35$. Paths passing through $(2, 2)$ equal $\\binom{4}{2}\\binom{3}{1} = 6 \\times 3 = 18$. Subtracting leaves $35 - 18 = 17$ paths.',
    diagramId: 'paperB_grid_4x3_avoid_2_2',
  },
  {
    id: 'B-CO-16',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many rectangles of all sizes (including squares) lie on the grid lines of a $3 \\times 4$ grid of unit squares?',
    answer: '$60$',
    acceptedAnswers: ['60'],
    answerHint: 'Enter a whole number',
    solution:
      'A $3 \\times 4$ grid has $4$ horizontal lines and $5$ vertical lines. Choosing $2$ horizontal lines and $2$ vertical lines forms a unique rectangle: $\\binom{4}{2} \\times \\binom{5}{2} = 6 \\times 10 = 60$.',
    diagramId: 'paperB_grid_3x4_rects',
  },
  {
    id: 'B-CO-17',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many three digit even whole numbers can be formed using distinct digits chosen from $\\{0,\\ 1,\\ 2,\\ 3,\\ 4\\}$?',
    answer: '$30$',
    acceptedAnswers: ['30'],
    answerHint: 'Enter a whole number',
    solution:
      'Split by the ones digit: if the ones digit is $0$, there are $4 \\times 3 = 12$ choices for hundreds and tens. If the ones digit is $2$ or $4$ ($2$ choices), the hundreds digit has $3$ nonzero choices and the tens digit has $3$ choices, giving $2 \\times 3 \\times 3 = 18$. Total: $12 + 18 = 30$.',
  },
  {
    id: 'B-CO-18',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many three digit whole numbers have strictly decreasing digits from left to right (for example, $741$ or $530$)?',
    answer: '$120$',
    acceptedAnswers: ['120'],
    answerHint: 'Enter a whole number',
    solution:
      'Every subset of $3$ distinct digits chosen from $\\{0, 1, \\dots, 9\\}$ can be arranged in strictly decreasing order in exactly $1$ way, and its largest digit is always at least $2$ (never $0$). Thus there are $\\binom{10}{3} = 120$ such numbers.',
  },
  {
    id: 'B-CO-19',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'In a survey of $40$ students, $22$ like apples, $20$ like bananas, and $18$ like cherries. Also, $10$ like both apples and bananas, $8$ like both bananas and cherries, $9$ like both apples and cherries, and $4$ like all three. How many students like none of the three fruits?',
    answer: '$3$',
    acceptedAnswers: ['3'],
    unit: 'students',
    answerHint: 'Enter a whole number',
    solution:
      'By three set Inclusion–Exclusion, the number who like at least one fruit is $22 + 20 + 18 - 10 - 8 - 9 + 4 = 37$. Therefore $40 - 37 = 3$ students like none of them.',
  },
  {
    id: 'B-CO-20',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'Five distinct books numbered $1,\\ 2,\\ 3,\\ 4,\\ 5$ are arranged in a row on a shelf. How many arrangements keep books $1$ and $2$ immediately next to each other?',
    answer: '$48$',
    acceptedAnswers: ['48'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'Treat books $1$ and $2$ as a single tied block, giving $4$ items to arrange in $4! = 24$ ways. Since $1$ and $2$ can swap order inside the block in $2$ ways, there are $24 \\times 2 = 48$ arrangements.',
  },
];

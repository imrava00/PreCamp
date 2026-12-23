import type { Question } from '../types.js';

/**
 * Paper A Expansion (Grades 1–2): 40 Additional Open-Ended Questions (A-AR-11..A-CO-20).
 * Matches Paper A's exact topic and difficulty distribution (integer-only, zero algebra).
 */
export const PAPER_A_EXTRA_QUESTIONS: Question[] = [
  // Arithmetic (10: 2 Foundation, 4 Intermediate, 4 Challenge)
  {
    id: 'A-AR-11',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Foundation',
    prompt: 'Compute $$18 + 27 + 32 + 43 + 15 + 25.$$',
    answer: '$160$',
    acceptedAnswers: ['160'],
    answerHint: 'Enter a whole number',
    solution:
      'Pair friendly numbers that add to multiples of $10$: $(18 + 32) + (27 + 43) + (15 + 25) = 50 + 70 + 40 = 160$.',
  },
  {
    id: 'A-AR-12',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Foundation',
    prompt: 'Evaluate $$100 - 97 + 94 - 91 + 88 - 85 + 82 - 79 + 76 - 73.$$',
    answer: '$15$',
    acceptedAnswers: ['15'],
    answerHint: 'Enter a whole number',
    solution:
      'Group into $5$ pairs: $(100 - 97) + (94 - 91) + (88 - 85) + (82 - 79) + (76 - 73) = 3 + 3 + 3 + 3 + 3 = 15$.',
  },
  {
    id: 'A-AR-13',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt: 'Compute $$(45 + 46 + 47 + 48 + 49) - (35 + 36 + 37 + 38 + 39).$$',
    answer: '$50$',
    acceptedAnswers: ['50'],
    answerHint: 'Enter a whole number',
    solution:
      'Match each number in the first group with the matching number in the second group: $(45 - 35) + (46 - 36) + (47 - 37) + (48 - 38) + (49 - 39) = 10 \\times 5 = 50$.',
  },
  {
    id: 'A-AR-14',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'Mia has $54$ stickers and Noah has $22$ stickers. How many stickers must Mia give Noah so that they both have the exact same number of stickers?',
    answer: '$16$',
    acceptedAnswers: ['16'],
    answerHint: 'Enter a whole number',
    solution:
      'Mia has $54 - 22 = 32$ more stickers than Noah. Giving away half of the difference, $32 \\div 2 = 16$ stickers, leaves both with $38$ stickers.',
  },
  {
    id: 'A-AR-15',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'Find the next whole number in the sequence $$2,\\ 5,\\ 10,\\ 17,\\ 26,\\ 37,\\ \\square.$$',
    answer: '$50$',
    acceptedAnswers: ['50'],
    answerHint: 'Enter a whole number',
    solution:
      'The jumps between consecutive terms increase by $2$ each time: $+3, +5, +7, +9, +11$. The next jump is $+13$, giving $37 + 13 = 50$.',
  },
  {
    id: 'A-AR-16',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'In the addition problem $4\\square + \\square 7 = 91$, both squares stand for the same single digit. What digit is $\\square$?',
    answer: '$4$',
    acceptedAnswers: ['4'],
    answerHint: 'Enter a single digit',
    solution:
      'Look at the ones column: $\\square + 7$ ends in $1$, so $\\square = 4$ (with $4 + 7 = 11$, carrying $1$ to the tens place). Check: $44 + 47 = 91$.',
  },
  {
    id: 'A-AR-17',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'A basket holding $8$ identical apples weighs $920\\text{ g}$. The same basket holding $5$ identical apples weighs $620\\text{ g}$. How many grams does the empty basket weigh?',
    answer: '$120\\text{ g}$',
    acceptedAnswers: ['120'],
    unit: 'g',
    answerHint: 'Enter a whole number',
    solution:
      'Removing $8 - 5 = 3$ apples reduces the weight by $920 - 620 = 300\\text{ g}$, so $1$ apple weighs $300 \\div 3 = 100\\text{ g}$. Five apples weigh $500\\text{ g}$, so the empty basket weighs $620 - 500 = 120\\text{ g}$.',
  },
  {
    id: 'A-AR-18',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'A farmyard has $14$ animals in total, consisting only of ducks ($2$ legs each) and goats ($4$ legs each). Together, all $14$ animals have $40$ legs. How many goats are in the farmyard?',
    answer: '$6$',
    acceptedAnswers: ['6'],
    answerHint: 'Enter a whole number',
    solution:
      'If all $14$ animals were ducks, there would be $14 \\times 2 = 28$ legs. The extra $40 - 28 = 12$ legs come from goats, each adding $2$ more legs than a duck, so there are $12 \\div 2 = 6$ goats.',
  },
  {
    id: 'A-AR-19',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Twelve lamp posts stand in a straight row along a park path, with consecutive lamp posts spaced $6\\text{ m}$ apart. What is the distance in $\\text{m}$ from the $1$st lamp post to the $12$th lamp post?',
    answer: '$66\\text{ m}$',
    acceptedAnswers: ['66'],
    unit: 'm',
    answerHint: 'Enter a whole number',
    solution:
      'Between $12$ lamp posts in a row there are $12 - 1 = 11$ equal gaps. The total distance is $11 \\times 6 = 66\\text{ m}$.',
  },
  {
    id: 'A-AR-20',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'A number strip repeats the $4$ number block $3,\\ 1,\\ 4,\\ 2,\\ 3,\\ 1,\\ 4,\\ 2,\\ \\dots$ over and over. What is the sum of the first $27$ numbers on the strip?',
    answer: '$68$',
    acceptedAnswers: ['68'],
    answerHint: 'Enter a whole number',
    solution:
      'Each block of $4$ numbers has sum $3 + 1 + 4 + 2 = 10$. Since $27 = 6 \\times 4 + 3$, there are $6$ full blocks plus the first $3$ numbers ($3, 1, 4$), giving $6 \\times 10 + (3 + 1 + 4) = 68$.',
  },

  // Number Theory (10: 2 Foundation, 4 Intermediate, 4 Challenge)
  {
    id: 'A-NT-11',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Foundation',
    prompt:
      'Seven consecutive whole numbers add up to $91$. What is the smallest of these seven numbers?',
    answer: '$10$',
    acceptedAnswers: ['10'],
    answerHint: 'Enter a whole number',
    solution:
      'The middle ($4$th) number is $91 \\div 7 = 13$. Counting back $3$ steps gives the smallest number: $13 - 3 = 10$. (Check: $10 + 11 + 12 + 13 + 14 + 15 + 16 = 91$.)',
  },
  {
    id: 'A-NT-12',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Foundation',
    prompt:
      'A notebook has pages numbered from $1$ to $50$. How many times does the digit $3$ appear across all the page numbers?',
    answer: '$15$',
    acceptedAnswers: ['15'],
    unit: 'times',
    answerHint: 'Enter a whole number',
    solution:
      'In the ones place, $3$ appears in $3, 13, 23, 33, 43$ ($5$ times). In the tens place, $3$ appears in $30$ through $39$ ($10$ times). Total: $5 + 10 = 15$ times.',
  },
  {
    id: 'A-NT-13',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Intermediate',
    prompt:
      'How many whole numbers from $1$ to $75$ (inclusive) are divisible by $5$ but not divisible by $3$?',
    answer: '$10$',
    acceptedAnswers: ['10'],
    answerHint: 'Enter a whole number',
    solution:
      'There are $75 \\div 5 = 15$ multiples of $5$ from $1$ to $75$. Numbers divisible by both $5$ and $3$ are multiples of $15$: $15, 30, 45, 60, 75$ ($5$ numbers). Subtracting leaves $15 - 5 = 10$.',
  },
  {
    id: 'A-NT-14',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Intermediate',
    prompt:
      'A jar holds fewer than $50$ candies. Whether the candies are packed into bags of $5$ or into bags of $6$, there are always $2$ candies left over. What is the largest possible number of candies in the jar?',
    answer: '$32$',
    acceptedAnswers: ['32'],
    answerHint: 'Enter a whole number',
    solution:
      'Removing the $2$ leftover candies leaves a multiple of both $5$ and $6$, which must be a multiple of $30$. The only nonzero multiple of $30$ below $50$ is $30$, so the largest count is $30 + 2 = 32$.',
  },
  {
    id: 'A-NT-15',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Intermediate',
    prompt:
      'Find the largest three digit whole number that is even, has three different digits, and has a digit sum of $20$.',
    answer: '$974$',
    acceptedAnswers: ['974'],
    answerHint: 'Enter a three digit whole number',
    solution:
      'To maximize the number, set the hundreds digit to $9$, so the tens and ones digits add to $11$. Trying tens digit $8$ gives ones digit $3$ (odd). Trying tens digit $7$ gives ones digit $4$ (even and distinct from $9$ and $7$), yielding $974$.',
  },
  {
    id: 'A-NT-16',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Intermediate',
    prompt:
      'How many whole numbers from $1$ to $100$ (inclusive) are divisible by both $4$ and $6$?',
    answer: '$8$',
    acceptedAnswers: ['8'],
    answerHint: 'Enter a whole number',
    solution:
      'A number divisible by both $4$ and $6$ must be a multiple of $12$. Listing them up to $100$: $12, 24, 36, 48, 60, 72, 84, 96$, which is $8$ numbers.',
  },
  {
    id: 'A-NT-17',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Two whole numbers multiply to $60$ and add up to $17$. What is the difference between the larger number and the smaller number?',
    answer: '$7$',
    acceptedAnswers: ['7'],
    answerHint: 'Enter a whole number',
    solution:
      'List the factor pairs of $60$: $(1, 60), (2, 30), (3, 20), (4, 15), (5, 12), (6, 10)$. The pair summing to $17$ is $5$ and $12$, whose difference is $12 - 5 = 7$.',
  },
  {
    id: 'A-NT-18',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'At a school tower, Bell A rings every $6$ minutes and Bell B rings every $9$ minutes. Both bells ring together at $8:00$. Including both $8:00$ and $9:30$, how many times do the two bells ring together from $8:00$ to $9:30$?',
    answer: '$6$',
    acceptedAnswers: ['6'],
    unit: 'times',
    answerHint: 'Enter a whole number',
    solution:
      'The bells ring together every $\\operatorname{lcm}(6, 9) = 18$ minutes. Between $8:00$ and $9:30$ there are $90$ minutes, so they ring together at $0, 18, 36, 54, 72,$ and $90$ minutes past $8:00$ ($6$ times).',
  },
  {
    id: 'A-NT-19',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'When a whole number is divided by $9$, the quotient is $6$ and there is a nonzero remainder. What is the largest possible value of this whole number?',
    answer: '$62$',
    acceptedAnswers: ['62'],
    answerHint: 'Enter a whole number',
    solution:
      'When dividing by $9$, the largest possible remainder is $8$. Therefore the largest possible whole number is $9 \\times 6 + 8 = 62$.',
  },
  {
    id: 'A-NT-20',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Using each of the six digits $1,\\ 2,\\ 3,\\ 4,\\ 5,\\ 6$ exactly once, form two three digit whole numbers. What is the smallest possible difference between the larger number and the smaller number?',
    answer: '$47$',
    acceptedAnswers: ['47'],
    answerHint: 'Enter a whole number',
    solution:
      'To minimize the difference, choose consecutive hundreds digits, place the smallest remaining digits ($1, 2$) in the larger number, and place the largest remaining digits ($6, 5$) in the smaller number: $412 - 365 = 47$ (also achieved by $312 - 265 = 47$).',
  },

  // Geometry (10: 1 Foundation, 4 Intermediate, 5 Challenge)
  {
    id: 'A-GE-11',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Foundation',
    prompt:
      'A rectangle has length $11\\text{ cm}$ and width $6\\text{ cm}$. What is its perimeter in $\\text{cm}$?',
    answer: '$34\\text{ cm}$',
    acceptedAnswers: ['34'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'Add all four sides: $11 + 6 + 11 + 6 = 2 \\times (11 + 6) = 34\\text{ cm}$.',
  },
  {
    id: 'A-GE-12',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'Four identical squares are placed edge to edge in a single straight row to form a rectangle of perimeter $40\\text{ cm}$. What is the area of this rectangle in $\\text{cm}^2$?',
    answer: '$64\\text{ cm}^2$',
    acceptedAnswers: ['64'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'The outer perimeter consists of $4 + 4 + 1 + 1 = 10$ square edges, so each square has side length $40 \\div 10 = 4\\text{ cm}$. Each square has area $4 \\times 4 = 16\\text{ cm}^2$, so all $4$ squares have total area $4 \\times 16 = 64\\text{ cm}^2$.',
    diagramId: 'paperA_four_squares_row',
  },
  {
    id: 'A-GE-13',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'A square has an area of $49\\text{ cm}^2$. What is the perimeter of the square in $\\text{cm}$?',
    answer: '$28\\text{ cm}$',
    acceptedAnswers: ['28'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'Since $7 \\times 7 = 49$, each side of the square measures $7\\text{ cm}$. Its perimeter is $4 \\times 7 = 28\\text{ cm}$.',
  },
  {
    id: 'A-GE-14',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'A rectangle has length equal to $3$ times its width, and its perimeter is $48\\text{ cm}$. What is the area of the rectangle in $\\text{cm}^2$?',
    answer: '$108\\text{ cm}^2$',
    acceptedAnswers: ['108'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'The perimeter equals $3 + 1 + 3 + 1 = 8$ widths, so the width is $48 \\div 8 = 6\\text{ cm}$ and the length is $3 \\times 6 = 18\\text{ cm}$. The area is $18 \\times 6 = 108\\text{ cm}^2$.',
    diagramId: 'paperA_rect_3to1',
  },
  {
    id: 'A-GE-15',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'A rectangle has positive whole number side lengths and a perimeter of $20\\text{ cm}$. What is the largest possible area of this rectangle in $\\text{cm}^2$?',
    answer: '$25\\text{ cm}^2$',
    acceptedAnswers: ['25'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'The length and width must add to $20 \\div 2 = 10\\text{ cm}$. Testing pairs $(9, 1), (8, 2), (7, 3), (6, 4), (5, 5)$ gives areas $9, 16, 21, 24, 25\\text{ cm}^2$. The largest possible area is $25\\text{ cm}^2$.',
  },
  {
    id: 'A-GE-16',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'A square of perimeter $48\\text{ cm}$ is cut into $4$ identical rectangles by $3$ parallel straight cuts. What is the perimeter of one of these smaller rectangles in $\\text{cm}$?',
    answer: '$30\\text{ cm}$',
    acceptedAnswers: ['30'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'The square has side length $48 \\div 4 = 12\\text{ cm}$. Cutting it into $4$ equal strips creates rectangles of dimensions $12\\text{ cm} \\times 3\\text{ cm}$, each with perimeter $2 \\times (12 + 3) = 30\\text{ cm}$.',
    diagramId: 'paperA_square_4strips',
  },
  {
    id: 'A-GE-17',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'Two squares of side length $9\\text{ cm}$ overlap on a table so that their shared region is a $3\\text{ cm} \\times 3\\text{ cm}$ square. What is the total area covered by the two squares combined in $\\text{cm}^2$?',
    answer: '$153\\text{ cm}^2$',
    acceptedAnswers: ['153'],
    unit: 'cm²',
    answerHint: 'Enter a whole number',
    solution:
      'Each square has area $9 \\times 9 = 81\\text{ cm}^2$, and the overlap has area $3 \\times 3 = 9\\text{ cm}^2$. Subtracting the double counted overlap gives $81 + 81 - 9 = 153\\text{ cm}^2$.',
    diagramId: 'paperA_overlap_9x9',
  },
  {
    id: 'A-GE-18',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'An L shape is formed by cutting a $4\\text{ cm} \\times 3\\text{ cm}$ rectangle out of one corner of a $10\\text{ cm} \\times 8\\text{ cm}$ rectangle. What is the perimeter of the resulting L shape in $\\text{cm}$?',
    answer: '$36\\text{ cm}$',
    acceptedAnswers: ['36'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'Push the two inner cut edges outward to the missing corner: the perimeter equals the full outer rectangle perimeter, $2 \\times (10 + 8) = 36\\text{ cm}$.',
    diagramId: 'paperA_l_cutout_10x8',
  },
  {
    id: 'A-GE-19',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'A solid $3 \\times 3 \\times 3$ cube is built from $27$ unit cubes, and its entire outer surface is painted blue. How many of the unit cubes have blue paint on exactly $3$ faces?',
    answer: '$8$',
    acceptedAnswers: ['8'],
    unit: 'cubes',
    answerHint: 'Enter a whole number',
    solution:
      'Only the unit cubes sitting at the corners of the $3 \\times 3 \\times 3$ cube have $3$ faces exposed on the outside. A cube has $8$ corners, so there are $8$ such unit cubes.',
    diagramId: 'paperA_cube_3x3_painted',
  },
  {
    id: 'A-GE-20',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'A solid $3 \\times 3 \\times 3$ cube is built from $27$ unit cubes. All $4$ corner unit cubes on the top layer are removed. How many unit cubes remain?',
    answer: '$23$',
    acceptedAnswers: ['23'],
    unit: 'cubes',
    answerHint: 'Enter a whole number',
    solution:
      'The solid starts with $3 \\times 3 \\times 3 = 27$ unit cubes. Removing the $4$ top corners leaves $27 - 4 = 23$ unit cubes.',
    diagramId: 'paperA_cube_3x3_4corners',
  },

  // Combinatorics (10: 1 Foundation, 4 Intermediate, 5 Challenge)
  {
    id: 'A-CO-11',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Foundation',
    prompt:
      'How many different two digit whole numbers can be formed using the digits $1,\\ 3,\\ 5,\\ 7$ if no digit may be repeated?',
    answer: '$12$',
    acceptedAnswers: ['12'],
    answerHint: 'Enter a whole number',
    solution:
      'There are $4$ choices for the tens digit and $3$ remaining choices for the ones digit, giving $4 \\times 3 = 12$ numbers.',
  },
  {
    id: 'A-CO-12',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'How many different ways can you make a total of $12$ cents using any number of $1$ cent, $2$ cent, and $5$ cent coins (order does not matter)?',
    answer: '$13$',
    acceptedAnswers: ['13'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'Split by the number of $5$ cent coins: with two $5$s ($2$ cents left), $2$ ways ($0$ or $1$ two); with one $5$ ($7$ cents left), $4$ ways ($0, 1, 2,$ or $3$ twos); with zero $5$s ($12$ cents left), $7$ ways ($0$ through $6$ twos). Total: $2 + 4 + 7 = 13$ ways.',
  },
  {
    id: 'A-CO-13',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'How many ordered triples of positive whole numbers $(a,\\ b,\\ c)$ add up to $7$? (For example, $(1,\\ 2,\\ 4)$ and $(4,\\ 2,\\ 1)$ count as different triples.)',
    answer: '$15$',
    acceptedAnswers: ['15'],
    unit: 'triples',
    answerHint: 'Enter a whole number',
    solution:
      'Count by the first number $a$: if $a = 1$, $b + c = 6$ ($5$ pairs); $a = 2$ gives $4$ pairs; $a = 3$ gives $3$; $a = 4$ gives $2$; $a = 5$ gives $1$. Total: $5 + 4 + 3 + 2 + 1 = 15$ triples.',
  },
  {
    id: 'A-CO-14',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'A frog climbs a staircase of $6$ steps. On each jump, it can climb either $1$ step or $2$ steps. How many different ways can the frog reach the $6$th step?',
    answer: '$13$',
    acceptedAnswers: ['13'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'Build the count step by step: $1$ step ($1$ way), $2$ steps ($2$ ways), $3$ steps ($1 + 2 = 3$), $4$ steps ($2 + 3 = 5$), $5$ steps ($3 + 5 = 8$), and $6$ steps ($5 + 8 = 13$ ways).',
    diagramId: 'paperA_frog_stairs_6',
  },
  {
    id: 'A-CO-15',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'Seven friends meet at a camp table. Every friend shakes hands with every other friend exactly once. How many handshakes happen in total?',
    answer: '$21$',
    acceptedAnswers: ['21'],
    answerHint: 'Enter a whole number',
    solution:
      'The first friend shakes $6$ hands, the second shakes $5$ new hands, and so on: $6 + 5 + 4 + 3 + 2 + 1 = 21$ handshakes.',
  },
  {
    id: 'A-CO-16',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many three digit whole numbers strictly less than $400$ can be formed from the digits $1,\\ 2,\\ 3,\\ 4,\\ 5$ if each digit is used at most once?',
    answer: '$36$',
    acceptedAnswers: ['36'],
    answerHint: 'Enter a whole number',
    solution:
      'The hundreds digit must be $1, 2,$ or $3$ ($3$ choices). Then there are $4$ remaining digits for the tens place and $3$ for the ones place, giving $3 \\times 4 \\times 3 = 36$ numbers.',
  },
  {
    id: 'A-CO-17',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many different ways can the four letters $M,\\ A,\\ T,\\ H$ be arranged in a row so that $M$ is not in the first position?',
    answer: '$18$',
    acceptedAnswers: ['18'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'There are $3$ choices for the first letter ($A, T,$ or $H$), then $3$ choices for the second, $2$ for the third, and $1$ for the last: $3 \\times 3 \\times 2 \\times 1 = 18$ ways.',
  },
  {
    id: 'A-CO-18',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'Leo has $3$ caps (red, blue, yellow), $4$ shirts (green, white, black, gray), and $3$ pairs of shoes. He refuses to wear the red cap with the green shirt. How many valid outfits of one cap, one shirt, and one pair of shoes can he wear?',
    answer: '$33$',
    acceptedAnswers: ['33'],
    answerHint: 'Enter a whole number',
    solution:
      'Without restrictions there are $3 \\times 4 \\times 3 = 36$ outfits. The forbidden pairing (red cap + green shirt) occurs with any of the $3$ pairs of shoes ($3$ outfits). Subtracting gives $36 - 3 = 33$ outfits.',
  },
  {
    id: 'A-CO-19',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'A $3 \\times 3$ grid is made of $9$ unit squares. Counting squares of all sizes ($1 \\times 1$, $2 \\times 2$, and $3 \\times 3$), how many squares lie on the grid lines in total?',
    answer: '$14$',
    acceptedAnswers: ['14'],
    unit: 'squares',
    answerHint: 'Enter a whole number',
    solution:
      'Count by size: $3 \\times 3 = 9$ squares of size $1 \\times 1$, $2 \\times 2 = 4$ squares of size $2 \\times 2$, and $1$ square of size $3 \\times 3$. Total: $9 + 4 + 1 = 14$ squares.',
    diagramId: 'paperA_grid_3x3_squares',
  },
  {
    id: 'A-CO-20',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'On a coordinate grid, how many shortest paths connect $(0,\\ 0)$ to $(3,\\ 3)$ moving only $1$ unit right or $1$ unit up at each step, while passing through $(2,\\ 1)$?',
    answer: '$9$',
    acceptedAnswers: ['9'],
    unit: 'paths',
    answerHint: 'Enter a whole number',
    solution:
      'From $(0, 0)$ to $(2, 1)$ requires $2$ right moves and $1$ up move, which can be ordered in $3$ ways ($RRU, RUR, URR$). From $(2, 1)$ to $(3, 3)$ requires $1$ right move and $2$ up moves, also $3$ ways. Multiplying gives $3 \\times 3 = 9$ paths.',
    diagramId: 'paperA_grid_3x3_pass_2_1',
  },
];

import { PAPER_A_QUESTIONS } from './paperA.js';
import { PAPER_A_EXTRA_QUESTIONS } from './paperAExtra.js';
import { PAPER_B_QUESTIONS } from './paperB.js';
import { PAPER_B_EXTRA_QUESTIONS } from './paperBExtra.js';
import { PAPER_C_QUESTIONS } from './paperC.js';
import { PAPER_C_EXTRA_QUESTIONS } from './paperCExtra.js';
import { PAPER_D_QUESTIONS } from './paperD.js';
import { PAPER_D_EXTRA_QUESTIONS } from './paperDExtra.js';
import { PAPER_E_QUESTIONS } from './paperE.js';
import { PAPER_E_EXTRA_QUESTIONS } from './paperEExtra.js';
import { PAPER_F_QUESTIONS } from './paperF.js';
import { PAPER_F_EXTRA_QUESTIONS } from './paperFExtra.js';
import type { Question } from '../types.js';

export const QUESTION_BANK: Question[] = [
  ...PAPER_A_QUESTIONS,
  ...PAPER_A_EXTRA_QUESTIONS,
  ...PAPER_B_QUESTIONS,
  ...PAPER_B_EXTRA_QUESTIONS,
  ...PAPER_C_QUESTIONS,
  ...PAPER_C_EXTRA_QUESTIONS,
  ...PAPER_D_QUESTIONS,
  ...PAPER_D_EXTRA_QUESTIONS,
  ...PAPER_E_QUESTIONS,
  ...PAPER_E_EXTRA_QUESTIONS,
  ...PAPER_F_QUESTIONS,
  ...PAPER_F_EXTRA_QUESTIONS,
];

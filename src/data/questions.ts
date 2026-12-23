import { PAPER_A_QUESTIONS } from './paperA';
import { PAPER_A_EXTRA_QUESTIONS } from './paperAExtra';
import { PAPER_B_QUESTIONS } from './paperB';
import { PAPER_B_EXTRA_QUESTIONS } from './paperBExtra';
import { PAPER_C_QUESTIONS } from './paperC';
import { PAPER_C_EXTRA_QUESTIONS } from './paperCExtra';
import { PAPER_D_QUESTIONS } from './paperD';
import { PAPER_D_EXTRA_QUESTIONS } from './paperDExtra';
import { PAPER_E_QUESTIONS } from './paperE';
import { PAPER_E_EXTRA_QUESTIONS } from './paperEExtra';
import { PAPER_F_QUESTIONS } from './paperF';
import { PAPER_F_EXTRA_QUESTIONS } from './paperFExtra';
import type { Question } from '../types';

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

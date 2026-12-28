export type PaperCode = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

type DifficultyLevel = 'Foundation' | 'Intermediate' | 'Challenge';

export type DiagramId =
  | 'paperA_grid_avoid'
  | 'paperA_grid_pass'
  | 'paperA_cube_missing_corner'
  | 'paperA_cube_tunnel'
  | 'paperA_u_notch'
  | 'paperA_bisect_rect'
  | 'paperA_three_squares_row'
  | 'paperA_square_3x3'
  | 'paperA_rect_2to1'
  | 'paperA_area_24_rect'
  | 'paperA_square_5strips'
  | 'paperA_overlap_squares'
  | 'paperB_plus_shape'
  | 'paperB_u_cut_both'
  | 'paperB_four_rects'
  | 'paperB_cube_4x4_cutout'
  | 'paperB_cube_4x4_tunnels'
  | 'paperB_grid_avoid_two'
  | 'paperB_grid_pass_avoid'
  | 'paperB_grid_squares_4x4'
  | 'paperB_triangle_ext_angle'
  | 'paperB_parallel_zigzag'
  | 'paperB_venn_2set'
  | 'paperB_venn_only'
  | 'paperB_venn_3set'
  | 'paperB_split_rect_perim'
  | 'paperB_rotated_square'
  | 'paperB_bowtie_angles'
  | 'paperB_grid_4x4_diag'
  | 'paperC_shaded_square'
  | 'paperC_isosceles_chain'
  | 'paperC_semicircle_composite'
  | 'paperC_leaf_square'
  | 'paperC_semicircle_perim'
  | 'paperC_inscribed_circle'
  | 'paperC_quad_area_ratio'
  | 'paperC_extended_triangle'
  | 'paperC_magic_square'
  | 'paperC_rect_points'
  | 'paperC_grid_3x3_tri'
  | 'paperD_chord_circle'
  | 'paperD_right_triangle'
  | 'paperD_dodecagon'
  | 'paperD_similarity_square'
  | 'paperD_trapezoid_ratio'
  | 'paperD_circle_tangent_sector'
  | 'paperD_trig_right_tri'
  | 'paperD_square_equilateral'
  | 'paperD_cube_ant_path'
  | 'paperD_incenter_circle'
  | 'paperD_dyck_grid_5x5'
  | 'paperD_wheel_w6'
  | 'paperD_board_tiling_2x8'
  | 'paperD_decagon_quad'
  | 'paperE_cyclic_angle'
  | 'paperE_isosceles_trapezium'
  | 'paperE_rect_fold'
  | 'paperE_square_congruence'
  | 'paperE_trig_identity'
  | 'paperE_intersecting_circles'
  | 'paperE_triangle_similarity'
  | 'paperE_trig_quad'
  | 'paperF_pyramid_3d'
  | 'paperF_pyramid_height'
  | 'paperF_ptolemy_cyclic'
  | 'paperF_cyclic_perp'
  | 'paperF_secants_circle'
  | 'paperF_tangent_circles'
  | 'paperF_chord_tangent'
  | 'paperF_angle_bisector'
  | 'paperF_trig_tri'
  | 'paperF_circle_chords'
  | 'paperF_rook_board_6x6'
  | 'paperA_four_squares_row'
  | 'paperA_rect_3to1'
  | 'paperA_square_4strips'
  | 'paperA_overlap_9x9'
  | 'paperA_l_cutout_10x8'
  | 'paperA_cube_3x3_painted'
  | 'paperA_cube_3x3_4corners'
  | 'paperA_frog_stairs_6'
  | 'paperA_grid_3x3_squares'
  | 'paperA_grid_3x3_pass_2_1'
  | 'paperB_notch_18x12'
  | 'paperB_nested_squares_10'
  | 'paperB_six_squares_2x3'
  | 'paperB_transversal_52'
  | 'paperB_four_rects_12_18_20'
  | 'paperB_pinwheel_14_4'
  | 'paperB_cube_4x4_painted'
  | 'paperB_cube_4x4_corner_2x2'
  | 'paperB_grid_5x2'
  | 'paperB_grid_4x3_pass_2_1'
  | 'paperB_grid_4x3_avoid_2_2'
  | 'paperB_grid_3x4_rects'
  | 'paperC_square_mid_abm'
  | 'paperC_semicircle_14'
  | 'paperC_annulus_14_7'
  | 'paperC_iso_ade_40'
  | 'paperC_four_quarters_28'
  | 'paperC_inscribed_square_10'
  | 'paperC_quad_diag_15_25_40'
  | 'paperC_tri_ratio_2_3_mid'
  | 'paperC_parallel_5_6_pts'
  | 'paperD_right_alt_8_15'
  | 'paperD_coord_quad'
  | 'paperD_box_ant_4_5_7'
  | 'paperD_right_incircle_7_24'
  | 'paperD_trap_9_15'
  | 'paperD_chords_6_8_4'
  | 'paperD_parallel_6_4'
  | 'paperD_hex_circle_8'
  | 'paperD_dyck_4x4'
  | 'paperD_cycle_c4'
  | 'paperE_diam_tangent_28'
  | 'paperE_trap_incircle_6'
  | 'paperE_square_fold_16'
  | 'paperE_circles_10_17_21'
  | 'paperE_tri_de_2_3'
  | 'paperE_tangent_secant_12_10'
  | 'paperE_quad_120_90'
  | 'paperF_rect_pyramid_12_16_26'
  | 'paperF_tri_pyramid_13_14_15'
  | 'paperF_cyclic_65'
  | 'paperF_perp_chords_9_39_13'
  | 'paperF_three_tangent_circles'
  | 'paperF_bisector_14_21_25'
  | 'paperF_orthocenter_13_24'
  | 'paperF_mass_points_90'
  | 'paperF_iso_oi_40_48'
  | 'paperF_grid_6x4_avoid_two';

export interface Question {
  id: string;
  paper: PaperCode;
  topic: string;
  difficulty: DifficultyLevel;
  prompt: string;
  /** Display answer rendered with LaTeX (KaTeX) in the diagnostic report */
  answer: string;
  /** One or more accepted plain-text, fraction, or numeric equivalents for auto-grading */
  acceptedAnswers: string[];
  /** Optional unit label displayed beside the input box (e.g. "cm", "cm²", "°") */
  unit?: string;
  /** Optional short format guidance shown beneath the input */
  answerHint?: string;
  solution: string;
  diagramId?: DiagramId;
}

export interface PaperMeta {
  code: PaperCode;
  title: string;
  grades: string;
  questionCount: number;
  description: string;
  topics: {
    name: string;
    focusAdvice: string;
  }[];
}

export interface StudentRecord {
  email: string;
  name: string;
  paper: PaperCode;
  grade: string;
  cohort?: string;
}

export interface SavedSession {
  email: string;
  paper: PaperCode;
  questionIds: string[];
  answers: Record<string, string>;
  flaggedIds: string[];
  currentIndex: number;
  attempt?: number;
  elapsedSeconds?: number;
  questionTimes?: Record<string, number>;
}

export interface TopicDiagnostic {
  topic: string;
  correct: number;
  total: number;
  unanswered: number;
  accuracy: number;
  status: 'Mastered' | 'Developing' | 'Needs Focus';
  focusAdvice: string;
  avgSeconds?: number;
}

interface QuestionReviewItem {
  number: number;
  question: Question;
  studentAnswer: string;
  isCorrect: boolean;
  isFlagged: boolean;
  timeSpentSeconds?: number;
}

export interface DiagnosticReport {
  email: string;
  studentName: string;
  grade: string;
  paper: PaperCode;
  paperTitle: string;
  gradesBand: string;
  submittedAt: string;
  score: number;
  totalQuestions: number;
  accuracy: number;
  weakestTopics: TopicDiagnostic[];
  topicBreakdown: TopicDiagnostic[];
  reviewItems: QuestionReviewItem[];
  variantCode: string;
  durationSeconds?: number;
  avgSecondsPerQuestion?: number;
}

export interface RankingEntry {
  rank: number;
  censoredName: string;
  score: number;
  totalQuestions: number;
  isCurrentStudent: boolean;
}

export interface PaperRankingResponse {
  paper: PaperCode;
  totalParticipants: number;
  myRank: number | null;
  myScore: number | null;
  rankings: RankingEntry[];
}

export interface AdminTopicScore {
  topic: string;
  correct: number;
  total: number;
  accuracy: number;
}

export interface StoredDiagnosticPayload {
  questionIds: string[];
  answers: Record<string, string>;
  flaggedIds: string[];
  questionTimes: Record<string, number>;
  attempt: number;
  durationSeconds: number | null;
  submittedAt: string;
}

export interface AdminStudentResult {
  email: string;
  name: string;
  paper: PaperCode;
  grade: string;
  status: 'submitted' | 'pending';
  score: number | null;
  totalQuestions: number;
  accuracy: number | null;
  paperRank: number | null;
  paperParticipants: number;
  durationSeconds: number | null;
  attempts: number;
  updatedAt: string | null;
  topicScores: AdminTopicScore[] | null;
  hasFullDiagnostics: boolean;
}

export interface AdminPaperTopicAverage {
  topic: string;
  averageAccuracy: number;
  sampleCount: number;
}

export interface AdminPaperSummary {
  paper: PaperCode;
  title: string;
  grades: string;
  registeredCount: number;
  submittedCount: number;
  averageScore: number | null;
  averageAccuracy: number | null;
  highestScore: number | null;
  topicAverages: AdminPaperTopicAverage[];
}

export interface AdminDashboardResponse {
  generatedAt: string;
  totalRegistered: number;
  totalSubmitted: number;
  averageScore: number | null;
  averageAccuracy: number | null;
  averageDurationSeconds: number | null;
  paperSummaries: AdminPaperSummary[];
  students: AdminStudentResult[];
}

export interface AdminStudentDiagnosticResponse {
  email: string;
  name: string;
  paper: PaperCode;
  grade: string;
  score: number;
  totalQuestions: number;
  accuracy: number;
  paperRank: number | null;
  paperParticipants: number;
  durationSeconds: number | null;
  attempts: number;
  updatedAt: string;
  topicScores: AdminTopicScore[] | null;
  payload: StoredDiagnosticPayload | null;
}

export type AdminAuthMode = 'env' | 'claimed' | 'unclaimed';

export type AppView = 'portal' | 'briefing' | 'worksheet' | 'report' | 'admin';

// ============================================================
// Curriculum Data - Barrel Export
// All TVTC Diploma Programs
// ============================================================

// Types
export type {
  CourseCategory,
  AssessmentTool,
  CurriculumProgram,
  SemesterSummary,
  CourseModule,
  CourseReference,
  CurriculumCourse,
  CooperativeTraining,
  LabFacility,
  LabEquipment,
  CurriculumData,
} from './types';

// ─── INSA: إدارة أنظمة الشبكات ─────────────────────────
export {
  INSA_PROGRAM,
  INSA_COOPERATIVE_TRAINING,
  INSA_PROGRAM_REFERENCES,
  INSA_LABS,
} from './insa-program';

export {
  INSA_COURSES,
  getCoursesBySemester,
  getCoursesByCategory,
  getCourseByCode,
} from './insa-courses';

// ─── INET: تقنية شبكات الحاسب ──────────────────────────
export {
  INET_PROGRAM,
  INET_COOPERATIVE_TRAINING,
  INET_PROGRAM_REFERENCES,
  INET_LABS,
} from './inet-program';

export {
  INET_COURSES,
  getInetCoursesBySemester,
  getInetCoursesByCategory,
  getInetCourseByCode,
} from './inet-courses';

// ─── IPRG: تقنية البرمجة وتطوير الويب ──────────────────
export {
  IPRG_PROGRAM,
  IPRG_COOPERATIVE_TRAINING,
  IPRG_PROGRAM_REFERENCES,
  IPRG_LABS,
} from './iprg-program';

export {
  IPRG_COURSES,
  getIprgCoursesBySemester,
  getIprgCoursesByCategory,
  getIprgCourseByCode,
} from './iprg-courses';

// ─── NAMD: التطبيقات المكتبية وصيانة الحاسب ────────────
export {
  NAMD_PROGRAM,
  NAMD_COOPERATIVE_TRAINING,
  NAMD_PROGRAM_REFERENCES,
  NAMD_LABS,
} from './namd-program';

export {
  NAMD_COURSES,
  getNamdCoursesBySemester,
  getNamdCoursesByCategory,
  getNamdCourseByCode,
} from './namd-courses';

// ─── Assembled curriculum data ──────────────────────────
import type { CurriculumData } from './types';
import { INSA_PROGRAM, INSA_COOPERATIVE_TRAINING, INSA_PROGRAM_REFERENCES, INSA_LABS } from './insa-program';
import { INSA_COURSES } from './insa-courses';
import { INET_PROGRAM, INET_COOPERATIVE_TRAINING, INET_PROGRAM_REFERENCES, INET_LABS } from './inet-program';
import { INET_COURSES } from './inet-courses';
import { IPRG_PROGRAM, IPRG_COOPERATIVE_TRAINING, IPRG_PROGRAM_REFERENCES, IPRG_LABS } from './iprg-program';
import { IPRG_COURSES } from './iprg-courses';
import { NAMD_PROGRAM, NAMD_COOPERATIVE_TRAINING, NAMD_PROGRAM_REFERENCES, NAMD_LABS } from './namd-program';
import { NAMD_COURSES } from './namd-courses';

export const INSA_CURRICULUM: CurriculumData = {
  program: INSA_PROGRAM,
  courses: INSA_COURSES,
  cooperativeTraining: INSA_COOPERATIVE_TRAINING,
  labs: INSA_LABS,
  programReferences: INSA_PROGRAM_REFERENCES,
};

export const INET_CURRICULUM: CurriculumData = {
  program: INET_PROGRAM,
  courses: INET_COURSES,
  cooperativeTraining: INET_COOPERATIVE_TRAINING,
  labs: INET_LABS,
  programReferences: INET_PROGRAM_REFERENCES,
};

export const IPRG_CURRICULUM: CurriculumData = {
  program: IPRG_PROGRAM,
  courses: IPRG_COURSES,
  cooperativeTraining: IPRG_COOPERATIVE_TRAINING,
  labs: IPRG_LABS,
  programReferences: IPRG_PROGRAM_REFERENCES,
};

export const NAMD_CURRICULUM: CurriculumData = {
  program: NAMD_PROGRAM,
  courses: NAMD_COURSES,
  cooperativeTraining: NAMD_COOPERATIVE_TRAINING,
  labs: NAMD_LABS,
  programReferences: NAMD_PROGRAM_REFERENCES,
};

/** All available curricula keyed by program code */
export const ALL_CURRICULA: Record<string, CurriculumData> = {
  INSA: INSA_CURRICULUM,
  INET: INET_CURRICULUM,
  IPRG: IPRG_CURRICULUM,
  NAMD: NAMD_CURRICULUM,
};

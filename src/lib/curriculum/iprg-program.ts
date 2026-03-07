// ============================================================
// تقنية البرمجة وتطوير الويب - بيانات البرنامج
// Programming and Web Development Technology
// SASCED-P: 06130117 | SASCED-L: 554
// ============================================================

import type { CurriculumProgram, CooperativeTraining, CourseReference, LabFacility } from './types';

export const IPRG_PROGRAM: CurriculumProgram = {
  id: 'IPRG-DIPLOMA-SEMESTER',
  nameAr: 'تقنية البرمجة وتطوير الويب',
  nameEn: 'Programming and Web Development Technology',
  departmentNameAr: 'الحاسب وتقنية المعلومات',
  departmentNameEn: 'Computer and Information Technology',
  institutionId: 1,
  departmentId: 1,
  sasced_p: '06130117',
  sasced_l: '554',
  system: 'semester',
  systemAr: 'نصفي',
  durationSemesters: 5,
  totalTrainingHours: 1616,
  practicalTrainingHours: 280,
  grandTotalHours: 1896,
  totalCreditHours: 71,
  totalContactHoursWeekly: 101,
  totalLectureHours: 45,
  totalPracticalHours: 48,
  totalTutorialHours: 8,
  degree: 'دبلوم الكليات التقنية',
  degreeEn: 'Technical Colleges Diploma',
  year: '1446-2024',
  semesters: [
    { semester: 1, creditHours: 17, contactHours: 25, courseCount: 6 },
    { semester: 2, creditHours: 18, contactHours: 28, courseCount: 7 },
    { semester: 3, creditHours: 18, contactHours: 27, courseCount: 6 },
    { semester: 4, creditHours: 16, contactHours: 21, courseCount: 7 },
    { semester: 5, creditHours: 2,  contactHours: 0,  courseCount: 1 },
  ],
};

export const IPRG_COOPERATIVE_TRAINING: CooperativeTraining = {
  code: 'IPRG 299',
  nameAr: 'التدريب التعاوني',
  nameEn: 'Co-operative Training',
  semester: 5,
  creditHours: 2,
  totalHours: 280,
  durationWeeks: 16,
  hoursPerWeek: 18, // ~280/16
};

export const IPRG_PROGRAM_REFERENCES: CourseReference[] = [];

export const IPRG_LABS: LabFacility[] = [];

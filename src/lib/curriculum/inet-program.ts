// ============================================================
// تقنية شبكات الحاسب - بيانات البرنامج
// Computer Networks Technology
// SASCED-P: 06120104 | SASCED-L: 554
// ============================================================

import type { CurriculumProgram, CooperativeTraining, CourseReference, LabFacility } from './types';

export const INET_PROGRAM: CurriculumProgram = {
  id: 'INET-DIPLOMA-SEMESTER',
  nameAr: 'تقنية شبكات الحاسب',
  nameEn: 'Computer Networks Technology',
  departmentNameAr: 'الحاسب وتقنية المعلومات',
  departmentNameEn: 'Computer and Information Technology',
  institutionId: 1,
  departmentId: 2,
  sasced_p: '06120104',
  sasced_l: '554',
  system: 'semester',
  systemAr: 'نصفي',
  durationSemesters: 5,
  totalTrainingHours: 1568,
  practicalTrainingHours: 280,
  grandTotalHours: 1848,
  totalCreditHours: 71,
  totalContactHoursWeekly: 98,
  totalLectureHours: 46,
  totalPracticalHours: 46,
  totalTutorialHours: 6,
  degree: 'دبلوم الكليات التقنية',
  degreeEn: 'Technical Colleges Diploma',
  year: '1446-2024',
  semesters: [
    { semester: 1, creditHours: 18, contactHours: 26, courseCount: 6 },
    { semester: 2, creditHours: 17, contactHours: 24, courseCount: 6 },
    { semester: 3, creditHours: 18, contactHours: 26, courseCount: 6 },
    { semester: 4, creditHours: 16, contactHours: 22, courseCount: 7 },
    { semester: 5, creditHours: 2,  contactHours: 0,  courseCount: 1 },
  ],
};

export const INET_COOPERATIVE_TRAINING: CooperativeTraining = {
  code: 'INET 299',
  nameAr: 'التدريب التعاوني',
  nameEn: 'Co-operative Training',
  semester: 5,
  creditHours: 2,
  totalHours: 280,
  durationWeeks: 16,
  hoursPerWeek: 18, // ~280/16
};

// Abbreviated PDF (7 pages) - no reference data available
// Full document contains references on page 115
export const INET_PROGRAM_REFERENCES: CourseReference[] = [];

// Abbreviated PDF (7 pages) - no lab data available
// Full document contains lab specifications on pages 108-111
export const INET_LABS: LabFacility[] = [];

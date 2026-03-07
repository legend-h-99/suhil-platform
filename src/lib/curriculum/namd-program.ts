// ============================================================
// تقنية التطبيقات المكتبية وصيانة الحاسب للمعوقين سمعياً - بيانات البرنامج
// Office Applications and Computer Maintenance Technology for Hearing Impaired
// SASCED-P: 06110101 | SASCED-L: 554
// ============================================================

import type { CurriculumProgram, CooperativeTraining, CourseReference, LabFacility } from './types';

export const NAMD_PROGRAM: CurriculumProgram = {
  id: 'NAMD-DIPLOMA-SEMESTER',
  nameAr: 'تقنية التطبيقات المكتبية وصيانة الحاسب للمعوقين سمعياً',
  nameEn: 'Office Applications and Computer Maintenance Technology for Hearing Impaired',
  departmentNameAr: 'العلوم الإدارية',
  departmentNameEn: 'Administrative Sciences',
  institutionId: 1,
  departmentId: 3,
  sasced_p: '06110101',
  sasced_l: '554',
  system: 'semester',
  systemAr: 'نصفي',
  durationSemesters: 5,
  totalTrainingHours: 1536,
  practicalTrainingHours: 280,
  grandTotalHours: 1816,
  totalCreditHours: 60,
  totalContactHoursWeekly: 96,
  totalLectureHours: 26,
  totalPracticalHours: 64,
  totalTutorialHours: 6,
  degree: 'دبلوم الكليات التقنية',
  degreeEn: 'Technical Colleges Diploma',
  year: '1446-2024',
  semesters: [
    { semester: 1, creditHours: 15, contactHours: 23, courseCount: 7 },
    { semester: 2, creditHours: 15, contactHours: 25, courseCount: 6 },
    { semester: 3, creditHours: 15, contactHours: 25, courseCount: 6 },
    { semester: 4, creditHours: 13, contactHours: 23, courseCount: 6 },
    { semester: 5, creditHours: 2,  contactHours: 0,  courseCount: 1 },
  ],
};

export const NAMD_COOPERATIVE_TRAINING: CooperativeTraining = {
  code: 'NAMD 299',
  nameAr: 'التدريب التعاوني',
  nameEn: 'Co-operative Training',
  semester: 5,
  creditHours: 2,
  totalHours: 280,
  durationWeeks: 16,
  hoursPerWeek: 18,
};

// References not available in abbreviated PDF (full document pages needed)
export const NAMD_PROGRAM_REFERENCES: CourseReference[] = [];

// Labs not available in abbreviated PDF (full document contains: معمل حاسب آلي، معمل التقنيات المكتبية والسكرتارية، ورشة الصيانة)
export const NAMD_LABS: LabFacility[] = [];

// ============================================================
// Curriculum Data Types
// TVTC (Technical and Vocational Training Corporation)
// ============================================================

export type CourseCategory = 'general' | 'shared' | 'specialty';

export type AssessmentTool =
  | 'oral_tests'           // الاختبارات والأعمال الشفهية
  | 'written_tests'        // الاختبارات والأعمال التحريرية
  | 'practical_performance' // الأداء العملي
  ;

export interface CurriculumProgram {
  id: string;
  nameAr: string;
  nameEn: string;
  departmentNameAr: string;
  departmentNameEn: string;
  institutionId: number;
  departmentId: number;
  sasced_p: string;
  sasced_l: string;
  system: 'semester' | 'trimester';
  systemAr: string;
  durationSemesters: number;
  totalTrainingHours: number;
  practicalTrainingHours: number;
  grandTotalHours: number;
  totalCreditHours: number;
  totalContactHoursWeekly: number;
  totalLectureHours: number;
  totalPracticalHours: number;
  totalTutorialHours: number;
  degree: string;
  degreeEn: string;
  year: string;
  semesters: SemesterSummary[];
}

export interface SemesterSummary {
  semester: number;
  creditHours: number;
  contactHours: number;
  courseCount: number;
}

export interface CourseModule {
  order: number;
  nameAr: string;
  hours: number;
  topics: string[];
  referenceInfo?: string; // e.g. "Module 1: ... (pages: 1-2 to 1-18)"
}

export interface CourseReference {
  title: string;
  productNumber?: string;
  partNumber?: string;
  released?: string;
  publisher?: string;
}

export interface CurriculumCourse {
  code: string;
  codeAr: string;          // e.g. "121 نشبك"
  nameAr: string;
  nameEn: string;
  category: CourseCategory;
  semester: number;
  creditHours: number;
  lectureHours: number;
  practicalHours: number;
  tutorialHours: number;
  contactHoursPerWeek: number;
  totalTrainingHours: number;
  prerequisiteCode: string | null;
  prerequisiteCodeAr: string | null;
  descriptionAr: string | null;
  generalObjectiveAr: string | null;
  detailedObjectives: string[];
  modules: CourseModule[];
  references: CourseReference[];
  assessmentTools: AssessmentTool[];
  safetyProcedures: string[];
}

export interface CooperativeTraining {
  code: string;
  nameAr: string;
  nameEn: string;
  semester: number;
  creditHours: number;
  totalHours: number;
  durationWeeks: number;
  hoursPerWeek: number;
}

export interface LabFacility {
  id: number;
  nameAr: string;
  capacity: number;
  humanResources: string;
  relatedCourses: string[]; // course codes
  equipment: LabEquipment[];
}

export interface LabEquipment {
  nameAr: string;
  quantity: number;
}

export interface CurriculumData {
  program: CurriculumProgram;
  courses: CurriculumCourse[];
  cooperativeTraining: CooperativeTraining;
  labs: LabFacility[];
  programReferences: CourseReference[];
}

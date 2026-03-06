/**
 * Demo user accounts matching the Category A TVTC College organizational chart.
 * هيكل كلية فئة (أ) — المؤسسة العامة للتدريب التقني والمهني
 *
 * Hierarchy:
 *   عميد الكلية
 *   ├── وكيل شؤون المتدربين (القبول، الإرشاد، الأنشطة، التعاوني، التنسيق الوظيفي)
 *   ├── وكيل شؤون المدربين / وكالة التدريب (الأقسام التدريبية، المناهج)
 *   ├── وكيل الجودة (الشؤون المالية + الشؤون الإدارية)
 *   ├── أمانة مجلس الكلية
 *   └── الخدمات المساندة والأمن والسلامة (مباشرة تحت العميد)
 */

export interface DemoUser {
  id: string;
  email: string;
  password: string;
  name_ar: string;
  name_en: string;
  role_key: string;
  role_ar: string;
  role_en: string;
  department_ar: string;
  department_en: string;
  permissions: string[];
  avatar_initials: string;
}

export const DEMO_USERS: DemoUser[] = [
  // ─── قيادة الكلية ────────────────────────────────────
  {
    id: "u-001",
    email: "dean@suhil2.sa",
    password: "demo123",
    name_ar: "د. عبدالله الشمري",
    name_en: "Dr. Abdullah Al-Shamri",
    role_key: "college_dean",
    role_ar: "عميد الكلية",
    role_en: "College Dean",
    department_ar: "مكتب العميد",
    department_en: "Dean's Office",
    permissions: [
      "view_all", "manage_governance", "approve_budget", "manage_plans",
      "manage_staff", "view_reports", "manage_quality", "manage_admissions",
      "approve_scrap_sale", "approve_direct_insurance", "manage_councils",
      "manage_services", "manage_security", "manage_safety",
    ],
    avatar_initials: "عش",
  },
  {
    id: "u-002",
    email: "vdean-trainees@suhil2.sa",
    password: "demo123",
    name_ar: "أ. فهد العتيبي",
    name_en: "Fahd Al-Otaibi",
    role_key: "vice_dean_trainees",
    role_ar: "وكيل شؤون المتدربين",
    role_en: "Vice Dean of Trainee Affairs",
    department_ar: "وكالة شؤون المتدربين",
    department_en: "Trainee Affairs",
    permissions: [
      "manage_admissions", "view_trainees", "manage_registration",
      "manage_counseling", "manage_activities", "manage_coop",
      "manage_employment_coordination", "approve_leave", "view_reports",
    ],
    avatar_initials: "فع",
  },
  {
    id: "u-003",
    email: "vdean-training@suhil2.sa",
    password: "demo123",
    name_ar: "م. عبدالعزيز الشهري",
    name_en: "Eng. Abdulaziz Al-Shahri",
    role_key: "vice_dean_training",
    role_ar: "وكيل شؤون المدربين",
    role_en: "Vice Dean of Training Affairs",
    department_ar: "وكالة شؤون المدربين (وكالة التدريب)",
    department_en: "Training Affairs (Trainers Agency)",
    permissions: [
      "view_training", "manage_departments", "manage_schedules",
      "manage_curricula", "nominate_heads", "manage_trainers",
      "approve_leave", "view_reports",
    ],
    avatar_initials: "عش",
  },
  {
    id: "u-004",
    email: "vdean-quality@suhil2.sa",
    password: "demo123",
    name_ar: "د. سارة المطيري",
    name_en: "Dr. Sarah Al-Mutairi",
    role_key: "vice_dean_quality",
    role_ar: "وكيل الجودة",
    role_en: "Vice Dean of Quality",
    department_ar: "وكالة الجودة",
    department_en: "Quality Agency",
    permissions: [
      "view_quality", "manage_standards", "manage_assessments",
      "manage_research", "view_reports", "submit_accreditation",
      "view_finance", "manage_budget", "manage_purchases",
      "manage_staff", "manage_admin", "view_all",
    ],
    avatar_initials: "سم",
  },
  {
    id: "u-005",
    email: "secretary@suhil2.sa",
    password: "demo123",
    name_ar: "أ. سلطان الغامدي",
    name_en: "Sultan Al-Ghamdi",
    role_key: "council_secretary",
    role_ar: "أمين مجلس الكلية",
    role_en: "College Council Secretary",
    department_ar: "أمانة مجلس الكلية",
    department_en: "College Council Secretariat",
    permissions: [
      "manage_councils", "manage_meetings", "manage_decisions",
      "view_governance", "view_reports", "manage_correspondence",
    ],
    avatar_initials: "سغ",
  },
  // ─── الأقسام التدريبية ───────────────────────────────
  {
    id: "u-006",
    email: "hod-it@suhil2.sa",
    password: "demo123",
    name_ar: "م. خالد القحطاني",
    name_en: "Khalid Al-Qahtani",
    role_key: "department_head",
    role_ar: "رئيس قسم تقنية الحاسب",
    role_en: "Head of Computer Technology Dept.",
    department_ar: "قسم تقنية الحاسب",
    department_en: "Computer Technology Dept.",
    permissions: [
      "view_department", "manage_department_tasks", "view_trainees",
      "submit_plans", "submit_leave", "view_schedule", "manage_trainers",
    ],
    avatar_initials: "خق",
  },
  {
    id: "u-007",
    email: "trainer@suhil2.sa",
    password: "demo123",
    name_ar: "أ. محمد الدوسري",
    name_en: "Mohammed Al-Dosari",
    role_key: "trainer",
    role_ar: "عضو هيئة تدريب",
    role_en: "Training Staff Member",
    department_ar: "قسم تقنية الحاسب",
    department_en: "Computer Technology Dept.",
    permissions: [
      "view_own_schedule", "submit_leave", "view_trainees",
      "submit_grades", "view_own_tasks",
    ],
    avatar_initials: "مد",
  },
  // ─── تحت وكالة الجودة ────────────────────────────────
  {
    id: "u-008",
    email: "finance@suhil2.sa",
    password: "demo123",
    name_ar: "أ. نورة الحربي",
    name_en: "Noura Al-Harbi",
    role_key: "finance_head",
    role_ar: "رئيسة قسم الشؤون المالية",
    role_en: "Head of Finance Department",
    department_ar: "قسم الشؤون المالية",
    department_en: "Finance Department",
    permissions: [
      "view_finance", "manage_transactions", "manage_purchases",
      "view_budget", "manage_warehouse", "submit_reports",
      "manage_cashier", "manage_accountant",
    ],
    avatar_initials: "نح",
  },
  // ─── تحت وكالة شؤون المتدربين ────────────────────────
  {
    id: "u-009",
    email: "registrar@suhil2.sa",
    password: "demo123",
    name_ar: "أ. يوسف العمري",
    name_en: "Yousef Al-Amri",
    role_key: "registrar",
    role_ar: "رئيس قسم القبول والتسجيل",
    role_en: "Head of Admissions & Registration",
    department_ar: "قسم القبول والتسجيل",
    department_en: "Admissions & Registration",
    permissions: [
      "manage_admissions", "manage_registration", "view_trainees",
      "manage_records", "view_reports", "manage_certificates",
    ],
    avatar_initials: "يع",
  },
];

export function findDemoUser(email: string, password: string): DemoUser | null {
  return DEMO_USERS.find((u) => u.email === email && u.password === password) ?? null;
}

export function getDemoUserById(id: string): DemoUser | null {
  return DEMO_USERS.find((u) => u.id === id) ?? null;
}

/**
 * Demo user accounts with different roles for testing.
 * Each user has a role, permissions, and profile data.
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
    ],
    avatar_initials: "عش",
  },
  {
    id: "u-002",
    email: "vdean-training@suhil2.sa",
    password: "demo123",
    name_ar: "أ. فهد العتيبي",
    name_en: "Fahd Al-Otaibi",
    role_key: "vice_dean_training",
    role_ar: "وكيل التدريب",
    role_en: "Vice Dean of Training",
    department_ar: "وكالة التدريب",
    department_en: "Training Affairs",
    permissions: [
      "view_training", "manage_schedules", "manage_admissions",
      "view_trainees", "manage_coop", "approve_leave", "view_reports",
    ],
    avatar_initials: "فع",
  },
  {
    id: "u-003",
    email: "vdean-admin@suhil2.sa",
    password: "demo123",
    name_ar: "أ. سلطان الغامدي",
    name_en: "Sultan Al-Ghamdi",
    role_key: "vice_dean_admin",
    role_ar: "وكيل الشؤون الإدارية والمالية",
    role_en: "Vice Dean of Admin & Finance",
    department_ar: "الشؤون الإدارية والمالية",
    department_en: "Admin & Finance",
    permissions: [
      "view_finance", "manage_budget", "manage_purchases", "manage_warehouse",
      "manage_staff", "manage_services", "approve_maintenance", "view_reports",
    ],
    avatar_initials: "سغ",
  },
  {
    id: "u-004",
    email: "hod-it@suhil2.sa",
    password: "demo123",
    name_ar: "م. خالد القحطاني",
    name_en: "Khalid Al-Qahtani",
    role_key: "department_head",
    role_ar: "رئيس قسم تقنية المعلومات",
    role_en: "Head of IT Department",
    department_ar: "قسم تقنية المعلومات",
    department_en: "IT Department",
    permissions: [
      "view_department", "manage_department_tasks", "view_trainees",
      "submit_plans", "submit_leave", "view_schedule",
    ],
    avatar_initials: "خق",
  },
  {
    id: "u-005",
    email: "trainer@suhil2.sa",
    password: "demo123",
    name_ar: "أ. محمد الدوسري",
    name_en: "Mohammed Al-Dosari",
    role_key: "trainer",
    role_ar: "مدرب",
    role_en: "Trainer",
    department_ar: "قسم تقنية المعلومات",
    department_en: "IT Department",
    permissions: [
      "view_own_schedule", "submit_leave", "view_trainees",
      "submit_grades", "view_own_tasks",
    ],
    avatar_initials: "مد",
  },
  {
    id: "u-006",
    email: "finance@suhil2.sa",
    password: "demo123",
    name_ar: "أ. نورة الحربي",
    name_en: "Noura Al-Harbi",
    role_key: "finance_officer",
    role_ar: "مسؤولة مالية",
    role_en: "Finance Officer",
    department_ar: "الشؤون المالية",
    department_en: "Finance Department",
    permissions: [
      "view_finance", "manage_transactions", "manage_purchases",
      "view_budget", "manage_warehouse", "submit_reports",
    ],
    avatar_initials: "نح",
  },
  {
    id: "u-007",
    email: "quality@suhil2.sa",
    password: "demo123",
    name_ar: "د. سارة المطيري",
    name_en: "Dr. Sarah Al-Mutairi",
    role_key: "quality_manager",
    role_ar: "مديرة الجودة",
    role_en: "Quality Manager",
    department_ar: "وحدة الجودة والاعتماد",
    department_en: "Quality & Accreditation",
    permissions: [
      "view_quality", "manage_standards", "manage_assessments",
      "manage_research", "view_reports", "submit_accreditation",
    ],
    avatar_initials: "سم",
  },
];

export function findDemoUser(email: string, password: string): DemoUser | null {
  return DEMO_USERS.find((u) => u.email === email && u.password === password) ?? null;
}

export function getDemoUserById(id: string): DemoUser | null {
  return DEMO_USERS.find((u) => u.id === id) ?? null;
}

/**
 * Mock data for all modules — used for demo/preview mode.
 * Comprehensive dataset for سهيل ٢ (Suhil 2) platform.
 */

// ─── Departments (أقسام تدريبية) ────────────────────────
export const MOCK_DEPARTMENTS = [
  { id: "dept-1", name_ar: "قسم تقنية المعلومات", name_en: "Information Technology Dept.", head_ar: "م. خالد القحطاني", head_en: "Eng. Khalid Al-Qahtani", trainers: 8, trainees: 210, specializations: 3, status: "active" },
  { id: "dept-2", name_ar: "قسم الشبكات وأمن المعلومات", name_en: "Networks & Cybersecurity Dept.", head_ar: "م. عبدالعزيز الشهري", head_en: "Eng. Abdulaziz Al-Shahri", trainers: 6, trainees: 145, specializations: 2, status: "active" },
  { id: "dept-3", name_ar: "قسم العلوم الإدارية", name_en: "Administrative Sciences Dept.", head_ar: "أ. سلطان الغامدي", head_en: "Sultan Al-Ghamdi", trainers: 5, trainees: 180, specializations: 3, status: "active" },
  { id: "dept-4", name_ar: "قسم التقنية الكهربائية", name_en: "Electrical Technology Dept.", head_ar: "م. فهد الحربي", head_en: "Eng. Fahd Al-Harbi", trainers: 4, trainees: 95, specializations: 2, status: "active" },
  { id: "dept-5", name_ar: "قسم التقنية الميكانيكية", name_en: "Mechanical Technology Dept.", head_ar: "م. ناصر العتيبي", head_en: "Eng. Nasser Al-Otaibi", trainers: 4, trainees: 88, specializations: 2, status: "active" },
  { id: "dept-6", name_ar: "قسم العلوم الأساسية", name_en: "Basic Sciences Dept.", head_ar: "د. أحمد المنصور", head_en: "Dr. Ahmed Al-Mansour", trainers: 6, trainees: 0, specializations: 0, status: "active" },
];

// ─── Specializations (تخصصات) ───────────────────────────
export const MOCK_SPECIALIZATIONS = [
  { id: "sp-1", code: "IT-SD", name_ar: "تطوير البرمجيات", name_en: "Software Development", dept_id: "dept-1", dept_ar: "قسم تقنية المعلومات", capacity: 60, enrolled: 52, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-2", code: "IT-DB", name_ar: "قواعد البيانات", name_en: "Database Administration", dept_id: "dept-1", dept_ar: "قسم تقنية المعلومات", capacity: 40, enrolled: 38, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-3", code: "IT-TS", name_ar: "الدعم الفني", name_en: "Technical Support", dept_id: "dept-1", dept_ar: "قسم تقنية المعلومات", capacity: 60, enrolled: 55, levels: 4, diploma: "دبلوم", status: "active" },
  { id: "sp-4", code: "NET-CS", name_ar: "أمن المعلومات", name_en: "Cybersecurity", dept_id: "dept-2", dept_ar: "قسم الشبكات وأمن المعلومات", capacity: 40, enrolled: 40, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-5", code: "NET-NA", name_ar: "إدارة الشبكات", name_en: "Network Administration", dept_id: "dept-2", dept_ar: "قسم الشبكات وأمن المعلومات", capacity: 50, enrolled: 42, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-6", code: "ADM-OA", name_ar: "الإدارة المكتبية", name_en: "Office Administration", dept_id: "dept-3", dept_ar: "قسم العلوم الإدارية", capacity: 60, enrolled: 55, levels: 4, diploma: "دبلوم", status: "active" },
  { id: "sp-7", code: "ADM-AC", name_ar: "المحاسبة", name_en: "Accounting", dept_id: "dept-3", dept_ar: "قسم العلوم الإدارية", capacity: 50, enrolled: 48, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-8", code: "ADM-MK", name_ar: "التسويق", name_en: "Marketing", dept_id: "dept-3", dept_ar: "قسم العلوم الإدارية", capacity: 40, enrolled: 32, levels: 4, diploma: "دبلوم", status: "active" },
  { id: "sp-9", code: "ELC-PM", name_ar: "القوى الكهربائية", name_en: "Electrical Power", dept_id: "dept-4", dept_ar: "قسم التقنية الكهربائية", capacity: 40, enrolled: 38, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-10", code: "ELC-EC", name_ar: "الإلكترونيات", name_en: "Electronics", dept_id: "dept-4", dept_ar: "قسم التقنية الكهربائية", capacity: 35, enrolled: 28, levels: 5, diploma: "دبلوم", status: "active" },
  { id: "sp-11", code: "MEC-AC", name_ar: "التبريد والتكييف", name_en: "HVAC", dept_id: "dept-5", dept_ar: "قسم التقنية الميكانيكية", capacity: 35, enrolled: 30, levels: 4, diploma: "دبلوم", status: "active" },
  { id: "sp-12", code: "MEC-WD", name_ar: "اللحام والتشكيل", name_en: "Welding & Fabrication", dept_id: "dept-5", dept_ar: "قسم التقنية الميكانيكية", capacity: 30, enrolled: 22, levels: 4, diploma: "دبلوم", status: "active" },
];

// ─── Trainers/Instructors (مدربين) ──────────────────────
export const MOCK_TRAINERS = [
  { id: "tr-1", name_ar: "م. خالد القحطاني", name_en: "Eng. Khalid Al-Qahtani", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "تقنية المعلومات", specialization_ar: "تطوير البرمجيات", qualification: "ماجستير", courses: 4, rating: 4.8, status: "active" },
  { id: "tr-2", name_ar: "أ. محمد الدوسري", name_en: "Mohammed Al-Dosari", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "تقنية المعلومات", specialization_ar: "قواعد البيانات", qualification: "بكالوريوس", courses: 3, rating: 4.5, status: "active" },
  { id: "tr-3", name_ar: "م. عبدالعزيز الشهري", name_en: "Eng. Abdulaziz Al-Shahri", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "الشبكات وأمن المعلومات", specialization_ar: "أمن المعلومات", qualification: "ماجستير", courses: 3, rating: 4.9, status: "active" },
  { id: "tr-4", name_ar: "م. أحمد الزهراني", name_en: "Eng. Ahmed Al-Zahrani", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "الشبكات وأمن المعلومات", specialization_ar: "إدارة الشبكات", qualification: "بكالوريوس", courses: 5, rating: 4.3, status: "active" },
  { id: "tr-5", name_ar: "أ. سلطان الغامدي", name_en: "Sultan Al-Ghamdi", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "العلوم الإدارية", specialization_ar: "الإدارة المكتبية", qualification: "ماجستير", courses: 3, rating: 4.6, status: "active" },
  { id: "tr-6", name_ar: "أ. نورة الحربي", name_en: "Noura Al-Harbi", rank_ar: "مدربة", rank_en: "Trainer", dept_ar: "العلوم الإدارية", specialization_ar: "المحاسبة", qualification: "بكالوريوس", courses: 4, rating: 4.7, status: "active" },
  { id: "tr-7", name_ar: "أ. عبدالله الحربي", name_en: "Abdullah Al-Harbi", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "العلوم الإدارية", specialization_ar: "التسويق", qualification: "ماجستير", courses: 2, rating: 4.4, status: "active" },
  { id: "tr-8", name_ar: "م. فهد الحربي", name_en: "Eng. Fahd Al-Harbi", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "التقنية الكهربائية", specialization_ar: "القوى الكهربائية", qualification: "ماجستير", courses: 3, rating: 4.5, status: "active" },
  { id: "tr-9", name_ar: "م. ناصر العتيبي", name_en: "Eng. Nasser Al-Otaibi", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "التقنية الميكانيكية", specialization_ar: "التبريد والتكييف", qualification: "ماجستير", courses: 3, rating: 4.6, status: "active" },
  { id: "tr-10", name_ar: "م. سعد المطيري", name_en: "Eng. Saad Al-Mutairi", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "تقنية المعلومات", specialization_ar: "الدعم الفني", qualification: "بكالوريوس", courses: 5, rating: 4.2, status: "active" },
  { id: "tr-11", name_ar: "د. أحمد المنصور", name_en: "Dr. Ahmed Al-Mansour", rank_ar: "مدرب أول", rank_en: "Senior Trainer", dept_ar: "العلوم الأساسية", specialization_ar: "الرياضيات", qualification: "دكتوراه", courses: 6, rating: 4.8, status: "active" },
  { id: "tr-12", name_ar: "أ. عمر الشمراني", name_en: "Omar Al-Shamrani", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "العلوم الأساسية", specialization_ar: "اللغة الإنجليزية", qualification: "ماجستير", courses: 8, rating: 4.1, status: "active" },
  { id: "tr-13", name_ar: "م. يوسف العسيري", name_en: "Eng. Yousef Al-Asiri", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "التقنية الكهربائية", specialization_ar: "الإلكترونيات", qualification: "بكالوريوس", courses: 4, rating: 4.3, status: "active" },
  { id: "tr-14", name_ar: "م. بندر القرني", name_en: "Eng. Bandar Al-Qarni", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "التقنية الميكانيكية", specialization_ar: "اللحام والتشكيل", qualification: "بكالوريوس", courses: 3, rating: 4.0, status: "active" },
  { id: "tr-15", name_ar: "م. فيصل الدوسري", name_en: "Eng. Faisal Al-Dosari", rank_ar: "مدرب", rank_en: "Trainer", dept_ar: "تقنية المعلومات", specialization_ar: "تطوير البرمجيات", qualification: "ماجستير", courses: 3, rating: 4.7, status: "active" },
];

// ─── KPI Snapshots ──────────────────────────────────────
export const MOCK_KPIS = [
  { kpi_key: "active_tasks", value: 47, label_ar: "المهام النشطة", label_en: "Active Tasks", metadata: { icon: "CheckSquare", color: "blue", trend: "up", change: 12 } },
  { kpi_key: "pending_approvals", value: 13, label_ar: "طلبات الاعتماد", label_en: "Pending Approvals", metadata: { icon: "Clock", color: "orange", trend: "down", change: -3 } },
  { kpi_key: "operational_plans", value: 8, label_ar: "الخطط التشغيلية", label_en: "Operational Plans", metadata: { icon: "FileText", color: "green", trend: "flat", change: 0 } },
  { kpi_key: "total_trainees", value: 1247, label_ar: "المتدربون", label_en: "Trainees", metadata: { icon: "Users", color: "purple", trend: "up", change: 8 } },
  { kpi_key: "budget_utilization", value: 67, label_ar: "نسبة صرف الميزانية", label_en: "Budget Utilization", metadata: { icon: "DollarSign", color: "emerald", unit: "%", trend: "up", change: 5 } },
  { kpi_key: "quality_score", value: 89, label_ar: "مؤشر الجودة", label_en: "Quality Score", metadata: { icon: "Shield", color: "indigo", unit: "%", trend: "up", change: 3 } },
];

// ─── Governance ─────────────────────────────────────────
export const MOCK_COUNCILS = [
  { id: "c-1", name_ar: "مجلس الكلية", name_en: "College Council", type_ar: "رئيسي", type_en: "Primary", members: 12, status: "active" },
  { id: "c-2", name_ar: "المجلس الاستشاري", name_en: "Advisory Council", type_ar: "استشاري", type_en: "Advisory", members: 8, status: "active" },
  { id: "c-3", name_ar: "لجنة التدريب والتطوير", name_en: "Training Committee", type_ar: "لجنة", type_en: "Committee", members: 6, status: "active" },
  { id: "c-4", name_ar: "لجنة الجودة والاعتماد", name_en: "Quality Committee", type_ar: "لجنة", type_en: "Committee", members: 5, status: "active" },
];

export const MOCK_MEETINGS = [
  { id: "m-1", council_ar: "مجلس الكلية", council_en: "College Council", date: "2026-03-10", time: "10:00", status_ar: "مجدول", status_en: "Scheduled", agenda_items: 5 },
  { id: "m-2", council_ar: "المجلس الاستشاري", council_en: "Advisory Council", date: "2026-03-08", time: "09:00", status_ar: "مكتمل", status_en: "Completed", agenda_items: 4 },
  { id: "m-3", council_ar: "لجنة الجودة", council_en: "Quality Committee", date: "2026-03-15", time: "11:00", status_ar: "مجدول", status_en: "Scheduled", agenda_items: 3 },
  { id: "m-4", council_ar: "مجلس الكلية", council_en: "College Council", date: "2026-02-25", time: "10:00", status_ar: "مكتمل", status_en: "Completed", agenda_items: 7 },
];

export const MOCK_DECISIONS = [
  { id: "d-1", title_ar: "اعتماد الخطة التشغيلية للفصل الثاني", title_en: "Approve operational plan for 2nd semester", council_ar: "مجلس الكلية", date: "2026-02-25", status_ar: "معتمد", status_en: "Approved" },
  { id: "d-2", title_ar: "تشكيل لجنة الاعتماد المؤسسي", title_en: "Form institutional accreditation committee", council_ar: "مجلس الكلية", date: "2026-02-25", status_ar: "معتمد", status_en: "Approved" },
  { id: "d-3", title_ar: "مراجعة سياسة القبول", title_en: "Review admission policy", council_ar: "المجلس الاستشاري", date: "2026-03-08", status_ar: "قيد المراجعة", status_en: "Under Review" },
];

// ─── HR / Staff ─────────────────────────────────────────
export const MOCK_LEAVE_REQUESTS = [
  { id: "lr-1", employee_ar: "م. خالد القحطاني", employee_en: "Khalid Al-Qahtani", type_ar: "إجازة سنوية", type_en: "Annual Leave", from: "2026-03-15", to: "2026-03-20", days: 5, status_ar: "معلق", status_en: "Pending" },
  { id: "lr-2", employee_ar: "أ. محمد الدوسري", employee_en: "Mohammed Al-Dosari", type_ar: "إجازة مرضية", type_en: "Sick Leave", from: "2026-03-04", to: "2026-03-05", days: 2, status_ar: "معتمد", status_en: "Approved" },
  { id: "lr-3", employee_ar: "أ. نورة الحربي", employee_en: "Noura Al-Harbi", type_ar: "إجازة اضطرارية", type_en: "Emergency Leave", from: "2026-03-01", to: "2026-03-01", days: 1, status_ar: "معتمد", status_en: "Approved" },
  { id: "lr-4", employee_ar: "د. سارة المطيري", employee_en: "Dr. Sarah Al-Mutairi", type_ar: "إجازة سنوية", type_en: "Annual Leave", from: "2026-04-01", to: "2026-04-10", days: 10, status_ar: "معلق", status_en: "Pending" },
  { id: "lr-5", employee_ar: "م. أحمد الزهراني", employee_en: "Ahmed Al-Zahrani", type_ar: "إجازة مرضية", type_en: "Sick Leave", from: "2026-03-07", to: "2026-03-08", days: 2, status_ar: "معتمد", status_en: "Approved" },
  { id: "lr-6", employee_ar: "م. فيصل الدوسري", employee_en: "Faisal Al-Dosari", type_ar: "إجازة سنوية", type_en: "Annual Leave", from: "2026-04-15", to: "2026-04-25", days: 10, status_ar: "معلق", status_en: "Pending" },
];

export const MOCK_ATTENDANCE = [
  { id: "a-1", employee_ar: "م. خالد القحطاني", employee_en: "Khalid Al-Qahtani", date: "2026-03-06", check_in: "07:45", check_out: "14:30", status_ar: "حاضر", status_en: "Present" },
  { id: "a-2", employee_ar: "أ. محمد الدوسري", employee_en: "Mohammed Al-Dosari", date: "2026-03-06", check_in: "08:02", check_out: "14:15", status_ar: "متأخر", status_en: "Late" },
  { id: "a-3", employee_ar: "أ. نورة الحربي", employee_en: "Noura Al-Harbi", date: "2026-03-06", check_in: "07:30", check_out: "14:30", status_ar: "حاضر", status_en: "Present" },
  { id: "a-4", employee_ar: "د. سارة المطيري", employee_en: "Dr. Sarah Al-Mutairi", date: "2026-03-06", check_in: "—", check_out: "—", status_ar: "إجازة", status_en: "On Leave" },
  { id: "a-5", employee_ar: "م. عبدالعزيز الشهري", employee_en: "Abdulaziz Al-Shahri", date: "2026-03-06", check_in: "07:50", check_out: "14:25", status_ar: "حاضر", status_en: "Present" },
  { id: "a-6", employee_ar: "م. سعد المطيري", employee_en: "Saad Al-Mutairi", date: "2026-03-06", check_in: "07:55", check_out: "14:30", status_ar: "حاضر", status_en: "Present" },
];

// ─── Admissions ─────────────────────────────────────────
export const MOCK_APPLICATIONS = [
  { id: "app-1", name_ar: "أحمد بن سعد الحربي", name_en: "Ahmed Al-Harbi", program_ar: "تطوير البرمجيات", program_en: "Software Development", gpa: 4.20, status_ar: "مقبول", status_en: "Accepted", date: "2026-02-15" },
  { id: "app-2", name_ar: "عبدالرحمن المالكي", name_en: "Abdulrahman Al-Malki", program_ar: "الإدارة المكتبية", program_en: "Office Administration", gpa: 3.80, status_ar: "مقبول", status_en: "Accepted", date: "2026-02-16" },
  { id: "app-3", name_ar: "فيصل العنزي", name_en: "Faisal Al-Anazi", program_ar: "المحاسبة", program_en: "Accounting", gpa: 3.50, status_ar: "قيد المراجعة", status_en: "Under Review", date: "2026-02-20" },
  { id: "app-4", name_ar: "تركي الشهراني", name_en: "Turki Al-Shahrani", program_ar: "أمن المعلومات", program_en: "Cybersecurity", gpa: 4.50, status_ar: "مقبول", status_en: "Accepted", date: "2026-02-14" },
  { id: "app-5", name_ar: "سعود الزهراني", name_en: "Saud Al-Zahrani", program_ar: "إدارة الشبكات", program_en: "Network Admin", gpa: 2.90, status_ar: "مرفوض", status_en: "Rejected", date: "2026-02-22" },
  { id: "app-6", name_ar: "نايف القحطاني", name_en: "Naif Al-Qahtani", program_ar: "القوى الكهربائية", program_en: "Electrical Power", gpa: 3.95, status_ar: "مقبول", status_en: "Accepted", date: "2026-02-18" },
  { id: "app-7", name_ar: "خالد البشري", name_en: "Khalid Al-Bishri", program_ar: "التبريد والتكييف", program_en: "HVAC", gpa: 3.60, status_ar: "قيد المراجعة", status_en: "Under Review", date: "2026-02-24" },
  { id: "app-8", name_ar: "مشعل الشمري", name_en: "Mishaal Al-Shamri", program_ar: "تطوير البرمجيات", program_en: "Software Development", gpa: 4.70, status_ar: "مقبول", status_en: "Accepted", date: "2026-02-12" },
];

export const MOCK_TRAINEES = [
  // IT Department
  { id: "t-1", name_ar: "يوسف العمري", name_en: "Yousef Al-Amri", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 5, gpa: 3.92, status_ar: "منتظم", status_en: "Active" },
  { id: "t-2", name_ar: "عادل الشمراني", name_en: "Adel Al-Shamrani", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 5, gpa: 4.10, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-3", name_ar: "محمد الحارثي", name_en: "Mohammed Al-Harthi", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 3, gpa: 3.65, status_ar: "منتظم", status_en: "Active" },
  { id: "t-4", name_ar: "عبدالله المحمدي", name_en: "Abdullah Al-Mohammadi", program_ar: "قواعد البيانات", program_en: "Database Admin", level: 4, gpa: 3.80, status_ar: "منتظم", status_en: "Active" },
  { id: "t-5", name_ar: "سعيد القرني", name_en: "Saeed Al-Qarni", program_ar: "قواعد البيانات", program_en: "Database Admin", level: 3, gpa: 3.45, status_ar: "منتظم", status_en: "Active" },
  { id: "t-6", name_ar: "راكان السبيعي", name_en: "Rakan Al-Subai'i", program_ar: "الدعم الفني", program_en: "Tech Support", level: 4, gpa: 3.55, status_ar: "منتظم", status_en: "Active" },
  { id: "t-7", name_ar: "حمد الدوسري", name_en: "Hamad Al-Dosari", program_ar: "الدعم الفني", program_en: "Tech Support", level: 2, gpa: 3.20, status_ar: "منتظم", status_en: "Active" },
  // Networks Department
  { id: "t-8", name_ar: "سلمان القرني", name_en: "Salman Al-Qarni", program_ar: "أمن المعلومات", program_en: "Cybersecurity", level: 4, gpa: 4.25, status_ar: "منتظم", status_en: "Active" },
  { id: "t-9", name_ar: "فهد العنزي", name_en: "Fahd Al-Anazi", program_ar: "أمن المعلومات", program_en: "Cybersecurity", level: 3, gpa: 3.70, status_ar: "منتظم", status_en: "Active" },
  { id: "t-10", name_ar: "خالد الشهراني", name_en: "Khalid Al-Shahrani", program_ar: "إدارة الشبكات", program_en: "Network Admin", level: 5, gpa: 3.88, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-11", name_ar: "عبدالرحمن الحربي", name_en: "Abdulrahman Al-Harbi", program_ar: "إدارة الشبكات", program_en: "Network Admin", level: 2, gpa: 3.30, status_ar: "منتظم", status_en: "Active" },
  // Admin Sciences
  { id: "t-12", name_ar: "ماجد السبيعي", name_en: "Majed Al-Subai'i", program_ar: "الإدارة المكتبية", program_en: "Office Admin", level: 4, gpa: 3.71, status_ar: "منتظم", status_en: "Active" },
  { id: "t-13", name_ar: "بدر الغامدي", name_en: "Badr Al-Ghamdi", program_ar: "المحاسبة", program_en: "Accounting", level: 5, gpa: 4.30, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-14", name_ar: "نواف المطيري", name_en: "Nawaf Al-Mutairi", program_ar: "المحاسبة", program_en: "Accounting", level: 3, gpa: 3.50, status_ar: "منتظم", status_en: "Active" },
  { id: "t-15", name_ar: "تركي الشمري", name_en: "Turki Al-Shamri", program_ar: "التسويق", program_en: "Marketing", level: 4, gpa: 3.60, status_ar: "منتظم", status_en: "Active" },
  // Electrical
  { id: "t-16", name_ar: "مشاري العتيبي", name_en: "Mishari Al-Otaibi", program_ar: "القوى الكهربائية", program_en: "Electrical Power", level: 4, gpa: 3.85, status_ar: "منتظم", status_en: "Active" },
  { id: "t-17", name_ar: "صالح الغامدي", name_en: "Saleh Al-Ghamdi", program_ar: "الإلكترونيات", program_en: "Electronics", level: 3, gpa: 3.40, status_ar: "منتظم", status_en: "Active" },
  // Mechanical
  { id: "t-18", name_ar: "عبدالعزيز الحربي", name_en: "Abdulaziz Al-Harbi", program_ar: "التبريد والتكييف", program_en: "HVAC", level: 4, gpa: 3.75, status_ar: "منتظم", status_en: "Active" },
  { id: "t-19", name_ar: "فارس القحطاني", name_en: "Fares Al-Qahtani", program_ar: "اللحام والتشكيل", program_en: "Welding", level: 3, gpa: 3.15, status_ar: "منتظم", status_en: "Active" },
  // Special statuses
  { id: "t-20", name_ar: "سلطان العتيبي", name_en: "Sultan Al-Otaibi", program_ar: "تطوير البرمجيات", program_en: "Software Dev", level: 3, gpa: 2.80, status_ar: "إنذار أكاديمي", status_en: "Academic Warning" },
  { id: "t-21", name_ar: "ناصر الشهري", name_en: "Nasser Al-Shahri", program_ar: "إدارة الشبكات", program_en: "Network Admin", level: 4, gpa: 3.95, status_ar: "متدرب تعاوني", status_en: "Coop" },
  { id: "t-22", name_ar: "عمر العسيري", name_en: "Omar Al-Asiri", program_ar: "المحاسبة", program_en: "Accounting", level: 2, gpa: 2.50, status_ar: "منسحب", status_en: "Withdrawn" },
];

// ─── Finance ────────────────────────────────────────────
export const MOCK_BUDGETS = [
  { id: "b-1", name_ar: "ميزانية التشغيل 1447", name_en: "Operating Budget 1447H", allocated: 5200000, spent: 3484000, remaining: 1716000, utilization: 67, status_ar: "نشط", status_en: "Active" },
  { id: "b-2", name_ar: "ميزانية المشاريع", name_en: "Projects Budget", allocated: 1800000, spent: 920000, remaining: 880000, utilization: 51, status_ar: "نشط", status_en: "Active" },
  { id: "b-3", name_ar: "ميزانية التدريب", name_en: "Training Budget", allocated: 450000, spent: 380000, remaining: 70000, utilization: 84, status_ar: "تنبيه", status_en: "Warning" },
];

export const MOCK_TRANSACTIONS = [
  { id: "tx-1", description_ar: "صيانة مختبر الحاسب 3", description_en: "Computer Lab 3 Maintenance", amount: 25000, type_ar: "صرف", type_en: "Expense", date: "2026-03-05", status_ar: "مكتمل", status_en: "Completed" },
  { id: "tx-2", description_ar: "شراء أجهزة عرض", description_en: "Projector Purchase", amount: 45000, type_ar: "صرف", type_en: "Expense", date: "2026-03-03", status_ar: "قيد التنفيذ", status_en: "In Progress" },
  { id: "tx-3", description_ar: "رسوم اشتراك برمجيات", description_en: "Software Subscription Fees", amount: 12000, type_ar: "صرف", type_en: "Expense", date: "2026-03-01", status_ar: "مكتمل", status_en: "Completed" },
  { id: "tx-4", description_ar: "طباعة شهادات التخرج", description_en: "Graduation Certificate Printing", amount: 8500, type_ar: "صرف", type_en: "Expense", date: "2026-02-28", status_ar: "مكتمل", status_en: "Completed" },
  { id: "tx-5", description_ar: "بيع خردة أثاث مكتبي", description_en: "Office Furniture Scrap Sale", amount: 15000, type_ar: "إيراد", type_en: "Revenue", date: "2026-02-25", status_ar: "مكتمل", status_en: "Completed" },
];

export const MOCK_PURCHASE_ORDERS = [
  { id: "po-1", item_ar: "أجهزة حاسب محمول (20)", item_en: "Laptops (20)", vendor_ar: "شركة التقنية المتقدمة", vendor_en: "Advanced Tech Co.", amount: 120000, date: "2026-03-02", status_ar: "معتمد", status_en: "Approved" },
  { id: "po-2", item_ar: "طابعات ليزر (5)", item_en: "Laser Printers (5)", vendor_ar: "مؤسسة الحلول", vendor_en: "Solutions Est.", amount: 18000, date: "2026-03-04", status_ar: "قيد الاعتماد", status_en: "Pending Approval" },
  { id: "po-3", item_ar: "أثاث مكتبي للقاعات", item_en: "Classroom Furniture", vendor_ar: "شركة الأثاث الحديث", vendor_en: "Modern Furniture Co.", amount: 85000, date: "2026-02-20", status_ar: "تم التوريد", status_en: "Delivered" },
];

// ─── Services ───────────────────────────────────────────
export const MOCK_MAINTENANCE = [
  { id: "mt-1", title_ar: "إصلاح تكييف المبنى A", title_en: "Building A AC Repair", location_ar: "المبنى A - الدور 2", location_en: "Building A - Floor 2", priority_ar: "عاجل", priority_en: "Urgent", status_ar: "قيد التنفيذ", status_en: "In Progress", date: "2026-03-05" },
  { id: "mt-2", title_ar: "صيانة دورية للمصاعد", title_en: "Elevator Routine Maintenance", location_ar: "جميع المباني", location_en: "All Buildings", priority_ar: "عادي", priority_en: "Normal", status_ar: "مجدول", status_en: "Scheduled", date: "2026-03-10" },
  { id: "mt-3", title_ar: "إصلاح تسرب مياه", title_en: "Water Leak Repair", location_ar: "المبنى C - دورات المياه", location_en: "Building C - Restrooms", priority_ar: "عاجل", priority_en: "Urgent", status_ar: "مكتمل", status_en: "Completed", date: "2026-03-01" },
];

// ─── Tasks & Plans ──────────────────────────────────────
export const MOCK_TASKS = [
  { id: "tk-1", title_ar: "إعداد تقرير الجودة الفصلي", title_en: "Prepare quarterly quality report", assignee_ar: "د. سارة المطيري", assignee_en: "Dr. Sarah Al-Mutairi", due: "2026-03-15", priority_ar: "عالي", priority_en: "High", status_ar: "قيد التنفيذ", status_en: "In Progress" },
  { id: "tk-2", title_ar: "تحديث الموقع الإلكتروني", title_en: "Update college website", assignee_ar: "م. خالد القحطاني", assignee_en: "Khalid Al-Qahtani", due: "2026-03-20", priority_ar: "متوسط", priority_en: "Medium", status_ar: "قيد التنفيذ", status_en: "In Progress" },
  { id: "tk-3", title_ar: "تنظيم يوم مفتوح للقبول", title_en: "Organize admission open day", assignee_ar: "أ. فهد العتيبي", assignee_en: "Fahd Al-Otaibi", due: "2026-04-01", priority_ar: "عالي", priority_en: "High", status_ar: "لم يبدأ", status_en: "Not Started" },
  { id: "tk-4", title_ar: "مراجعة عقود الصيانة", title_en: "Review maintenance contracts", assignee_ar: "أ. سلطان الغامدي", assignee_en: "Sultan Al-Ghamdi", due: "2026-03-12", priority_ar: "عالي", priority_en: "High", status_ar: "قيد التنفيذ", status_en: "In Progress" },
  { id: "tk-5", title_ar: "تقييم أداء المدربين", title_en: "Trainer performance evaluation", assignee_ar: "أ. فهد العتيبي", assignee_en: "Fahd Al-Otaibi", due: "2026-03-25", priority_ar: "متوسط", priority_en: "Medium", status_ar: "لم يبدأ", status_en: "Not Started" },
  { id: "tk-6", title_ar: "إعداد الميزانية التقديرية", title_en: "Prepare estimated budget", assignee_ar: "أ. نورة الحربي", assignee_en: "Noura Al-Harbi", due: "2026-03-30", priority_ar: "عالي", priority_en: "High", status_ar: "لم يبدأ", status_en: "Not Started" },
];

export const MOCK_PLANS = [
  { id: "pl-1", title_ar: "الخطة التشغيلية — الفصل الثاني 1447", title_en: "Operational Plan — 2nd Semester 1447H", owner_ar: "مكتب العميد", owner_en: "Dean's Office", progress: 45, tasks_total: 24, tasks_done: 11, status_ar: "نشط", status_en: "Active" },
  { id: "pl-2", title_ar: "خطة تطوير البرامج التدريبية", title_en: "Training Programs Development Plan", owner_ar: "وكالة التدريب", owner_en: "Training Affairs", progress: 30, tasks_total: 15, tasks_done: 5, status_ar: "نشط", status_en: "Active" },
  { id: "pl-3", title_ar: "خطة الجودة والاعتماد", title_en: "Quality & Accreditation Plan", owner_ar: "وحدة الجودة", owner_en: "Quality Unit", progress: 70, tasks_total: 10, tasks_done: 7, status_ar: "نشط", status_en: "Active" },
];

// ─── Quality ────────────────────────────────────────────
export const MOCK_STANDARDS = [
  { id: "st-1", code: "NCAAA-1", name_ar: "المهمة والحوكمة والإدارة", name_en: "Mission, Governance & Administration", score: 92, status_ar: "مستوفى", status_en: "Met" },
  { id: "st-2", code: "NCAAA-2", name_ar: "التعليم والتعلم", name_en: "Teaching & Learning", score: 85, status_ar: "مستوفى", status_en: "Met" },
  { id: "st-3", code: "NCAAA-3", name_ar: "البحث العلمي والابتكار", name_en: "Research & Innovation", score: 78, status_ar: "جزئي", status_en: "Partially Met" },
  { id: "st-4", code: "NCAAA-4", name_ar: "خدمة المجتمع", name_en: "Community Service", score: 88, status_ar: "مستوفى", status_en: "Met" },
  { id: "st-5", code: "NCAAA-5", name_ar: "إدارة الجودة", name_en: "Quality Management", score: 91, status_ar: "مستوفى", status_en: "Met" },
  { id: "st-6", code: "NCAAA-6", name_ar: "الموارد البشرية", name_en: "Human Resources", score: 83, status_ar: "جزئي", status_en: "Partially Met" },
  { id: "st-7", code: "NCAAA-7", name_ar: "البنية التحتية والمرافق", name_en: "Infrastructure & Facilities", score: 90, status_ar: "مستوفى", status_en: "Met" },
];

// ─── Coop Training ──────────────────────────────────────
export const MOCK_COMPANIES = [
  { id: "co-1", name_ar: "شركة الاتصالات السعودية STC", name_en: "STC", city_ar: "الرياض", city_en: "Riyadh", trainees: 5, status_ar: "نشط", status_en: "Active" },
  { id: "co-2", name_ar: "أرامكو السعودية", name_en: "Saudi Aramco", city_ar: "الظهران", city_en: "Dhahran", trainees: 3, status_ar: "نشط", status_en: "Active" },
  { id: "co-3", name_ar: "بنك الراجحي", name_en: "Al Rajhi Bank", city_ar: "الرياض", city_en: "Riyadh", trainees: 4, status_ar: "نشط", status_en: "Active" },
  { id: "co-4", name_ar: "شركة علم", name_en: "Elm Company", city_ar: "الرياض", city_en: "Riyadh", trainees: 2, status_ar: "نشط", status_en: "Active" },
  { id: "co-5", name_ar: "مجموعة stc حلول", name_en: "stc solutions", city_ar: "الرياض", city_en: "Riyadh", trainees: 3, status_ar: "نشط", status_en: "Active" },
  { id: "co-6", name_ar: "شركة الكهرباء السعودية", name_en: "Saudi Electricity Co.", city_ar: "الرياض", city_en: "Riyadh", trainees: 2, status_ar: "نشط", status_en: "Active" },
];

// ─── Recent Activity ────────────────────────────────────
export const MOCK_ACTIVITIES = [
  { id: "act-1", type: "approval", title_ar: "اعتماد إجازة أ. محمد الدوسري", title_en: "Approved Mohammed Al-Dosari's leave", timestamp: "2026-03-06T09:30:00", user_ar: "أ. فهد العتيبي", user_en: "Fahd Al-Otaibi" },
  { id: "act-2", type: "task", title_ar: "تحديث حالة مهمة: تقرير الجودة", title_en: "Task updated: Quality Report", timestamp: "2026-03-06T08:45:00", user_ar: "د. سارة المطيري", user_en: "Dr. Sarah Al-Mutairi" },
  { id: "act-3", type: "plan", title_ar: "إضافة مهمة جديدة للخطة التشغيلية", title_en: "New task added to operational plan", timestamp: "2026-03-05T14:20:00", user_ar: "د. عبدالله الشمري", user_en: "Dr. Abdullah Al-Shamri" },
  { id: "act-4", type: "trainee", title_ar: "قبول طلب التحاق: أحمد الحربي", title_en: "Application accepted: Ahmed Al-Harbi", timestamp: "2026-03-05T11:00:00", user_ar: "أ. فهد العتيبي", user_en: "Fahd Al-Otaibi" },
  { id: "act-5", type: "chat", title_ar: "محادثة جديدة مع المساعد الذكي", title_en: "New AI Assistant conversation", timestamp: "2026-03-05T10:15:00", user_ar: "أ. نورة الحربي", user_en: "Noura Al-Harbi" },
];

/**
 * Mock data for all modules — used for demo/preview mode.
 */

// ─── KPI Snapshots ──────────────────────────────────────
export const MOCK_KPIS = [
  {
    kpi_key: "active_tasks",
    value: 47,
    label_ar: "المهام النشطة",
    label_en: "Active Tasks",
    metadata: { icon: "CheckSquare", color: "blue", trend: "up", change: 12 },
  },
  {
    kpi_key: "pending_approvals",
    value: 13,
    label_ar: "طلبات الاعتماد",
    label_en: "Pending Approvals",
    metadata: { icon: "Clock", color: "orange", trend: "down", change: -3 },
  },
  {
    kpi_key: "operational_plans",
    value: 8,
    label_ar: "الخطط التشغيلية",
    label_en: "Operational Plans",
    metadata: { icon: "FileText", color: "green", trend: "flat", change: 0 },
  },
  {
    kpi_key: "total_trainees",
    value: 1247,
    label_ar: "المتدربون",
    label_en: "Trainees",
    metadata: { icon: "Users", color: "purple", trend: "up", change: 8 },
  },
  {
    kpi_key: "budget_utilization",
    value: 67,
    label_ar: "نسبة صرف الميزانية",
    label_en: "Budget Utilization",
    metadata: { icon: "DollarSign", color: "emerald", unit: "%", trend: "up", change: 5 },
  },
  {
    kpi_key: "quality_score",
    value: 89,
    label_ar: "مؤشر الجودة",
    label_en: "Quality Score",
    metadata: { icon: "Shield", color: "indigo", unit: "%", trend: "up", change: 3 },
  },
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
];

export const MOCK_ATTENDANCE = [
  { id: "a-1", employee_ar: "م. خالد القحطاني", employee_en: "Khalid Al-Qahtani", date: "2026-03-06", check_in: "07:45", check_out: "14:30", status_ar: "حاضر", status_en: "Present" },
  { id: "a-2", employee_ar: "أ. محمد الدوسري", employee_en: "Mohammed Al-Dosari", date: "2026-03-06", check_in: "08:02", check_out: "14:15", status_ar: "متأخر", status_en: "Late" },
  { id: "a-3", employee_ar: "أ. نورة الحربي", employee_en: "Noura Al-Harbi", date: "2026-03-06", check_in: "07:30", check_out: "14:30", status_ar: "حاضر", status_en: "Present" },
  { id: "a-4", employee_ar: "د. سارة المطيري", employee_en: "Dr. Sarah Al-Mutairi", date: "2026-03-06", check_in: "—", check_out: "—", status_ar: "إجازة", status_en: "On Leave" },
];

// ─── Admissions ─────────────────────────────────────────
export const MOCK_APPLICATIONS = [
  { id: "app-1", name_ar: "أحمد بن سعد الحربي", name_en: "Ahmed Al-Harbi", program_ar: "تقنية المعلومات", program_en: "IT", gpa: 4.2, status_ar: "مقبول", status_en: "Accepted", date: "2026-02-15" },
  { id: "app-2", name_ar: "عبدالرحمن المالكي", name_en: "Abdulrahman Al-Malki", program_ar: "الإدارة المكتبية", program_en: "Office Management", gpa: 3.8, status_ar: "مقبول", status_en: "Accepted", date: "2026-02-16" },
  { id: "app-3", name_ar: "فيصل العنزي", name_en: "Faisal Al-Anazi", program_ar: "المحاسبة", program_en: "Accounting", gpa: 3.5, status_ar: "قيد المراجعة", status_en: "Under Review", date: "2026-02-20" },
  { id: "app-4", name_ar: "تركي الشهراني", name_en: "Turki Al-Shahrani", program_ar: "تقنية المعلومات", program_en: "IT", gpa: 4.5, status_ar: "مقبول", status_en: "Accepted", date: "2026-02-14" },
  { id: "app-5", name_ar: "سعود الزهراني", name_en: "Saud Al-Zahrani", program_ar: "الشبكات", program_en: "Networking", gpa: 2.9, status_ar: "مرفوض", status_en: "Rejected", date: "2026-02-22" },
];

export const MOCK_TRAINEES = [
  { id: "t-1", name_ar: "يوسف العمري", name_en: "Yousef Al-Amri", program_ar: "تقنية المعلومات", program_en: "IT", level: 4, gpa: 3.92, status_ar: "نشط", status_en: "Active" },
  { id: "t-2", name_ar: "سلمان القرني", name_en: "Salman Al-Qarni", program_ar: "الشبكات", program_en: "Networking", level: 3, gpa: 3.45, status_ar: "نشط", status_en: "Active" },
  { id: "t-3", name_ar: "ماجد السبيعي", name_en: "Majed Al-Subai'i", program_ar: "الإدارة المكتبية", program_en: "Office Mgmt", level: 2, gpa: 3.71, status_ar: "نشط", status_en: "Active" },
  { id: "t-4", name_ar: "عادل الشمراني", name_en: "Adel Al-Shamrani", program_ar: "المحاسبة", program_en: "Accounting", level: 4, gpa: 4.10, status_ar: "متدرب تعاوني", status_en: "Coop Training" },
];

// ─── Finance ────────────────────────────────────────────
export const MOCK_BUDGETS = [
  { id: "b-1", name_ar: "ميزانية التشغيل 1447", name_en: "Operating Budget 1447H", allocated: 5200000, spent: 3484000, remaining: 1716000, utilization: 67, status_ar: "نشط", status_en: "Active" },
  { id: "b-2", name_ar: "ميزانية المشاريع", name_en: "Projects Budget", allocated: 1800000, spent: 920000, remaining: 880000, utilization: 51, status_ar: "نشط", status_en: "Active" },
  { id: "b-3", name_ar: "ميزانية التدريب", name_en: "Training Budget", allocated: 450000, spent: 380000, remaining: 70000, utilization: 84, status_ar: "تنبيه", status_en: "Warning" },
];

export const MOCK_TRANSACTIONS = [
  { id: "tx-1", description_ar: "صيانة مختبر الحاسب 3", description_en: "Computer Lab 3 Maintenance", amount: 25000, type_ar: "مصروف", type_en: "Expense", date: "2026-03-05", status_ar: "مكتمل", status_en: "Completed" },
  { id: "tx-2", description_ar: "شراء أجهزة عرض", description_en: "Projector Purchase", amount: 45000, type_ar: "أمر شراء", type_en: "Purchase Order", date: "2026-03-03", status_ar: "قيد التنفيذ", status_en: "In Progress" },
  { id: "tx-3", description_ar: "رسوم اشتراك برمجيات", description_en: "Software Subscription Fees", amount: 12000, type_ar: "مصروف", type_en: "Expense", date: "2026-03-01", status_ar: "مكتمل", status_en: "Completed" },
  { id: "tx-4", description_ar: "طباعة شهادات التخرج", description_en: "Graduation Certificate Printing", amount: 8500, type_ar: "مصروف", type_en: "Expense", date: "2026-02-28", status_ar: "مكتمل", status_en: "Completed" },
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
];

// ─── Coop Training ──────────────────────────────────────
export const MOCK_COMPANIES = [
  { id: "co-1", name_ar: "شركة الاتصالات السعودية STC", name_en: "STC", city_ar: "الرياض", city_en: "Riyadh", trainees: 5, status_ar: "نشط", status_en: "Active" },
  { id: "co-2", name_ar: "أرامكو السعودية", name_en: "Saudi Aramco", city_ar: "الظهران", city_en: "Dhahran", trainees: 3, status_ar: "نشط", status_en: "Active" },
  { id: "co-3", name_ar: "بنك الراجحي", name_en: "Al Rajhi Bank", city_ar: "الرياض", city_en: "Riyadh", trainees: 4, status_ar: "نشط", status_en: "Active" },
  { id: "co-4", name_ar: "شركة علم", name_en: "Elm Company", city_ar: "الرياض", city_en: "Riyadh", trainees: 2, status_ar: "جديد", status_en: "New" },
];

// ─── Recent Activity ────────────────────────────────────
export const MOCK_ACTIVITIES = [
  { id: "act-1", type: "approval", title_ar: "اعتماد إجازة أ. محمد الدوسري", title_en: "Approved Mohammed Al-Dosari's leave", timestamp: "2026-03-06T09:30:00", user_ar: "أ. فهد العتيبي", user_en: "Fahd Al-Otaibi" },
  { id: "act-2", type: "task", title_ar: "تحديث حالة مهمة: تقرير الجودة", title_en: "Task updated: Quality Report", timestamp: "2026-03-06T08:45:00", user_ar: "د. سارة المطيري", user_en: "Dr. Sarah Al-Mutairi" },
  { id: "act-3", type: "plan", title_ar: "إضافة مهمة جديدة للخطة التشغيلية", title_en: "New task added to operational plan", timestamp: "2026-03-05T14:20:00", user_ar: "د. عبدالله الشمري", user_en: "Dr. Abdullah Al-Shamri" },
  { id: "act-4", type: "trainee", title_ar: "قبول طلب التحاق: أحمد الحربي", title_en: "Application accepted: Ahmed Al-Harbi", timestamp: "2026-03-05T11:00:00", user_ar: "أ. فهد العتيبي", user_en: "Fahd Al-Otaibi" },
  { id: "act-5", type: "chat", title_ar: "محادثة جديدة مع المساعد الذكي", title_en: "New AI Assistant conversation", timestamp: "2026-03-05T10:15:00", user_ar: "أ. نورة الحربي", user_en: "Noura Al-Harbi" },
];

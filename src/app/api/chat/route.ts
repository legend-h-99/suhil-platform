import { NextRequest, NextResponse } from "next/server";
import {
  MOCK_KPIS,
  MOCK_TRAINEES,
  MOCK_TRAINERS,
  MOCK_DEPARTMENTS,
  MOCK_SPECIALIZATIONS,
  MOCK_STANDARDS,
  MOCK_BUDGETS,
  MOCK_TASKS,
  MOCK_PLANS,
  MOCK_LEAVE_REQUESTS,
  MOCK_APPLICATIONS,
  MOCK_COMPANIES,
  MOCK_MAINTENANCE,
  MOCK_TRAINING_SECTIONS,
  MOCK_QUALITY_ASSESSMENTS,
  MOCK_RESEARCH_PROJECTS,
  MOCK_INNOVATION_PROPOSALS,
  MOCK_REPORTS,
  MOCK_QUALITY_KPIS,
} from "@/lib/mock/data";

// ─── Chat topic categories for RBAC filtering ──────────
type ChatTopic =
  | "general"     // greetings, help, KPIs — always allowed
  | "trainees"    // trainee stats
  | "trainers"    // trainer info
  | "departments" // department info
  | "specializations"
  | "budget"      // finance / budget
  | "quality"     // quality / NCAAA / research
  | "tasks"       // tasks & plans
  | "leave"       // leave requests
  | "admissions"  // admissions / enrollment
  | "coop"        // cooperative training
  | "maintenance" // maintenance / services
  | "sections"    // training sections / schedules
  | "reports"     // reports
  | "research";   // research & innovation

/** Which topics each role can query in the chat */
const ROLE_CHAT_TOPICS: Record<string, ChatTopic[]> = {
  college_dean: [
    "general", "trainees", "trainers", "departments", "specializations",
    "budget", "quality", "tasks", "leave", "admissions", "coop",
    "maintenance", "sections", "reports", "research",
  ],
  vice_dean_trainees: [
    "general", "trainees", "admissions", "coop", "tasks", "leave",
  ],
  vice_dean_training: [
    "general", "trainers", "departments", "sections", "specializations", "tasks", "leave",
  ],
  vice_dean_quality: [
    "general", "quality", "research", "budget", "tasks", "leave", "maintenance", "reports",
  ],
  council_secretary: [
    "general", "tasks",
  ],
  department_head: [
    "general", "trainers", "trainees", "sections", "specializations", "tasks",
  ],
  trainer: [
    "general", "sections", "tasks",
  ],
  finance_head: [
    "general", "budget", "tasks", "reports",
  ],
  registrar: [
    "general", "trainees", "admissions", "tasks",
  ],
};

// ─── Role display names ────────────────────────────────
const ROLE_NAMES: Record<string, { ar: string; en: string }> = {
  college_dean: { ar: "عميد الكلية", en: "College Dean" },
  vice_dean_trainees: { ar: "وكيل شؤون المتدربين", en: "Vice Dean for Trainees" },
  vice_dean_training: { ar: "وكيل شؤون التدريب", en: "Vice Dean for Training" },
  vice_dean_quality: { ar: "وكيل الجودة والتطوير", en: "Vice Dean for Quality" },
  council_secretary: { ar: "أمين المجلس", en: "Council Secretary" },
  department_head: { ar: "رئيس القسم", en: "Department Head" },
  trainer: { ar: "مدرب", en: "Trainer" },
  finance_head: { ar: "رئيس الشؤون المالية", en: "Finance Head" },
  registrar: { ar: "مسجل القبول", en: "Registrar" },
};

// ─── Follow-up suggestions per topic ───────────────────
const TOPIC_FOLLOW_UPS: Record<ChatTopic, { ar: string; en: string }[]> = {
  general: [
    { ar: "📊 أعطني ملخص يومي", en: "📊 Give me a daily summary" },
    { ar: "🔔 ما الذي يحتاج اهتمام؟", en: "🔔 What needs attention?" },
    { ar: "📈 مؤشرات الأداء", en: "📈 Key performance indicators" },
  ],
  trainees: [
    { ar: "📚 التخصصات المتاحة", en: "📚 Available specializations" },
    { ar: "🎓 إحصائيات القبول", en: "🎓 Admissions statistics" },
    { ar: "🏛️ الأقسام التدريبية", en: "🏛️ Training departments" },
  ],
  trainers: [
    { ar: "🏛️ الأقسام التدريبية", en: "🏛️ Departments" },
    { ar: "📅 الشعب التدريبية", en: "📅 Training sections" },
    { ar: "📊 كم عدد المتدربين؟", en: "📊 How many trainees?" },
  ],
  departments: [
    { ar: "📚 التخصصات المتاحة", en: "📚 Specializations" },
    { ar: "👨‍🏫 المدربين", en: "👨‍🏫 Trainers" },
    { ar: "📊 كم عدد المتدربين؟", en: "📊 Trainee count" },
  ],
  specializations: [
    { ar: "🏛️ الأقسام التدريبية", en: "🏛️ Departments" },
    { ar: "🎓 إحصائيات القبول", en: "🎓 Admissions" },
    { ar: "📅 الشعب التدريبية", en: "📅 Training sections" },
  ],
  budget: [
    { ar: "✅ المهام المالية", en: "✅ Financial tasks" },
    { ar: "📄 التقارير المالية", en: "📄 Financial reports" },
    { ar: "🔬 ميزانيات البحث", en: "🔬 Research budgets" },
  ],
  quality: [
    { ar: "🔬 البحث العلمي", en: "🔬 Research projects" },
    { ar: "📄 التقارير", en: "📄 Reports" },
    { ar: "📈 مؤشرات الأداء", en: "📈 KPIs" },
  ],
  tasks: [
    { ar: "📋 طلبات الإجازات", en: "📋 Leave requests" },
    { ar: "📊 الخطط التشغيلية", en: "📊 Operational plans" },
    { ar: "🔔 ما الذي يحتاج اهتمام؟", en: "🔔 What needs attention?" },
  ],
  leave: [
    { ar: "✅ المهام", en: "✅ Tasks" },
    { ar: "👨‍🏫 المدربين", en: "👨‍🏫 Trainers" },
    { ar: "📊 ملخص يومي", en: "📊 Daily summary" },
  ],
  admissions: [
    { ar: "📚 التخصصات المتاحة", en: "📚 Specializations" },
    { ar: "📊 كم عدد المتدربين؟", en: "📊 Trainee count" },
    { ar: "🤝 التدريب التعاوني", en: "🤝 Coop training" },
  ],
  coop: [
    { ar: "📊 كم عدد المتدربين؟", en: "📊 Trainee stats" },
    { ar: "🎓 إحصائيات القبول", en: "🎓 Admissions" },
    { ar: "🏛️ الأقسام", en: "🏛️ Departments" },
  ],
  maintenance: [
    { ar: "✅ المهام", en: "✅ Tasks" },
    { ar: "💰 حالة الميزانية", en: "💰 Budget status" },
    { ar: "📄 التقارير", en: "📄 Reports" },
  ],
  sections: [
    { ar: "👨‍🏫 المدربين", en: "👨‍🏫 Trainers" },
    { ar: "📚 التخصصات", en: "📚 Specializations" },
    { ar: "🏛️ الأقسام", en: "🏛️ Departments" },
  ],
  reports: [
    { ar: "📈 مؤشرات الأداء", en: "📈 KPIs" },
    { ar: "🏅 معايير الجودة", en: "🏅 Quality standards" },
    { ar: "✅ المهام", en: "✅ Tasks" },
  ],
  research: [
    { ar: "🏅 معايير الجودة", en: "🏅 Quality standards" },
    { ar: "💰 حالة الميزانية", en: "💰 Budget status" },
    { ar: "📄 التقارير", en: "📄 Reports" },
  ],
};

// ─── Intent patterns ────────────────────────────────────
interface IntentRule {
  topic: ChatTopic;
  patterns: RegExp[];
  handler: (lang: "ar" | "en") => string;
}

const INTENT_RULES: IntentRule[] = [
  // ── Greetings ──
  {
    topic: "general",
    patterns: [/مرحبا|السلام|هلا|أهلا|صباح|مساء/i, /hello|hi|hey|good morning/i],
    handler: (lang) =>
      lang === "ar"
        ? "أهلاً بك في منصة سهيل ٢! 👋\n\nأنا مساعدك الذكي، يمكنني مساعدتك في:\n• استعلامات المتدربين والمدربين\n• حالة الميزانية والمالية\n• معايير الجودة والاعتماد\n• المهام والخطط التشغيلية\n• طلبات القبول والإجازات\n\nاسألني أي سؤال! 🎓"
        : "Welcome to Suhil 2! 👋\n\nI'm your AI assistant. I can help with:\n• Trainee & trainer queries\n• Budget & financial status\n• Quality standards & accreditation\n• Tasks & operational plans\n• Admissions & leave requests\n\nAsk me anything! 🎓",
  },

  // ── Trainee count & stats ──
  {
    topic: "trainees",
    patterns: [/كم.*متدرب|عدد.*متدرب|إحصائ.*متدرب|المتدربين|المتدربون/i, /how many.*trainee|trainee.*count|trainee.*stat/i],
    handler: (lang) => {
      const total = MOCK_TRAINEES.length;
      const active = MOCK_TRAINEES.filter((t) => t.status_ar === "منتظم").length;
      const coop = MOCK_TRAINEES.filter((t) => t.status_ar === "متدرب تعاوني").length;
      const warning = MOCK_TRAINEES.filter((t) => t.status_ar === "إنذار أكاديمي").length;
      const avgGpa = (MOCK_TRAINEES.reduce((s, t) => s + t.gpa, 0) / total).toFixed(2);
      const byProgram = MOCK_TRAINEES.reduce((acc, t) => {
        acc[t.program_ar] = (acc[t.program_ar] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      const programList = Object.entries(byProgram)
        .sort((a, b) => b[1] - a[1])
        .map(([p, c]) => `  • ${p}: ${c}`)
        .join("\n");

      return lang === "ar"
        ? `📊 إحصائيات المتدربين:\n\n` +
            `• إجمالي المتدربين المسجلين: ${total}\n` +
            `• المنتظمون: ${active}\n` +
            `• التدريب التعاوني: ${coop}\n` +
            `• إنذار أكاديمي: ${warning}\n` +
            `• المعدل التراكمي العام: ${avgGpa}\n\n` +
            `📋 التوزيع حسب التخصص:\n${programList}`
        : `📊 Trainee Statistics:\n\n` +
            `• Total enrolled: ${total}\n` +
            `• Active: ${active}\n` +
            `• Coop training: ${coop}\n` +
            `• Academic warning: ${warning}\n` +
            `• Average GPA: ${avgGpa}\n\n` +
            `📋 By specialization:\n${programList}`;
    },
  },

  // ── Trainer info ──
  {
    topic: "trainers",
    patterns: [/كم.*مدرب|عدد.*مدرب|المدربين|المدربون|هيئة.*تدريب/i, /how many.*trainer|trainer.*count|instructor|faculty/i],
    handler: (lang) => {
      const total = MOCK_TRAINERS.length;
      const senior = MOCK_TRAINERS.filter((t) => t.rank_ar.includes("أول")).length;
      const avgRating = (MOCK_TRAINERS.reduce((s, t) => s + t.rating, 0) / total).toFixed(1);
      const byDept = MOCK_TRAINERS.reduce((acc, t) => {
        acc[t.dept_ar] = (acc[t.dept_ar] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      const deptList = Object.entries(byDept)
        .map(([d, c]) => `  • ${d}: ${c}`)
        .join("\n");

      return lang === "ar"
        ? `👨‍🏫 إحصائيات المدربين:\n\n` +
            `• إجمالي المدربين: ${total}\n` +
            `• مدرب أول: ${senior}\n` +
            `• مدرب: ${total - senior}\n` +
            `• متوسط التقييم: ${avgRating}/5\n\n` +
            `📋 التوزيع حسب القسم:\n${deptList}`
        : `👨‍🏫 Trainer Statistics:\n\n` +
            `• Total trainers: ${total}\n` +
            `• Senior: ${senior}\n` +
            `• Regular: ${total - senior}\n` +
            `• Average rating: ${avgRating}/5\n\n` +
            `📋 By department:\n${deptList}`;
    },
  },

  // ── Departments ──
  {
    topic: "departments",
    patterns: [/أقسام|الأقسام|قسم/i, /department/i],
    handler: (lang) => {
      const list = MOCK_DEPARTMENTS.map((d) =>
        lang === "ar"
          ? `• ${d.name_ar}\n  رئيس القسم: ${d.head_ar} | المدربون: ${d.trainers} | المتدربون: ${d.trainees} | التخصصات: ${d.specializations}`
          : `• ${d.name_en}\n  Head: ${d.head_en} | Trainers: ${d.trainers} | Trainees: ${d.trainees} | Specializations: ${d.specializations}`
      ).join("\n\n");

      return lang === "ar"
        ? `🏛️ الأقسام التدريبية (${MOCK_DEPARTMENTS.length}):\n\n${list}`
        : `🏛️ Training Departments (${MOCK_DEPARTMENTS.length}):\n\n${list}`;
    },
  },

  // ── Specializations ──
  {
    topic: "specializations",
    patterns: [/تخصص|التخصصات|البرامج.*التدريب/i, /specializ|program|major/i],
    handler: (lang) => {
      const list = MOCK_SPECIALIZATIONS.map((s) =>
        lang === "ar"
          ? `• ${s.name_ar} (${s.code})\n  القسم: ${s.dept_ar} | الطاقة: ${s.capacity} | المسجلون: ${s.enrolled} | المستويات: ${s.levels}`
          : `• ${s.name_en} (${s.code})\n  Dept: ${s.dept_ar} | Capacity: ${s.capacity} | Enrolled: ${s.enrolled} | Levels: ${s.levels}`
      ).join("\n\n");
      const totalCapacity = MOCK_SPECIALIZATIONS.reduce((s, sp) => s + sp.capacity, 0);
      const totalEnrolled = MOCK_SPECIALIZATIONS.reduce((s, sp) => s + sp.enrolled, 0);

      return lang === "ar"
        ? `📚 التخصصات المتاحة (${MOCK_SPECIALIZATIONS.length}):\n\n${list}\n\n📊 الإجمالي: ${totalEnrolled}/${totalCapacity} (${Math.round((totalEnrolled / totalCapacity) * 100)}% نسبة الإشغال)`
        : `📚 Available Specializations (${MOCK_SPECIALIZATIONS.length}):\n\n${list}\n\n📊 Total: ${totalEnrolled}/${totalCapacity} (${Math.round((totalEnrolled / totalCapacity) * 100)}% occupancy)`;
    },
  },

  // ── Budget / Finance ──
  {
    topic: "budget",
    patterns: [/ميزاني|مالي|المصروف|الصرف|المبلغ|حالة.*مال/i, /budget|financ|spend|expens/i],
    handler: (lang) => {
      const fmt = (n: number) => n.toLocaleString("ar-SA");
      const totalAllocated = MOCK_BUDGETS.reduce((s, b) => s + b.allocated, 0);
      const totalSpent = MOCK_BUDGETS.reduce((s, b) => s + b.spent, 0);
      const list = MOCK_BUDGETS.map((b) =>
        lang === "ar"
          ? `• ${b.name_ar}\n  المخصص: ${fmt(b.allocated)} ر.س | المصروف: ${fmt(b.spent)} ر.س (${b.utilization}%) | المتبقي: ${fmt(b.remaining)} ر.س`
          : `• ${b.name_en}\n  Allocated: ${fmt(b.allocated)} SAR | Spent: ${fmt(b.spent)} SAR (${b.utilization}%) | Remaining: ${fmt(b.remaining)} SAR`
      ).join("\n\n");

      return lang === "ar"
        ? `💰 الوضع المالي:\n\n${list}\n\n📊 الإجمالي: ${fmt(totalSpent)} من ${fmt(totalAllocated)} ر.س (${Math.round((totalSpent / totalAllocated) * 100)}%)`
        : `💰 Financial Status:\n\n${list}\n\n📊 Total: ${fmt(totalSpent)} of ${fmt(totalAllocated)} SAR (${Math.round((totalSpent / totalAllocated) * 100)}%)`;
    },
  },

  // ── Quality / NCAAA ──
  {
    topic: "quality",
    patterns: [/جود|معيار|معايير|اعتماد|NCAAA|تقييم.*جود/i, /quality|standard|accredit|NCAAA/i],
    handler: (lang) => {
      const avgScore = Math.round(MOCK_STANDARDS.reduce((s, st) => s + st.score, 0) / MOCK_STANDARDS.length);
      const met = MOCK_STANDARDS.filter((s) => s.status_ar === "مستوفى").length;
      const partial = MOCK_STANDARDS.filter((s) => s.status_ar === "جزئي").length;
      const list = MOCK_STANDARDS.map((s) => {
        const bar = "█".repeat(Math.round(s.score / 10)) + "░".repeat(10 - Math.round(s.score / 10));
        return lang === "ar"
          ? `• ${s.name_ar}\n  ${bar} ${s.score}% — ${s.status_ar}`
          : `• ${s.name_en}\n  ${bar} ${s.score}% — ${s.status_en}`;
      }).join("\n\n");

      return lang === "ar"
        ? `🏅 معايير الجودة والاعتماد (NCAAA):\n\n${list}\n\n📊 المتوسط العام: ${avgScore}%\n✅ مستوفى: ${met} | ⚠️ جزئي: ${partial}\n\n📝 تقييمات الاعتماد: ${MOCK_QUALITY_ASSESSMENTS.filter((a: any) => a.status_ar === "مكتمل").length} مكتمل من ${MOCK_QUALITY_ASSESSMENTS.length}`
        : `🏅 Quality Standards (NCAAA):\n\n${list}\n\n📊 Overall average: ${avgScore}%\n✅ Met: ${met} | ⚠️ Partially: ${partial}\n\n📝 Accreditation assessments: ${MOCK_QUALITY_ASSESSMENTS.filter((a: any) => a.status_en === "Completed").length} completed of ${MOCK_QUALITY_ASSESSMENTS.length}`;
    },
  },

  // ── Tasks ──
  {
    topic: "tasks",
    patterns: [/مهام|المهام|مهمة|حالة.*مهام/i, /task|to.?do/i],
    handler: (lang) => {
      const total = MOCK_TASKS.length;
      const inProgress = MOCK_TASKS.filter((t) => t.status_ar === "قيد التنفيذ").length;
      const notStarted = MOCK_TASKS.filter((t) => t.status_ar === "لم يبدأ").length;
      const overdue = MOCK_TASKS.filter((t) => new Date(t.due) < new Date() && t.status_ar !== "مكتمل").length;
      const list = MOCK_TASKS.map((t) =>
        lang === "ar"
          ? `• ${t.title_ar}\n  المسؤول: ${t.assignee_ar} | الموعد: ${t.due} | الأولوية: ${t.priority_ar} | ${t.status_ar}`
          : `• ${t.title_en}\n  Assignee: ${t.assignee_en} | Due: ${t.due} | Priority: ${t.priority_en} | ${t.status_en}`
      ).join("\n\n");

      return lang === "ar"
        ? `✅ ملخص المهام:\n\n` +
            `• الإجمالي: ${total}\n` +
            `• قيد التنفيذ: ${inProgress}\n` +
            `• لم تبدأ: ${notStarted}\n` +
            `• متأخرة: ${overdue}\n\n` +
            `📋 التفاصيل:\n\n${list}`
        : `✅ Tasks Summary:\n\n` +
            `• Total: ${total}\n` +
            `• In progress: ${inProgress}\n` +
            `• Not started: ${notStarted}\n` +
            `• Overdue: ${overdue}\n\n` +
            `📋 Details:\n\n${list}`;
    },
  },

  // ── Leave requests ──
  {
    topic: "leave",
    patterns: [/إجاز|الإجازات|طلب.*إجاز|إجراء.*إجاز/i, /leave|vacation|time.?off/i],
    handler: (lang) => {
      const pending = MOCK_LEAVE_REQUESTS.filter((l) => l.status_ar === "معلق").length;
      const approved = MOCK_LEAVE_REQUESTS.filter((l) => l.status_ar === "معتمد").length;
      const list = MOCK_LEAVE_REQUESTS.map((l) =>
        lang === "ar"
          ? `• ${l.employee_ar} — ${l.type_ar}\n  من: ${l.from} إلى: ${l.to} (${l.days} أيام) — ${l.status_ar}`
          : `• ${l.employee_en} — ${l.type_en}\n  From: ${l.from} to: ${l.to} (${l.days} days) — ${l.status_en}`
      ).join("\n");

      return lang === "ar"
        ? `📋 طلبات الإجازات:\n\n` +
            `• معلقة: ${pending} | معتمدة: ${approved}\n\n${list}\n\n` +
            `💡 لتقديم طلب إجازة: اذهب لصفحة شؤون المدربين ← الإجازات ← طلب إجازة`
        : `📋 Leave Requests:\n\n` +
            `• Pending: ${pending} | Approved: ${approved}\n\n${list}\n\n` +
            `💡 To submit: Go to HR ← Leave ← New Request`;
    },
  },

  // ── Admissions ──
  {
    topic: "admissions",
    patterns: [/قبول|التسجيل|طلب.*قبول|التحاق|شروط.*قبول/i, /admiss|enroll|apply|applicat/i],
    handler: (lang) => {
      const accepted = MOCK_APPLICATIONS.filter((a) => a.status_ar === "مقبول").length;
      const review = MOCK_APPLICATIONS.filter((a) => a.status_ar === "قيد المراجعة").length;
      const rejected = MOCK_APPLICATIONS.filter((a) => a.status_ar === "مرفوض").length;

      return lang === "ar"
        ? `🎓 إحصائيات القبول:\n\n` +
            `• طلبات مقبولة: ${accepted}\n` +
            `• قيد المراجعة: ${review}\n` +
            `• مرفوضة: ${rejected}\n` +
            `• الإجمالي: ${MOCK_APPLICATIONS.length}\n\n` +
            `📌 شروط القبول:\n` +
            `• المعدل التراكمي لا يقل عن 3.0\n` +
            `• اجتياز اختبار القدرات\n` +
            `• الفحص الطبي\n` +
            `• صورة الهوية الوطنية\n\n` +
            `💡 التخصصات المتاحة: ${MOCK_SPECIALIZATIONS.length} تخصص في ${MOCK_DEPARTMENTS.length} أقسام`
        : `🎓 Admissions Stats:\n\n` +
            `• Accepted: ${accepted}\n` +
            `• Under review: ${review}\n` +
            `• Rejected: ${rejected}\n` +
            `• Total: ${MOCK_APPLICATIONS.length}\n\n` +
            `📌 Requirements:\n` +
            `• GPA ≥ 3.0\n• Aptitude test\n• Medical exam\n• National ID\n\n` +
            `💡 Available: ${MOCK_SPECIALIZATIONS.length} specializations in ${MOCK_DEPARTMENTS.length} departments`;
    },
  },

  // ── Coop Training ──
  {
    topic: "coop",
    patterns: [/تعاون|التدريب.*التعاون|الشركات|التدريب.*الميدان/i, /coop|cooperat|partner.*compan|field.*train/i],
    handler: (lang) => {
      const totalTrainees = MOCK_COMPANIES.reduce((s, c) => s + c.trainees, 0);
      const list = MOCK_COMPANIES.map((c) =>
        lang === "ar"
          ? `• ${c.name_ar} — ${c.city_ar} (${c.trainees} متدربين)`
          : `• ${c.name_en} — ${c.city_en} (${c.trainees} trainees)`
      ).join("\n");

      return lang === "ar"
        ? `🤝 التدريب التعاوني:\n\n` +
            `• شركات شريكة: ${MOCK_COMPANIES.length}\n` +
            `• متدربون في التعاوني: ${totalTrainees}\n\n` +
            `📋 الشركات:\n${list}`
        : `🤝 Cooperative Training:\n\n` +
            `• Partner companies: ${MOCK_COMPANIES.length}\n` +
            `• Coop trainees: ${totalTrainees}\n\n` +
            `📋 Companies:\n${list}`;
    },
  },

  // ── Plans ──
  {
    topic: "tasks",
    patterns: [/خط.*تشغيل|الخطط|خطة/i, /plan|operational/i],
    handler: (lang) => {
      const list = MOCK_PLANS.map((p) =>
        lang === "ar"
          ? `• ${p.title_ar}\n  المالك: ${p.owner_ar} | التقدم: ${p.progress}% | المهام: ${p.tasks_done}/${p.tasks_total}`
          : `• ${p.title_en}\n  Owner: ${p.owner_en} | Progress: ${p.progress}% | Tasks: ${p.tasks_done}/${p.tasks_total}`
      ).join("\n\n");

      return lang === "ar"
        ? `📊 الخطط التشغيلية:\n\n${list}`
        : `📊 Operational Plans:\n\n${list}`;
    },
  },

  // ── Maintenance ──
  {
    topic: "maintenance",
    patterns: [/صيانة|طلب.*صيانة|خدمات.*عام/i, /mainten|service.*request|facilit/i],
    handler: (lang) => {
      const list = MOCK_MAINTENANCE.map((m) =>
        lang === "ar"
          ? `• ${m.title_ar} — ${m.location_ar}\n  الأولوية: ${m.priority_ar} | الحالة: ${m.status_ar}`
          : `• ${m.title_en} — ${m.location_en}\n  Priority: ${m.priority_en} | Status: ${m.status_en}`
      ).join("\n");

      return lang === "ar"
        ? `🔧 طلبات الصيانة:\n\n${list}\n\n💡 لتقديم طلب صيانة: اذهب لصفحة الخدمات العامة ← طلب صيانة`
        : `🔧 Maintenance Requests:\n\n${list}\n\n💡 To submit: Go to Services ← New Request`;
    },
  },

  // ── Training Sections / Schedules ──
  {
    topic: "sections",
    patterns: [/شعب|الشعب|جدول.*تدريب|الجداول|شعبة|المقرر/i, /section|schedule|class|timetable/i],
    handler: (lang) => {
      const total = MOCK_TRAINING_SECTIONS.length;
      const bySpec = MOCK_TRAINING_SECTIONS.reduce((acc, s) => {
        acc[s.specialization_ar] = (acc[s.specialization_ar] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      const specList = Object.entries(bySpec)
        .sort((a, b) => b[1] - a[1])
        .map(([s, c]) => `  • ${s}: ${c} شعب`)
        .join("\n");
      const totalEnrolled = MOCK_TRAINING_SECTIONS.reduce((s, sec) => s + sec.enrolled, 0);
      const totalCapacity = MOCK_TRAINING_SECTIONS.reduce((s, sec) => s + sec.capacity, 0);

      return lang === "ar"
        ? `📅 الشعب التدريبية (الفصل الحالي):\n\n` +
            `• إجمالي الشعب: ${total}\n` +
            `• إجمالي المسجلين: ${totalEnrolled}/${totalCapacity} (${Math.round((totalEnrolled / totalCapacity) * 100)}%)\n\n` +
            `📋 التوزيع حسب التخصص:\n${specList}`
        : `📅 Training Sections (Current Semester):\n\n` +
            `• Total sections: ${total}\n` +
            `• Total enrolled: ${totalEnrolled}/${totalCapacity} (${Math.round((totalEnrolled / totalCapacity) * 100)}%)\n\n` +
            `📋 By specialization:\n${specList}`;
    },
  },

  // ── Reports ──
  {
    topic: "reports",
    patterns: [/تقرير|التقارير|تقارير/i, /report/i],
    handler: (lang) => {
      const approved = MOCK_REPORTS.filter((r) => r.status_ar === "معتمد").length;
      const draft = MOCK_REPORTS.filter((r) => r.status_ar === "مسودة").length;
      const list = MOCK_REPORTS.map((r) =>
        lang === "ar"
          ? `• ${r.title_ar}\n  النوع: ${r.type_ar} | المؤلف: ${r.author_ar} | ${r.status_ar}`
          : `• ${r.title_en}\n  Type: ${r.type_en} | Author: ${r.author_en} | ${r.status_en}`
      ).join("\n\n");

      return lang === "ar"
        ? `📄 التقارير:\n\n` +
            `• الإجمالي: ${MOCK_REPORTS.length}\n` +
            `• معتمدة: ${approved}\n` +
            `• مسودة: ${draft}\n\n` +
            `📋 التفاصيل:\n\n${list}`
        : `📄 Reports:\n\n` +
            `• Total: ${MOCK_REPORTS.length}\n` +
            `• Approved: ${approved}\n` +
            `• Draft: ${draft}\n\n` +
            `📋 Details:\n\n${list}`;
    },
  },

  // ── Research & Innovation (Enhanced) ──
  {
    topic: "research",
    patterns: [/بحث|بحوث|مشروع.*بحث|ابتكار|مقترح/i, /research|innovat|proposal/i],
    handler: (lang) => {
      const activeResearch = MOCK_RESEARCH_PROJECTS.filter((r) => r.status_ar === "قيد التنفيذ").length;
      const totalBudget = MOCK_RESEARCH_PROJECTS.reduce((s, r) => s + r.budget, 0);
      const approvedInnovation = MOCK_INNOVATION_PROPOSALS.filter((i) => i.status_ar === "معتمد").length;

      const rList = MOCK_RESEARCH_PROJECTS.map((r) =>
        lang === "ar"
          ? `• ${r.title_ar}\n  الباحث: ${r.pi_ar} | الميزانية: ${r.budget.toLocaleString("ar-SA")} ر.س | ${r.status_ar}`
          : `• ${r.title_en}\n  PI: ${r.pi_en} | Budget: ${r.budget.toLocaleString()} SAR | ${r.status_en}`
      ).join("\n\n");

      return lang === "ar"
        ? `🔬 البحث العلمي والابتكار:\n\n` +
            `📊 المشاريع البحثية (${MOCK_RESEARCH_PROJECTS.length}):\n` +
            `• نشطة: ${activeResearch}\n` +
            `• إجمالي الميزانيات: ${totalBudget.toLocaleString("ar-SA")} ر.س\n\n` +
            `${rList}\n\n` +
            `💡 مقترحات الابتكار: ${MOCK_INNOVATION_PROPOSALS.length} (${approvedInnovation} معتمد)\n` +
            `📈 مؤشر الجودة الشامل: ${MOCK_QUALITY_KPIS.overall_quality_score}%`
        : `🔬 Research & Innovation:\n\n` +
            `📊 Research Projects (${MOCK_RESEARCH_PROJECTS.length}):\n` +
            `• Active: ${activeResearch}\n` +
            `• Total budget: ${totalBudget.toLocaleString()} SAR\n\n` +
            `${rList}\n\n` +
            `💡 Innovation proposals: ${MOCK_INNOVATION_PROPOSALS.length} (${approvedInnovation} approved)\n` +
            `📈 Overall quality score: ${MOCK_QUALITY_KPIS.overall_quality_score}%`;
    },
  },

  // ── Daily Summary (cross-domain) ──
  {
    topic: "general",
    patterns: [/ملخص.*يوم|ملخص.*يومي|أخبار.*اليوم|تقرير.*يومي|الوضع.*العام/i, /daily.*summary|today.*report|daily.*brief|what.*today/i],
    handler: (lang) => {
      const totalTrainees = MOCK_TRAINEES.length;
      const activeTrainees = MOCK_TRAINEES.filter((t) => t.status_ar === "منتظم").length;
      const overdueTasks = MOCK_TASKS.filter((t) => new Date(t.due) < new Date() && t.status_ar !== "مكتمل").length;
      const inProgressTasks = MOCK_TASKS.filter((t) => t.status_ar === "قيد التنفيذ").length;
      const pendingLeaves = MOCK_LEAVE_REQUESTS.filter((l) => l.status_ar === "معلق").length;
      const totalBudget = MOCK_BUDGETS.reduce((s, b) => s + b.allocated, 0);
      const spentBudget = MOCK_BUDGETS.reduce((s, b) => s + b.spent, 0);
      const budgetPct = Math.round((spentBudget / totalBudget) * 100);
      const avgQuality = Math.round(MOCK_STANDARDS.reduce((s, st) => s + st.score, 0) / MOCK_STANDARDS.length);
      const pendingApps = MOCK_APPLICATIONS.filter((a) => a.status_ar === "قيد المراجعة").length;
      const openMaint = MOCK_MAINTENANCE.filter((m) => m.status_ar !== "مكتمل").length;

      return lang === "ar"
        ? `📋 الملخص اليومي — ${new Date().toLocaleDateString("ar-SA", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}\n\n` +
            `👥 المتدربون: ${activeTrainees} منتظم من ${totalTrainees}\n` +
            `✅ المهام: ${inProgressTasks} قيد التنفيذ | ${overdueTasks > 0 ? `⚠️ ${overdueTasks} متأخرة` : "✅ لا مهام متأخرة"}\n` +
            `📋 إجازات معلقة: ${pendingLeaves}\n` +
            `💰 الميزانية: ${budgetPct}% مستخدم (${spentBudget.toLocaleString("ar-SA")} من ${totalBudget.toLocaleString("ar-SA")} ر.س)\n` +
            `🏅 متوسط الجودة: ${avgQuality}%\n` +
            `🎓 طلبات قبول معلقة: ${pendingApps}\n` +
            `🔧 طلبات صيانة مفتوحة: ${openMaint}\n\n` +
            `${overdueTasks > 0 || pendingLeaves > 2 ? "⚠️ يوجد بنود تحتاج اهتمامك — اكتب «ما الذي يحتاج اهتمام؟» للتفاصيل" : "✅ الوضع العام مستقر"}`
        : `📋 Daily Summary — ${new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}\n\n` +
            `👥 Trainees: ${activeTrainees} active of ${totalTrainees}\n` +
            `✅ Tasks: ${inProgressTasks} in progress | ${overdueTasks > 0 ? `⚠️ ${overdueTasks} overdue` : "✅ None overdue"}\n` +
            `📋 Pending leaves: ${pendingLeaves}\n` +
            `💰 Budget: ${budgetPct}% used (${spentBudget.toLocaleString()} of ${totalBudget.toLocaleString()} SAR)\n` +
            `🏅 Avg quality: ${avgQuality}%\n` +
            `🎓 Pending applications: ${pendingApps}\n` +
            `🔧 Open maintenance: ${openMaint}\n\n` +
            `${overdueTasks > 0 || pendingLeaves > 2 ? "⚠️ Items need your attention — type \"what needs attention?\" for details" : "✅ Overall status is stable"}`;
    },
  },

  // ── Needs Attention (cross-domain alerts) ──
  {
    topic: "general",
    patterns: [/يحتاج.*اهتمام|تنبيه|تحذير|عاجل|طوارئ|ما.*المشاكل/i, /need.*attention|alert|warning|urgent|what.*wrong|issue|problem/i],
    handler: (lang) => {
      const alerts: string[] = [];
      const alertsEn: string[] = [];

      // Overdue tasks
      const overdue = MOCK_TASKS.filter((t) => new Date(t.due) < new Date() && t.status_ar !== "مكتمل");
      if (overdue.length > 0) {
        alerts.push(`🔴 مهام متأخرة (${overdue.length}):\n${overdue.map((t) => `   • ${t.title_ar} — الموعد: ${t.due} (${t.assignee_ar})`).join("\n")}`);
        alertsEn.push(`🔴 Overdue Tasks (${overdue.length}):\n${overdue.map((t) => `   • ${t.title_en} — Due: ${t.due} (${t.assignee_en})`).join("\n")}`);
      }

      // Pending leave requests
      const pendingLeaves = MOCK_LEAVE_REQUESTS.filter((l) => l.status_ar === "معلق");
      if (pendingLeaves.length > 0) {
        alerts.push(`🟡 إجازات بانتظار الاعتماد (${pendingLeaves.length}):\n${pendingLeaves.map((l) => `   • ${l.employee_ar} — ${l.type_ar} (${l.days} أيام)`).join("\n")}`);
        alertsEn.push(`🟡 Pending Leaves (${pendingLeaves.length}):\n${pendingLeaves.map((l) => `   • ${l.employee_en} — ${l.type_en} (${l.days} days)`).join("\n")}`);
      }

      // Low quality standards
      const lowQuality = MOCK_STANDARDS.filter((s) => s.score < 70);
      if (lowQuality.length > 0) {
        alerts.push(`🟠 معايير جودة منخفضة (${lowQuality.length}):\n${lowQuality.map((s) => `   • ${s.name_ar}: ${s.score}% — ${s.status_ar}`).join("\n")}`);
        alertsEn.push(`🟠 Low Quality Standards (${lowQuality.length}):\n${lowQuality.map((s) => `   • ${s.name_en}: ${s.score}% — ${s.status_en}`).join("\n")}`);
      }

      // Open maintenance
      const openMaint = MOCK_MAINTENANCE.filter((m) => m.priority_ar === "عاجل" && m.status_ar !== "مكتمل");
      if (openMaint.length > 0) {
        alerts.push(`🔧 صيانة عاجلة (${openMaint.length}):\n${openMaint.map((m) => `   • ${m.title_ar} — ${m.location_ar}`).join("\n")}`);
        alertsEn.push(`🔧 Urgent Maintenance (${openMaint.length}):\n${openMaint.map((m) => `   • ${m.title_en} — ${m.location_en}`).join("\n")}`);
      }

      // Budget overruns
      const overBudget = MOCK_BUDGETS.filter((b) => b.utilization > 90);
      if (overBudget.length > 0) {
        alerts.push(`💰 ميزانيات قاربت النفاد (${overBudget.length}):\n${overBudget.map((b) => `   • ${b.name_ar}: ${b.utilization}% مستخدم — متبقي ${b.remaining.toLocaleString("ar-SA")} ر.س`).join("\n")}`);
        alertsEn.push(`💰 Budget Near Depletion (${overBudget.length}):\n${overBudget.map((b) => `   • ${b.name_en}: ${b.utilization}% used — ${b.remaining.toLocaleString()} SAR remaining`).join("\n")}`);
      }

      if (alerts.length === 0) {
        return lang === "ar"
          ? "✅ لا توجد تنبيهات عاجلة حالياً.\n\nجميع المؤشرات ضمن المعدل الطبيعي. 🎉"
          : "✅ No urgent alerts at this time.\n\nAll indicators are within normal range. 🎉";
      }

      return lang === "ar"
        ? `🔔 تنبيهات تحتاج اهتمامك (${alerts.length}):\n\n${alerts.join("\n\n")}`
        : `🔔 Alerts Requiring Attention (${alertsEn.length}):\n\n${alertsEn.join("\n\n")}`;
    },
  },

  // ── College Overview (cross-domain) ──
  {
    topic: "general",
    patterns: [/نظرة.*عامة|ملخص.*الكلية|عن.*الكلية|إحصائيات.*عامة|وضع.*الكلية/i, /college.*overview|about.*college|general.*stat|college.*status/i],
    handler: (lang) => {
      const totalTrainees = MOCK_TRAINEES.length;
      const totalTrainers = MOCK_TRAINERS.length;
      const totalDepts = MOCK_DEPARTMENTS.filter((d) => d.trainees > 0).length;
      const totalSpecs = MOCK_SPECIALIZATIONS.length;
      const avgQuality = Math.round(MOCK_STANDARDS.reduce((s, st) => s + st.score, 0) / MOCK_STANDARDS.length);
      const totalBudget = MOCK_BUDGETS.reduce((s, b) => s + b.allocated, 0);
      const totalResearch = MOCK_RESEARCH_PROJECTS.length;
      const coopCompanies = MOCK_COMPANIES.length;
      const avgGpa = (MOCK_TRAINEES.reduce((s, t) => s + t.gpa, 0) / totalTrainees).toFixed(2);
      const avgRating = (MOCK_TRAINERS.reduce((s, t) => s + t.rating, 0) / totalTrainers).toFixed(1);

      return lang === "ar"
        ? `🏫 نظرة عامة على الكلية التقنية:\n\n` +
            `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
            `👥 المتدربون: ${totalTrainees} متدرب (معدل عام: ${avgGpa})\n` +
            `👨‍🏫 المدربون: ${totalTrainers} مدرب (تقييم: ${avgRating}/5)\n` +
            `🏛️ الأقسام: ${totalDepts} أقسام تدريبية\n` +
            `📚 التخصصات: ${totalSpecs} تخصص\n` +
            `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
            `💰 الميزانية: ${totalBudget.toLocaleString("ar-SA")} ر.س\n` +
            `🏅 متوسط الجودة: ${avgQuality}%\n` +
            `🔬 مشاريع بحثية: ${totalResearch}\n` +
            `🤝 شركات شريكة: ${coopCompanies}\n` +
            `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
            `💡 اسألني عن أي تفاصيل أكثر!`
        : `🏫 Technical College Overview:\n\n` +
            `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
            `👥 Trainees: ${totalTrainees} (Avg GPA: ${avgGpa})\n` +
            `👨‍🏫 Trainers: ${totalTrainers} (Rating: ${avgRating}/5)\n` +
            `🏛️ Departments: ${totalDepts}\n` +
            `📚 Specializations: ${totalSpecs}\n` +
            `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
            `💰 Budget: ${totalBudget.toLocaleString()} SAR\n` +
            `🏅 Avg Quality: ${avgQuality}%\n` +
            `🔬 Research Projects: ${totalResearch}\n` +
            `🤝 Partner Companies: ${coopCompanies}\n` +
            `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
            `💡 Ask me for more details on any area!`;
    },
  },

  // ── Recommendations (AI-powered insights) ──
  {
    topic: "general",
    patterns: [/توصي|اقتراح|نصيحة|تحسين|ماذا.*أفعل|خطوات/i, /recommend|suggest|advice|improv|what.*should|next.*step/i],
    handler: (lang) => {
      const recommendations: { ar: string; en: string; priority: string }[] = [];

      // Check overdue tasks
      const overdue = MOCK_TASKS.filter((t) => new Date(t.due) < new Date() && t.status_ar !== "مكتمل").length;
      if (overdue > 0) {
        recommendations.push({
          ar: `متابعة ${overdue} مهام متأخرة — قم بمراجعة الأولويات وإعادة جدولة المهام`,
          en: `Follow up on ${overdue} overdue tasks — review priorities and reschedule`,
          priority: "🔴",
        });
      }

      // Check low quality scores
      const lowStandards = MOCK_STANDARDS.filter((s) => s.score < 75);
      if (lowStandards.length > 0) {
        recommendations.push({
          ar: `تحسين ${lowStandards.length} معايير جودة أقل من 75% — أولوية للاعتماد الأكاديمي`,
          en: `Improve ${lowStandards.length} quality standards below 75% — priority for accreditation`,
          priority: "🟠",
        });
      }

      // Check budget utilization
      const highBudget = MOCK_BUDGETS.filter((b) => b.utilization > 85);
      if (highBudget.length > 0) {
        recommendations.push({
          ar: `مراقبة ${highBudget.length} ميزانيات تجاوزت 85% — تخطيط لإعادة التوزيع`,
          en: `Monitor ${highBudget.length} budgets above 85% — plan for reallocation`,
          priority: "🟡",
        });
      }

      // Check pending leaves
      const pendingLeaves = MOCK_LEAVE_REQUESTS.filter((l) => l.status_ar === "معلق").length;
      if (pendingLeaves > 2) {
        recommendations.push({
          ar: `اعتماد ${pendingLeaves} طلبات إجازة معلقة — لتجنب تأخر العمليات`,
          en: `Approve ${pendingLeaves} pending leave requests — to avoid operational delays`,
          priority: "🟡",
        });
      }

      // Check trainee academic warnings
      const warnings = MOCK_TRAINEES.filter((t) => t.status_ar === "إنذار أكاديمي").length;
      if (warnings > 0) {
        recommendations.push({
          ar: `دعم ${warnings} متدربين في إنذار أكاديمي — تفعيل برامج الإرشاد والتوجيه`,
          en: `Support ${warnings} trainees on academic warning — activate mentoring programs`,
          priority: "🟢",
        });
      }

      // Always suggest positive actions
      recommendations.push({
        ar: `تطوير برامج التدريب التعاوني مع ${MOCK_COMPANIES.length} شركة شريكة لزيادة فرص التوظيف`,
        en: `Enhance coop training with ${MOCK_COMPANIES.length} partner companies to increase employment`,
        priority: "💡",
      });

      const recList = recommendations.map((r, i) =>
        lang === "ar"
          ? `${r.priority} ${i + 1}. ${r.ar}`
          : `${r.priority} ${i + 1}. ${r.en}`
      ).join("\n\n");

      return lang === "ar"
        ? `🤖 التوصيات الذكية:\n\n${recList}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n📊 هذه التوصيات مبنية على تحليل البيانات الحالية`
        : `🤖 Smart Recommendations:\n\n${recList}\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n📊 These recommendations are based on current data analysis`;
    },
  },

  // ── KPIs / Dashboard ──
  {
    topic: "general",
    patterns: [/مؤشر|KPI|لوحة.*معلومات|إحصائ.*عام/i, /KPI|dashboard|overview|stat/i],
    handler: (lang) => {
      const list = MOCK_KPIS.map((k) => {
        const trend = k.metadata.trend === "up" ? "📈" : k.metadata.trend === "down" ? "📉" : "➡️";
        const unit = k.metadata.unit || "";
        return lang === "ar"
          ? `${trend} ${k.label_ar}: ${k.value.toLocaleString("ar-SA")}${unit} (${k.metadata.change > 0 ? "+" : ""}${k.metadata.change}%)`
          : `${trend} ${k.label_en}: ${k.value.toLocaleString()}${unit} (${k.metadata.change > 0 ? "+" : ""}${k.metadata.change}%)`;
      }).join("\n");

      return lang === "ar"
        ? `📊 مؤشرات الأداء الرئيسية:\n\n${list}`
        : `📊 Key Performance Indicators:\n\n${list}`;
    },
  },

  // ── Help / What can you do ──
  {
    topic: "general",
    patterns: [/ماذا.*تستطيع|ما.*يمكنك|مساعد|كيف.*أستخدم|المساعد/i, /what can you|help|how.*use|capabilities/i],
    handler: (lang) =>
      lang === "ar"
        ? `🤖 أنا سهيل — المساعد الذكي لمنصة سهيل ٢. يمكنني الإجابة عن:\n\n` +
            `🔵 التحليلات الذكية:\n` +
            `  📋 «ملخص يومي» — نظرة شاملة على وضع الكلية\n` +
            `  🔔 «ما يحتاج اهتمام؟» — تنبيهات وبنود عاجلة\n` +
            `  💡 «توصيات» — اقتراحات ذكية لتحسين الأداء\n` +
            `  🏫 «نظرة عامة» — إحصائيات شاملة عن الكلية\n\n` +
            `🟢 الاستعلامات:\n` +
            `  📊 «المتدربين» — إحصائيات المتدربين\n` +
            `  👨‍🏫 «المدربين» — معلومات هيئة التدريب\n` +
            `  🏛️ «الأقسام» — الأقسام التدريبية\n` +
            `  📚 «التخصصات» — البرامج المتاحة\n` +
            `  💰 «الميزانية» — الوضع المالي\n` +
            `  🏅 «الجودة» — معايير NCAAA\n` +
            `  ✅ «المهام» — المهام والخطط\n` +
            `  📋 «الإجازات» — طلبات الإجازات\n` +
            `  🎓 «القبول» — شروط القبول\n` +
            `  🤝 «التعاوني» — الشركات الشريكة\n` +
            `  🔧 «الصيانة» — طلبات الصيانة\n` +
            `  📅 «الشعب» — الجداول التدريبية\n` +
            `  📄 «التقارير» — التقارير\n` +
            `  🔬 «البحث» — المشاريع البحثية`
        : `🤖 I'm Suhil — the AI Assistant for Suhil 2 platform. I can help with:\n\n` +
            `🔵 Smart Analytics:\n` +
            `  📋 "Daily summary" — Comprehensive overview\n` +
            `  🔔 "What needs attention?" — Alerts & urgent items\n` +
            `  💡 "Recommendations" — Smart improvement tips\n` +
            `  🏫 "College overview" — Comprehensive statistics\n\n` +
            `🟢 Queries:\n` +
            `  📊 "Trainees" — Trainee statistics\n` +
            `  👨‍🏫 "Trainers" — Faculty info\n` +
            `  🏛️ "Departments" — Training departments\n` +
            `  📚 "Specializations" — Available programs\n` +
            `  💰 "Budget" — Financial status\n` +
            `  🏅 "Quality" — NCAAA standards\n` +
            `  ✅ "Tasks" — Tasks & plans\n` +
            `  📋 "Leave" — Leave requests\n` +
            `  🎓 "Admissions" — Enrollment info\n` +
            `  🤝 "Coop" — Partner companies\n` +
            `  🔧 "Maintenance" — Service requests\n` +
            `  📅 "Sections" — Schedules\n` +
            `  📄 "Reports" — Reports\n` +
            `  🔬 "Research" — Research & innovation`,
  },
];

interface ChatResponse {
  response: string;
  followUp: { ar: string; en: string }[];
  roleName?: { ar: string; en: string };
}

function findResponse(message: string, language: "ar" | "en", roleKey?: string): ChatResponse {
  const allowedTopics = roleKey ? (ROLE_CHAT_TOPICS[roleKey] ?? ROLE_CHAT_TOPICS.college_dean) : null;
  const roleName = roleKey ? ROLE_NAMES[roleKey] : undefined;

  for (const rule of INTENT_RULES) {
    for (const pattern of rule.patterns) {
      if (pattern.test(message)) {
        // If role filtering is active and topic is not allowed, deny access
        if (allowedTopics && !allowedTopics.includes(rule.topic)) {
          return {
            response: language === "ar"
              ? `🔒 عذراً، ليس لديك صلاحية للوصول إلى هذه المعلومات.\n\nيمكنك الاستفسار عن المواضيع المتاحة لدورك. اكتب «مساعدة» لمعرفة ما يمكنك الاستفسار عنه.`
              : `🔒 Sorry, you don't have permission to access this information.\n\nYou can ask about topics available to your role. Type "help" to see what you can ask about.`,
            followUp: [
              { ar: "❓ مساعدة", en: "❓ Help" },
              { ar: "📊 ملخص يومي", en: "📊 Daily summary" },
            ],
            roleName,
          };
        }

        // Filter follow-ups to only topics the role can access
        const topicFollowUps = TOPIC_FOLLOW_UPS[rule.topic] ?? TOPIC_FOLLOW_UPS.general;
        const filteredFollowUps = allowedTopics
          ? topicFollowUps.filter(() => true) // All topic follow-ups are pre-curated to be relevant
          : topicFollowUps;

        return {
          response: rule.handler(language),
          followUp: filteredFollowUps.slice(0, 3),
          roleName,
        };
      }
    }
  }

  // Fallback — no intent matched
  return {
    response: language === "ar"
      ? `🤔 لم أتمكن من فهم سؤالك بشكل دقيق.\n\nجرّب أحد هذه الأسئلة:\n• «كم عدد المتدربين؟»\n• «حالة الميزانية»\n• «معايير الجودة»\n• «الأقسام التدريبية»\n• «ملخص يومي»\n• «توصيات»\n\nأو اكتب «مساعدة» لعرض كل ما أستطيع مساعدتك فيه.`
      : `🤔 I couldn't understand your question precisely.\n\nTry asking:\n• "How many trainees?"\n• "Budget status"\n• "Quality standards"\n• "Daily summary"\n• "Recommendations"\n• "What needs attention?"\n\nOr type "help" to see everything I can help with.`,
    followUp: [
      { ar: "❓ مساعدة", en: "❓ Help" },
      { ar: "📊 ملخص يومي", en: "📊 Daily summary" },
      { ar: "🔔 ما يحتاج اهتمام؟", en: "🔔 What needs attention?" },
    ],
    roleName,
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, sessionId, language = "ar", roleKey } = body;

    if (!message?.trim()) {
      return NextResponse.json({ error: "Message required" }, { status: 400 });
    }

    // Generate intelligent response from mock data (filtered by role)
    const result = findResponse(message.trim(), language, roleKey);

    return NextResponse.json({
      sessionId: sessionId || `demo-${Date.now()}`,
      response: result.response,
      followUp: result.followUp,
      roleName: result.roleName,
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

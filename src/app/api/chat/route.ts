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

  // ── KPIs / Dashboard ──
  {
    topic: "general",
    patterns: [/مؤشر|KPI|لوحة.*معلومات|إحصائ.*عام|ملخص/i, /KPI|dashboard|overview|summary|stat/i],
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
        ? `🤖 أنا المساعد الذكي لمنصة سهيل ٢. يمكنني الإجابة عن:\n\n` +
            `📊 «كم عدد المتدربين؟» — إحصائيات المتدربين\n` +
            `👨‍🏫 «المدربين» — معلومات هيئة التدريب\n` +
            `🏛️ «الأقسام» — الأقسام التدريبية\n` +
            `📚 «التخصصات» — البرامج المتاحة\n` +
            `💰 «الميزانية» — الوضع المالي\n` +
            `🏅 «الجودة» — معايير NCAAA\n` +
            `✅ «المهام» — المهام والخطط\n` +
            `📋 «الإجازات» — طلبات الإجازات\n` +
            `🎓 «القبول» — شروط وإحصائيات القبول\n` +
            `🤝 «التدريب التعاوني» — الشركات الشريكة\n` +
            `🔧 «الصيانة» — طلبات الصيانة\n` +
            `📅 «الشعب» — الشعب التدريبية والجداول\n` +
            `📄 «التقارير» — التقارير والإحصائيات\n` +
            `🔬 «البحث العلمي» — المشاريع البحثية والابتكار`
        : `🤖 I'm Suhil 2's AI Assistant. I can answer:\n\n` +
            `📊 "How many trainees?" — Trainee statistics\n` +
            `👨‍🏫 "Trainers" — Faculty info\n` +
            `🏛️ "Departments" — Training departments\n` +
            `📚 "Specializations" — Available programs\n` +
            `💰 "Budget" — Financial status\n` +
            `🏅 "Quality" — NCAAA standards\n` +
            `✅ "Tasks" — Tasks & plans\n` +
            `📋 "Leave" — Leave requests\n` +
            `🎓 "Admissions" — Enrollment info\n` +
            `🤝 "Coop training" — Partner companies\n` +
            `🔧 "Maintenance" — Service requests\n` +
            `📅 "Sections" — Training sections & schedules\n` +
            `📄 "Reports" — Reports & statistics\n` +
            `🔬 "Research" — Research projects & innovation`,
  },
];

function findResponse(message: string, language: "ar" | "en", roleKey?: string): string {
  const allowedTopics = roleKey ? (ROLE_CHAT_TOPICS[roleKey] ?? ROLE_CHAT_TOPICS.college_dean) : null;

  for (const rule of INTENT_RULES) {
    for (const pattern of rule.patterns) {
      if (pattern.test(message)) {
        // If role filtering is active and topic is not allowed, deny access
        if (allowedTopics && !allowedTopics.includes(rule.topic)) {
          return language === "ar"
            ? `🔒 عذراً، ليس لديك صلاحية للوصول إلى هذه المعلومات.\n\nيمكنك الاستفسار عن المواضيع المتاحة لدورك. اكتب «مساعدة» لمعرفة ما يمكنك الاستفسار عنه.`
            : `🔒 Sorry, you don't have permission to access this information.\n\nYou can ask about topics available to your role. Type "help" to see what you can ask about.`;
        }
        return rule.handler(language);
      }
    }
  }

  // Fallback — no intent matched
  return language === "ar"
    ? `🤔 لم أتمكن من فهم سؤالك بشكل دقيق.\n\nجرّب أحد هذه الأسئلة:\n• «كم عدد المتدربين؟»\n• «حالة الميزانية»\n• «معايير الجودة»\n• «الأقسام التدريبية»\n• «التخصصات المتاحة»\n• «المهام»\n\nأو اكتب «مساعدة» لعرض كل ما أستطيع مساعدتك فيه.`
    : `🤔 I couldn't understand your question precisely.\n\nTry asking:\n• "How many trainees?"\n• "Budget status"\n• "Quality standards"\n• "Departments"\n• "Specializations"\n• "Tasks"\n\nOr type "help" to see everything I can help with.`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, sessionId, language = "ar", roleKey } = body;

    if (!message?.trim()) {
      return NextResponse.json({ error: "Message required" }, { status: 400 });
    }

    // Generate intelligent response from mock data (filtered by role)
    const aiResponse = findResponse(message.trim(), language, roleKey);

    return NextResponse.json({
      sessionId: sessionId || `demo-${Date.now()}`,
      response: aiResponse,
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

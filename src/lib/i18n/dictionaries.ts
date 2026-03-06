/**
 * Bilingual dictionary for Arabic (primary) and English.
 * Keys are grouped by feature area.
 */

export type Locale = "ar" | "en";

export interface Dictionary {
  // Common
  appName: string;
  dashboard: string;
  settings: string;
  search: string;
  save: string;
  cancel: string;
  delete: string;
  edit: string;
  create: string;
  close: string;
  loading: string;
  noData: string;
  comingSoon: string;
  back: string;
  next: string;
  previous: string;
  actions: string;
  status: string;

  // Auth
  login: string;
  logout: string;
  email: string;
  password: string;
  loginTitle: string;
  loginDescription: string;

  // Dashboard
  dashboardTitle: string;
  dashboardWelcome: string;
  quickAccess: string;
  recentActivity: string;
  noActivity: string;
  systemHealth: string;

  // Navigation groups
  navMain: string;
  navGovernance: string;
  navTraining: string;
  navTraineeAffairs: string;
  navTrainingAffairs: string;
  navSupport: string;
  navQuality: string;
  navSystem: string;

  // Navigation items
  navDashboard: string;
  navTasks: string;
  navGovernanceCouncils: string;
  navOrgChart: string;
  navHR: string;
  navAdmissions: string;
  navCoopTraining: string;
  navFinance: string;
  navServices: string;
  navQualityResearch: string;
  navTrainingSections: string;
  navChat: string;
  navSettings: string;

  // Modules
  governance: string;
  hr: string;
  admissions: string;
  finance: string;
  services: string;
  coopTraining: string;
  quality: string;
  tasks: string;
  chat: string;

  // Chat
  chatTitle: string;
  chatDescription: string;
  newChat: string;
  chatPlaceholder: string;
  chatThinking: string;
  chatWelcome: string;
  chatConnectionError: string;

  // System
  version: string;
  platform: string;
  database: string;
  notConnected: string;
  operational: string;
  degraded: string;
  down: string;
}

export const dictionaries: Record<Locale, Dictionary> = {
  ar: {
    // Common
    appName: "سهيل ٢",
    dashboard: "لوحة المعلومات",
    settings: "الإعدادات",
    search: "بحث...",
    save: "حفظ",
    cancel: "إلغاء",
    delete: "حذف",
    edit: "تعديل",
    create: "إنشاء",
    close: "إغلاق",
    loading: "جاري التحميل...",
    noData: "لا توجد بيانات",
    comingSoon: "قريباً",
    back: "رجوع",
    next: "التالي",
    previous: "السابق",
    actions: "إجراءات",
    status: "الحالة",

    // Auth
    login: "تسجيل الدخول",
    logout: "تسجيل الخروج",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    loginTitle: "سهيل ٢",
    loginDescription: "سجل الدخول للوصول إلى نظام الإدارة",

    // Dashboard
    dashboardTitle: "لوحة المعلومات",
    dashboardWelcome: "مرحباً بك في منصة سهيل ٢",
    quickAccess: "الوصول السريع",
    recentActivity: "آخر الأنشطة",
    noActivity: "لا توجد أنشطة حالياً",
    systemHealth: "حالة النظام",

    // Navigation groups
    navMain: "الرئيسية",
    navGovernance: "الحوكمة",
    navTraining: "وكالة شؤون المدربين",
    navTraineeAffairs: "وكالة شؤون المتدربين",
    navTrainingAffairs: "وكالة شؤون المدربين",
    navSupport: "الخدمات المساندة",
    navQuality: "وكالة الجودة",
    navSystem: "النظام",

    // Navigation items
    navDashboard: "لوحة المعلومات",
    navTasks: "المهام والخطط",
    navGovernanceCouncils: "الحوكمة والمجالس",
    navOrgChart: "الهيكل التنظيمي",
    navHR: "شؤون المدربين",
    navAdmissions: "القبول والمتدربين",
    navCoopTraining: "التدريب التعاوني",
    navFinance: "الشؤون المالية",
    navServices: "الخدمات العامة",
    navQualityResearch: "وكالة الجودة",
    navTrainingSections: "الشعب التدريبية",
    navChat: "المساعد الذكي",
    navSettings: "الإعدادات",

    // Modules
    governance: "الحوكمة والمجالس",
    hr: "شؤون المدربين",
    admissions: "القبول والمتدربين",
    finance: "الشؤون المالية",
    services: "الخدمات العامة",
    coopTraining: "التدريب التعاوني",
    quality: "الجودة والبحث",
    tasks: "المهام والخطط",
    chat: "المساعد الذكي",

    // Chat
    chatTitle: "المساعد الذكي",
    chatDescription: "اسأل أي سؤال عن أنظمة الكلية",
    newChat: "محادثة جديدة",
    chatPlaceholder: "اكتب سؤالك هنا...",
    chatThinking: "جاري التفكير...",
    chatWelcome: "مرحباً! كيف يمكنني مساعدتك اليوم؟",
    chatConnectionError: "عذراً، حدث خطأ في الاتصال.",

    // System
    version: "الإصدار",
    platform: "المنصة",
    database: "قاعدة البيانات",
    notConnected: "غير متصل",
    operational: "يعمل",
    degraded: "بطيء",
    down: "متوقف",
  },

  en: {
    // Common
    appName: "Suhil 2",
    dashboard: "Dashboard",
    settings: "Settings",
    search: "Search...",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    create: "Create",
    close: "Close",
    loading: "Loading...",
    noData: "No data",
    comingSoon: "Coming soon",
    back: "Back",
    next: "Next",
    previous: "Previous",
    actions: "Actions",
    status: "Status",

    // Auth
    login: "Sign In",
    logout: "Sign Out",
    email: "Email",
    password: "Password",
    loginTitle: "Suhil 2",
    loginDescription: "Sign in to access the management system",

    // Dashboard
    dashboardTitle: "Dashboard",
    dashboardWelcome: "Welcome to Suhil 2 Platform",
    quickAccess: "Quick Access",
    recentActivity: "Recent Activity",
    noActivity: "No recent activity",
    systemHealth: "System Health",

    // Navigation groups
    navMain: "Main",
    navGovernance: "Governance",
    navTraining: "Training Affairs",
    navTraineeAffairs: "Trainee Affairs",
    navTrainingAffairs: "Training Affairs",
    navSupport: "Support Services",
    navQuality: "Quality Agency",
    navSystem: "System",

    // Navigation items
    navDashboard: "Dashboard",
    navTasks: "Tasks & Plans",
    navGovernanceCouncils: "Governance & Councils",
    navOrgChart: "Org Chart",
    navHR: "Staff Affairs",
    navAdmissions: "Admissions & Trainees",
    navCoopTraining: "Coop Training",
    navFinance: "Finance",
    navServices: "General Services",
    navQualityResearch: "Quality",
    navTrainingSections: "Training Sections",
    navChat: "AI Assistant",
    navSettings: "Settings",

    // Modules
    governance: "Governance & Councils",
    hr: "Staff Affairs",
    admissions: "Admissions & Trainees",
    finance: "Finance",
    services: "General Services",
    coopTraining: "Cooperative Training",
    quality: "Quality & Research",
    tasks: "Tasks & Plans",
    chat: "AI Assistant",

    // Chat
    chatTitle: "AI Assistant",
    chatDescription: "Ask any question about college systems",
    newChat: "New Chat",
    chatPlaceholder: "Type your question here...",
    chatThinking: "Thinking...",
    chatWelcome: "Hello! How can I help you today?",
    chatConnectionError: "Sorry, connection error.",

    // System
    version: "Version",
    platform: "Platform",
    database: "Database",
    notConnected: "Not connected",
    operational: "Operational",
    degraded: "Degraded",
    down: "Down",
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export type ActionResult<T = null> =
  | { success: true; data: T }
  | { success: false; error: string };

/**
 * Check if we're in demo/placeholder mode (no real Supabase).
 */
function isDemoMode(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  return !url || url.includes("placeholder");
}

/**
 * Mock data map — maps table names to mock data arrays.
 * Used when Supabase is not configured (demo mode).
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getMockData(table: string): any[] {
  // We use dynamic require to keep the server action lean
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const mock = require("@/lib/mock/data");

  const TABLE_MAP: Record<string, unknown[]> = {
    // ── Governance ────────────────────────────────────────────
    councils: mock.MOCK_COUNCILS.map((c: Record<string, unknown>) => ({
      ...c, name_ar: c.name_ar, council_type: c.type_ar, status: c.status,
      org_unit: { name_ar: "الكلية التقنية" },
    })),
    council_meetings: mock.MOCK_MEETINGS.map((m: Record<string, unknown>) => ({
      ...m, meeting_date: m.date, meeting_time: m.time, status: m.status_ar,
      meeting_number: m.id, council: { name_ar: m.council_ar },
    })),
    council_decisions: mock.MOCK_DECISIONS.map((d: Record<string, unknown>) => ({
      ...d, title: d.title_ar, decision_number: d.id, decision_type: "قرار",
      status: d.status_ar, decision_date: d.date,
      meeting: { meeting_number: "1", council: { name_ar: d.council_ar } },
    })),
    committees: mock.MOCK_COUNCILS
      .filter((c: Record<string, unknown>) => c.type_en === "Committee")
      .map((c: Record<string, unknown>) => ({
        ...c, name_ar: c.name_ar, committee_type: c.type_ar, status: c.status,
        start_date: "2025-09-01", council: { name_ar: "مجلس الكلية" },
      })),

    // ── HR ─────────────────────────────────────────────────────
    leave_requests: mock.MOCK_LEAVE_REQUESTS.map((l: Record<string, unknown>) => ({
      ...l, user: { full_name_ar: l.employee_ar }, leave_type: l.type_ar,
      start_date: l.from, end_date: l.to, status: l.status_ar,
    })),
    attendance_records: mock.MOCK_ATTENDANCE.map((a: Record<string, unknown>) => ({
      ...a, user: { full_name_ar: a.employee_ar }, check_in: a.check_in,
      check_out: a.check_out, status: a.status_ar, date: a.date,
    })),
    training_schedules: [
      { id: "ts-1", trainer: { full_name_ar: "م. خالد القحطاني" }, course_name: "أمن المعلومات", semester: "1447-1", day_of_week: "الأحد", start_time: "08:00", end_time: "10:00", room: "A-101" },
      { id: "ts-2", trainer: { full_name_ar: "أ. محمد الدوسري" }, course_name: "البرمجة بالذكاء الاصطناعي", semester: "1447-1", day_of_week: "الاثنين", start_time: "10:00", end_time: "12:00", room: "B-205" },
      { id: "ts-3", trainer: { full_name_ar: "أ. فهد العتيبي" }, course_name: "إدارة المشاريع", semester: "1447-1", day_of_week: "الثلاثاء", start_time: "12:00", end_time: "14:00", room: "C-110" },
    ],
    performance_evaluations: [
      { id: "pr-1", evaluatee: { full_name_ar: "أ. محمد الدوسري" }, evaluator: { full_name_ar: "م. خالد القحطاني" }, period: "1447-الفصل1", overall_score: 88, status: "completed" },
      { id: "pr-2", evaluatee: { full_name_ar: "م. خالد القحطاني" }, evaluator: { full_name_ar: "أ. فهد العتيبي" }, period: "1447-الفصل1", overall_score: 92, status: "completed" },
      { id: "pr-3", evaluatee: { full_name_ar: "أ. نورة الحربي" }, evaluator: { full_name_ar: "أ. سلطان الغامدي" }, period: "1447-الفصل1", overall_score: null, status: "pending" },
    ],

    // ── Admissions ─────────────────────────────────────────────
    applications: mock.MOCK_APPLICATIONS.map((a: Record<string, unknown>) => ({
      ...a, applicant_name: a.name_ar, national_id: `10${String(Math.floor(Math.random() * 100000000)).padStart(8, "0")}`,
      specialization: { name_ar: a.program_ar }, gpa: a.gpa, status: a.status_ar,
    })),
    trainee_records: mock.MOCK_TRAINEES.map((t: Record<string, unknown>, i: number) => ({
      ...t, trainee_number: `44${7000 + i}`, user: { full_name_ar: t.name_ar },
      specialization: { name_ar: t.program_ar }, current_gpa: t.gpa,
      academic_status: t.status_ar === "منتظم" ? "active" : t.status_ar,
    })),
    specializations: [
      { id: "sp-1", name_ar: "تقنية المعلومات", code: "IT", department: "قسم تقنية المعلومات", max_capacity: 120, is_active: true },
      { id: "sp-2", name_ar: "الشبكات", code: "NET", department: "قسم تقنية المعلومات", max_capacity: 80, is_active: true },
      { id: "sp-3", name_ar: "الإدارة المكتبية", code: "OA", department: "قسم العلوم الإدارية", max_capacity: 60, is_active: true },
      { id: "sp-4", name_ar: "المحاسبة", code: "ACC", department: "قسم العلوم الإدارية", max_capacity: 60, is_active: true },
    ],

    // ── Finance ────────────────────────────────────────────────
    budgets: mock.MOCK_BUDGETS.map((b: Record<string, unknown>) => ({
      ...b, name_ar: b.name_ar, fiscal_year: "1447",
      total_amount: b.allocated, spent_amount: b.spent,
      remaining_amount: b.remaining, status: b.status_ar,
    })),
    financial_transactions: mock.MOCK_TRANSACTIONS.map((t: Record<string, unknown>, i: number) => ({
      ...t, reference_number: `TXN-2026-${String(i + 1).padStart(4, "0")}`,
      transaction_type: t.type_ar === "صرف" ? "expense" : "income",
      amount: t.amount, description: t.description_ar,
      status: t.status_ar, created_at: t.date,
    })),
    purchase_orders: mock.MOCK_PURCHASE_ORDERS.map((p: Record<string, unknown>, i: number) => ({
      ...p, po_number: `PO-2026-${String(i + 1).padStart(3, "0")}`,
      vendor_name: p.vendor_ar, total_amount: p.amount,
      status: p.status_ar, created_at: p.date,
    })),
    warehouse_items: [
      { id: "wi-1", item_code: "IT-LP-001", item_name: "أجهزة حاسب محمول", category: "أجهزة", quantity: 45, min_quantity: 10, unit: "جهاز" },
      { id: "wi-2", item_code: "IT-PR-002", item_name: "طابعات ليزر", category: "أجهزة", quantity: 8, min_quantity: 5, unit: "جهاز" },
      { id: "wi-3", item_code: "OF-PA-001", item_name: "أوراق طباعة A4", category: "مواد مكتبية", quantity: 200, min_quantity: 50, unit: "رزمة" },
      { id: "wi-4", item_code: "NT-CB-001", item_name: "كابلات شبكة Cat6", category: "شبكات", quantity: 3, min_quantity: 10, unit: "صندوق" },
    ],

    // ── Services ───────────────────────────────────────────────
    maintenance_requests: mock.MOCK_MAINTENANCE.map((m: Record<string, unknown>) => ({
      ...m, title: m.title_ar, location: m.location_ar,
      priority: String(m.priority_ar).includes("عاجل") ? "high" : String(m.priority_ar).includes("متوسط") ? "medium" : "low",
      requester: { full_name_ar: "م. خالد القحطاني" },
      status: m.status_ar,
    })),
    safety_inspections: [
      { id: "si-1", inspection_type: "تفتيش دوري", area: "جميع المباني", inspection_date: "2026-03-01", score: 92, status: "completed" },
      { id: "si-2", inspection_type: "تفتيش طوارئ", area: "المبنى الرئيسي", inspection_date: "2026-03-15", score: null, status: "scheduled" },
      { id: "si-3", inspection_type: "تفتيش سلامة", area: "المختبرات", inspection_date: "2026-02-20", score: 88, status: "completed" },
    ],
    security_incidents: [
      { id: "sc-1", incident_type: "محاولة دخول", location: "البوابة الشرقية", reported_at: "2026-03-04T14:30:00", severity: "low", status: "resolved" },
      { id: "sc-2", incident_type: "إنذار حريق", location: "المبنى B", reported_at: "2026-03-02T09:15:00", severity: "high", status: "resolved" },
    ],
    clinic_visits: [
      { id: "cv-1", patient: { full_name_ar: "متدرب — أحمد" }, visit_date: "2026-03-06", complaint: "صداع", diagnosis: "إرهاق", treatment: "راحة + مسكن" },
      { id: "cv-2", patient: { full_name_ar: "موظف — سعيد" }, visit_date: "2026-03-05", complaint: "ألم ظهر", diagnosis: "إجهاد عضلي", treatment: "مسكن + تحويل" },
    ],

    // ── Coop Training ─────────────────────────────────────────
    training_companies: mock.MOCK_COMPANIES.map((c: Record<string, unknown>) => ({
      ...c, name_ar: c.name_ar, sector: "تقنية", city: c.city_ar,
      contact_person: "مسؤول التدريب", max_trainees: c.trainees, is_active: c.status_ar === "نشط",
    })),
    coop_placements: [
      { id: "cp-1", trainee: { full_name_ar: "عادل الشمراني" }, company: { name_ar: "شركة الاتصالات السعودية STC" }, start_date: "2026-01-15", end_date: "2026-06-15", status: "active" },
      { id: "cp-2", trainee: { full_name_ar: "يوسف العمري" }, company: { name_ar: "أرامكو السعودية" }, start_date: "2026-01-20", end_date: "2026-06-20", status: "active" },
    ],
    coop_evaluations: [
      { id: "ce-1", placement: { trainee: { full_name_ar: "عادل الشمراني" }, company: { name_ar: "STC" } }, evaluation_type: "منتصف الفترة", score: 85, created_at: "2026-03-01" },
    ],

    // ── Quality ────────────────────────────────────────────────
    quality_standards: mock.MOCK_STANDARDS.map((s: Record<string, unknown>) => ({
      ...s, name_ar: s.name_ar, category: "معايير NCAAA", weight: 1, is_active: true,
    })),
    quality_assessments: [
      { id: "as-1", standard: { name_ar: "المهمة والحوكمة" }, period: "1447-1", score: 92, assessor: { full_name_ar: "د. سارة المطيري" }, status: "completed" },
      { id: "as-2", standard: { name_ar: "التعليم والتعلم" }, period: "1447-1", score: null, assessor: null, status: "scheduled" },
    ],
    research_projects: [
      { id: "rp-1", title_ar: "أثر التعلم المدمج على التحصيل", pi: { full_name_ar: "د. سارة المطيري" }, start_date: "2026-01-01", budget: 50000, status: "in_progress" },
      { id: "rp-2", title_ar: "تقييم برامج التدريب التقني", pi: { full_name_ar: "م. خالد القحطاني" }, start_date: "2025-09-01", budget: 30000, status: "completed" },
    ],
    innovation_proposals: [
      { id: "in-1", title_ar: "نظام حضور ذكي بالتعرف على الوجه", proposer: { full_name_ar: "م. خالد القحطاني" }, status: "approved", created_at: "2026-02-15" },
      { id: "in-2", title_ar: "تطبيق جوال لتتبع الصيانة", proposer: { full_name_ar: "أ. محمد الدوسري" }, status: "pending", created_at: "2026-03-01" },
    ],

    // ── Tasks & Plans ─────────────────────────────────────────
    tasks: mock.MOCK_TASKS.map((t: Record<string, unknown>) => ({
      ...t, title: t.title_ar, assignee: { full_name_ar: t.assignee_ar },
      plan: { title_ar: "الخطة التشغيلية 1447" },
      due_date: t.due, priority: String(t.priority_ar).includes("عالي") || String(t.priority_ar).includes("عاجل") ? "high" : String(t.priority_ar).includes("متوسط") ? "medium" : "low",
      status: t.status_ar,
    })),
    operational_plans: mock.MOCK_PLANS.map((p: Record<string, unknown>) => ({
      ...p, title_ar: p.title_ar, fiscal_year: "1447",
      completion_percentage: p.progress, status: p.status_ar,
    })),
    reports: [
      { id: "rpt-1", title: "تقرير الأداء الشهري — فبراير", report_type: "monthly", period: "فبراير 2026", status: "approved", created_at: "2026-03-01" },
      { id: "rpt-2", title: "تقرير الأداء الشهري — يناير", report_type: "monthly", period: "يناير 2026", status: "approved", created_at: "2026-02-01" },
      { id: "rpt-3", title: "تقرير ربع سنوي — Q1", report_type: "quarterly", period: "Q1 2026", status: "draft", created_at: "2026-03-05" },
    ],
  };

  return TABLE_MAP[table] ?? [];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function fetchRows<T = any>(
  table: string,
  options?: {
    select?: string;
    orderBy?: string;
    ascending?: boolean;
    limit?: number;
    filters?: Record<string, unknown>;
  }
): Promise<T[]> {
  // In demo mode, return mock data directly
  if (isDemoMode()) {
    const mockData = getMockData(table);
    if (options?.limit) return mockData.slice(0, options.limit) as T[];
    return mockData as T[];
  }

  const supabase = await createServerSupabaseClient();
  let query = supabase
    .from(table)
    .select(options?.select ?? "*")
    .order(options?.orderBy ?? "created_at", {
      ascending: options?.ascending ?? false,
    });

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  if (options?.filters) {
    for (const [key, value] of Object.entries(options.filters)) {
      if (value !== undefined && value !== null && value !== "") {
        query = query.eq(key, value);
      }
    }
  }

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data as T[]) ?? [];
}

export async function fetchRow<T>(
  table: string,
  id: string,
  select?: string
): Promise<T | null> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from(table)
    .select(select ?? "*")
    .eq("id", id)
    .single();
  if (error) return null;
  return data as T;
}

export async function insertRow<T extends Record<string, unknown>>(
  table: string,
  row: T,
  revalidate?: string
): Promise<ActionResult<{ id: string }>> {
  const supabase = await createServerSupabaseClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return { success: false, error: "غير مصرح" };

  const { data, error } = await supabase
    .from(table)
    .insert(row)
    .select("id")
    .single();

  if (error) return { success: false, error: error.message };
  if (revalidate) revalidatePath(revalidate);
  return { success: true, data: data as { id: string } };
}

export async function updateRow<T extends Record<string, unknown>>(
  table: string,
  id: string,
  updates: Partial<T>,
  revalidate?: string
): Promise<ActionResult> {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from(table).update(updates).eq("id", id);
  if (error) return { success: false, error: error.message };
  if (revalidate) revalidatePath(revalidate);
  return { success: true, data: null };
}

export async function deleteRow(
  table: string,
  id: string,
  revalidate?: string
): Promise<ActionResult> {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) return { success: false, error: error.message };
  if (revalidate) revalidatePath(revalidate);
  return { success: true, data: null };
}

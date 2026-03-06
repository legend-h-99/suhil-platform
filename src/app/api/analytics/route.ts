import { createServerSupabaseClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const period =
    request.nextUrl.searchParams.get("period") ?? "current_month";

  // Fetch cached KPI snapshots for this tenant
  const { data: snapshots, error } = await supabase
    .from("kpi_snapshots")
    .select("kpi_key, value, label_ar, label_en, metadata, captured_at")
    .eq("period", period)
    .order("kpi_key");

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // If no snapshots exist yet, return placeholder KPIs
  if (!snapshots || snapshots.length === 0) {
    const placeholders = [
      {
        kpi_key: "active_tasks",
        value: 0,
        label_ar: "المهام النشطة",
        label_en: "Active Tasks",
        metadata: { icon: "CheckSquare", color: "blue" },
      },
      {
        kpi_key: "pending_approvals",
        value: 0,
        label_ar: "طلبات الاعتماد",
        label_en: "Pending Approvals",
        metadata: { icon: "Clock", color: "orange" },
      },
      {
        kpi_key: "operational_plans",
        value: 0,
        label_ar: "الخطط التشغيلية",
        label_en: "Operational Plans",
        metadata: { icon: "FileText", color: "green" },
      },
      {
        kpi_key: "total_trainees",
        value: 0,
        label_ar: "المتدربون",
        label_en: "Trainees",
        metadata: { icon: "Users", color: "purple" },
      },
      {
        kpi_key: "budget_utilization",
        value: 0,
        label_ar: "نسبة صرف الميزانية",
        label_en: "Budget Utilization %",
        metadata: { icon: "DollarSign", color: "emerald", unit: "%" },
      },
      {
        kpi_key: "quality_score",
        value: 0,
        label_ar: "مؤشر الجودة",
        label_en: "Quality Score",
        metadata: { icon: "Shield", color: "indigo", unit: "%" },
      },
    ];
    return NextResponse.json({ kpis: placeholders, period, cached: false });
  }

  return NextResponse.json({ kpis: snapshots, period, cached: true });
}

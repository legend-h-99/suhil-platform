import { MOCK_KPIS } from "@/lib/mock/data";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const period =
    request.nextUrl.searchParams.get("period") ?? "current_month";

  // In production, this would query kpi_snapshots via Supabase.
  // For demo mode, return mock KPIs directly.
  return NextResponse.json({ kpis: MOCK_KPIS, period, cached: false });
}

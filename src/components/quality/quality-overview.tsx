"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface QualityKPIs {
  overall_quality_score: number;
  standards_met: number;
  standards_total: number;
  active_research: number;
  innovation_approved: number;
  assessments_completed: number;
  assessments_total: number;
  next_accreditation: string;
  improvement_plans: number;
  staff_trained_quality: number;
}

interface StandardData {
  name_ar: string;
  score: number;
  status_ar: string;
}

/* ── Custom Y-axis tick: truncate long Arabic names ──────── */
const MAX_LABEL_CHARS = 16;

function TruncatedTick({
  x,
  y,
  payload,
}: // eslint-disable-next-line @typescript-eslint/no-explicit-any
any) {
  const fullName: string = payload?.value ?? "";
  const display =
    fullName.length > MAX_LABEL_CHARS
      ? fullName.slice(0, MAX_LABEL_CHARS) + "…"
      : fullName;

  return (
    <text
      x={x}
      y={y}
      dy={4}
      textAnchor="end"
      fill="#555"
      fontSize={11}
      fontWeight={400}
    >
      {display}
    </text>
  );
}

export function QualityOverview({
  kpis,
  standards,
}: {
  kpis: QualityKPIs;
  standards: StandardData[];
}) {
  const kpiCards = [
    { label: "مؤشر الجودة الشامل", value: `${kpis.overall_quality_score}%`, color: "text-green-600" },
    { label: "المعايير المستوفاة", value: `${kpis.standards_met}/${kpis.standards_total}`, color: "text-blue-600" },
    { label: "التقييمات المكتملة", value: `${kpis.assessments_completed}/${kpis.assessments_total}`, color: "text-purple-600" },
    { label: "البحوث النشطة", value: `${kpis.active_research}`, color: "text-orange-600" },
    { label: "ابتكارات معتمدة", value: `${kpis.innovation_approved}`, color: "text-cyan-600" },
    { label: "خطط تحسين", value: `${kpis.improvement_plans}`, color: "text-indigo-600" },
  ];

  const chartData = standards.map((s) => ({
    name: s.name_ar,
    score: s.score,
    status: s.status_ar,
  }));

  const getBarColor = (score: number) => {
    if (score >= 90) return "#10b981";
    if (score >= 80) return "#3b82f6";
    if (score >= 70) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {kpiCards.map((kpi) => (
          <Card key={kpi.label}>
            <CardContent className="pt-4 pb-3 text-center">
              <p className={`text-2xl font-bold ${kpi.color}`}>{kpi.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{kpi.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Standards Chart */}
      <Card>
        <CardHeader>
          <CardTitle>نتائج تقييم معايير الجودة (NCAAA)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ left: 10, right: 20, top: 5, bottom: 5 }}
            >
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} />
              <YAxis
                type="category"
                dataKey="name"
                tick={<TruncatedTick />}
                width={130}
              />
              <Tooltip
                contentStyle={{ direction: "rtl", textAlign: "right" }}
                formatter={(value: number, _name: string, props: any) => [
                  `${value}% — ${props.payload.status}`,
                  props.payload.name,
                ]}
                labelFormatter={(label: string) => label}
              />
              <Bar dataKey="score" barSize={24} radius={[0, 4, 4, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={index} fill={getBarColor(entry.score)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

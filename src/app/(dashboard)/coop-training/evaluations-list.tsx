"use client";

import { DataTable, Column } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";

interface CoopEvaluation {
  id: string;
  evaluation_type: string;
  score: number | null;
  evaluator_name: string | null;
  created_at: string;
  placement?: {
    trainee?: { full_name_ar: string };
    company?: { name_ar: string };
  };
}

const columns: Column<CoopEvaluation>[] = [
  { key: "placement_trainee", header: "المتدرب", render: (row) => row.placement?.trainee?.full_name_ar ?? "—" },
  { key: "placement_company", header: "الشركة", render: (row) => row.placement?.company?.name_ar ?? "—" },
  { key: "evaluation_type", header: "نوع التقييم" },
  {
    key: "score",
    header: "الدرجة",
    render: (row) => {
      if (row.score == null) return "—";
      const s = Number(row.score);
      return <Badge variant={s >= 80 ? "default" : s >= 60 ? "secondary" : "destructive"}>{s}%</Badge>;
    },
  },
  { key: "created_at", header: "التاريخ", render: (row) => row.created_at?.slice(0, 10) },
];

export function EvaluationsList({ data }: { data: CoopEvaluation[] }) {
  return <DataTable data={data} columns={columns} />;
}

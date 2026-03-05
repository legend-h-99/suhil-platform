"use client";

import { DataTable, Column } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";

interface Evaluation {
  id: string;
  period: string;
  overall_score: number | null;
  status: string;
  evaluatee?: { full_name_ar: string };
  evaluator?: { full_name_ar: string };
}

const columns: Column<Evaluation>[] = [
  {
    key: "evaluatee",
    header: "الموظف",
    render: (row) => row.evaluatee?.full_name_ar ?? "—",
  },
  {
    key: "evaluator",
    header: "المقيّم",
    render: (row) => row.evaluator?.full_name_ar ?? "—",
  },
  { key: "period", header: "الفترة" },
  {
    key: "overall_score",
    header: "الدرجة",
    render: (row) => {
      if (row.overall_score == null) return "—";
      const score = Number(row.overall_score);
      const variant = score >= 80 ? "default" : score >= 60 ? "secondary" : "destructive";
      return <Badge variant={variant}>{score}%</Badge>;
    },
  },
  {
    key: "status",
    header: "الحالة",
    render: (row) => {
      const map: Record<string, string> = {
        draft: "مسودة",
        submitted: "مقدم",
        approved: "معتمد",
      };
      return <Badge variant="outline">{map[row.status] ?? row.status}</Badge>;
    },
  },
];

export function PerformanceList({ data }: { data: Evaluation[] }) {
  return <DataTable data={data} columns={columns} />;
}

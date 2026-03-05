"use client";

import { DataTable, Column } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";

interface Assessment {
  id: string;
  period: string;
  score: number | null;
  standard?: { name_ar: string };
  assessor?: { full_name_ar: string };
}

const columns: Column<Assessment>[] = [
  { key: "standard", header: "المعيار", render: (row) => row.standard?.name_ar ?? "—" },
  { key: "period", header: "الفترة" },
  {
    key: "score",
    header: "الدرجة",
    render: (row) => {
      if (row.score == null) return "—";
      const s = Number(row.score);
      return <Badge variant={s >= 80 ? "default" : s >= 60 ? "secondary" : "destructive"}>{s}%</Badge>;
    },
  },
  { key: "assessor", header: "المقيّم", render: (row) => row.assessor?.full_name_ar ?? "—" },
];

export function AssessmentsList({ data }: { data: Assessment[] }) {
  return <DataTable data={data} columns={columns} />;
}

"use client";

import { DataTable, Column } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";

interface Attendance {
  id: string;
  date: string;
  check_in: string | null;
  check_out: string | null;
  status: string;
  user?: { full_name_ar: string };
}

const columns: Column<Attendance>[] = [
  {
    key: "user",
    header: "الموظف",
    render: (row) => row.user?.full_name_ar ?? "—",
  },
  { key: "date", header: "التاريخ" },
  {
    key: "check_in",
    header: "وقت الحضور",
    render: (row) => row.check_in ?? "—",
  },
  {
    key: "check_out",
    header: "وقت الانصراف",
    render: (row) => row.check_out ?? "—",
  },
  {
    key: "status",
    header: "الحالة",
    render: (row) => {
      const map: Record<string, { label: string; variant: "default" | "destructive" | "secondary" }> = {
        present: { label: "حاضر", variant: "default" },
        absent: { label: "غائب", variant: "destructive" },
        late: { label: "متأخر", variant: "secondary" },
        excused: { label: "معذور", variant: "secondary" },
      };
      const m = map[row.status];
      return <Badge variant={m?.variant ?? "outline"}>{m?.label ?? row.status}</Badge>;
    },
  },
];

export function AttendanceList({ data }: { data: Attendance[] }) {
  return <DataTable data={data} columns={columns} />;
}

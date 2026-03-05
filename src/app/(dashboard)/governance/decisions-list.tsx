"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";

interface Decision {
  id: string;
  decision_number: string;
  title: string;
  decision_type: string;
  status: string;
  meeting?: { meeting_number: number; council?: { name_ar: string } };
}

const columns: Column<Decision>[] = [
  { key: "decision_number", header: "رقم القرار" },
  { key: "title", header: "العنوان" },
  {
    key: "decision_type",
    header: "النوع",
    render: (row) => <Badge variant="outline">{row.decision_type}</Badge>,
  },
  {
    key: "meeting",
    header: "الاجتماع",
    render: (row) =>
      row.meeting
        ? `اجتماع ${row.meeting.meeting_number} — ${row.meeting.council?.name_ar ?? ""}`
        : "—",
  },
  {
    key: "status",
    header: "الحالة",
    render: (row) => <StatusBadge status={row.status} />,
  },
];

export function DecisionsList({ data }: { data: Decision[] }) {
  return <DataTable data={data} columns={columns} />;
}

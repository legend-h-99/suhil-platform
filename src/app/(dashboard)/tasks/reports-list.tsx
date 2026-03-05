"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";

interface Report {
  id: string;
  title: string;
  report_type: string;
  period: string | null;
  status: string;
  created_at: string;
}

const typeMap: Record<string, string> = {
  monthly: "شهري",
  quarterly: "ربع سنوي",
  annual: "سنوي",
  adhoc: "استثنائي",
};

const columns: Column<Report>[] = [
  { key: "title", header: "التقرير" },
  {
    key: "report_type",
    header: "النوع",
    render: (row) => typeMap[row.report_type] ?? row.report_type,
  },
  { key: "period", header: "الفترة", render: (row) => row.period ?? "—" },
  { key: "status", header: "الحالة", render: (row) => <StatusBadge status={row.status} /> },
  { key: "created_at", header: "التاريخ", render: (row) => row.created_at?.slice(0, 10) },
];

export function ReportsList({ data }: { data: Report[] }) {
  return <DataTable data={data} columns={columns} />;
}

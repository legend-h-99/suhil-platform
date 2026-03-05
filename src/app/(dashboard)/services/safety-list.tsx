"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";

interface SafetyInspection {
  id: string;
  inspection_type: string;
  area: string;
  inspection_date: string;
  score: number | null;
  status: string;
}

const columns: Column<SafetyInspection>[] = [
  { key: "inspection_type", header: "نوع الفحص" },
  { key: "area", header: "المنطقة" },
  { key: "inspection_date", header: "التاريخ" },
  { key: "score", header: "الدرجة", render: (row) => row.score != null ? `${row.score}%` : "—" },
  { key: "status", header: "الحالة", render: (row) => <StatusBadge status={row.status} /> },
];

export function SafetyList({ data }: { data: SafetyInspection[] }) {
  return <DataTable data={data} columns={columns} />;
}

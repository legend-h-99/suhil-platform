"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";

interface Placement {
  id: string;
  start_date: string;
  end_date: string;
  status: string;
  trainee?: { full_name_ar: string };
  company?: { name_ar: string };
}

const columns: Column<Placement>[] = [
  { key: "trainee", header: "المتدرب", render: (row) => row.trainee?.full_name_ar ?? "—" },
  { key: "company", header: "الشركة", render: (row) => row.company?.name_ar ?? "—" },
  { key: "start_date", header: "البداية" },
  { key: "end_date", header: "النهاية" },
  { key: "status", header: "الحالة", render: (row) => <StatusBadge status={row.status} /> },
];

export function PlacementsList({ data }: { data: Placement[] }) {
  return <DataTable data={data} columns={columns} />;
}

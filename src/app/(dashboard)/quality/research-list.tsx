"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";

interface ResearchProject {
  id: string;
  title_ar: string;
  status: string;
  start_date: string | null;
  budget: number | null;
  pi?: { full_name_ar: string };
}

const columns: Column<ResearchProject>[] = [
  { key: "title_ar", header: "عنوان البحث" },
  { key: "pi", header: "الباحث الرئيسي", render: (row) => row.pi?.full_name_ar ?? "—" },
  { key: "start_date", header: "تاريخ البدء", render: (row) => row.start_date ?? "—" },
  {
    key: "budget",
    header: "الميزانية",
    render: (row) => row.budget != null
      ? Number(row.budget).toLocaleString("ar-SA", { style: "currency", currency: "SAR" })
      : "—",
  },
  { key: "status", header: "الحالة", render: (row) => <StatusBadge status={row.status} /> },
];

export function ResearchList({ data }: { data: ResearchProject[] }) {
  return <DataTable data={data} columns={columns} />;
}

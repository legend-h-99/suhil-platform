"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";

interface Application {
  id: string;
  applicant_name: string;
  national_id: string;
  status: string;
  gpa: number | null;
  specialization?: { name_ar: string };
}

const columns: Column<Application>[] = [
  { key: "applicant_name", header: "اسم المتقدم" },
  { key: "national_id", header: "رقم الهوية" },
  {
    key: "specialization",
    header: "التخصص",
    render: (row) => row.specialization?.name_ar ?? "—",
  },
  {
    key: "gpa",
    header: "المعدل",
    render: (row) => row.gpa != null ? Number(row.gpa).toFixed(2) : "—",
  },
  {
    key: "status",
    header: "الحالة",
    render: (row) => <StatusBadge status={row.status} />,
  },
];

export function ApplicationsList({ data }: { data: Application[] }) {
  return <DataTable data={data} columns={columns} />;
}

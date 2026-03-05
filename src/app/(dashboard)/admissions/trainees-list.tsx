"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { useRouter } from "next/navigation";

interface Trainee {
  id: string;
  trainee_number: string;
  academic_status: string;
  current_gpa: number | null;
  user?: { full_name_ar: string };
  specialization?: { name_ar: string };
}

const columns: Column<Trainee>[] = [
  { key: "trainee_number", header: "الرقم التدريبي" },
  {
    key: "user",
    header: "الاسم",
    render: (row) => row.user?.full_name_ar ?? "—",
  },
  {
    key: "specialization",
    header: "التخصص",
    render: (row) => row.specialization?.name_ar ?? "—",
  },
  {
    key: "current_gpa",
    header: "المعدل",
    render: (row) =>
      row.current_gpa != null ? Number(row.current_gpa).toFixed(2) : "—",
  },
  {
    key: "academic_status",
    header: "الحالة",
    render: (row) => <StatusBadge status={row.academic_status} />,
  },
];

export function TraineesList({ data }: { data: Trainee[] }) {
  const router = useRouter();
  return (
    <DataTable
      data={data}
      columns={columns}
      onRowClick={(row) => router.push(`/admissions/trainees/${row.id}`)}
    />
  );
}

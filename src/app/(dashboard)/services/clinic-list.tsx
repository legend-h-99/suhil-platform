"use client";

import { DataTable, Column } from "@/components/shared/data-table";

interface ClinicVisit {
  id: string;
  visit_date: string;
  complaint: string;
  diagnosis: string | null;
  treatment: string | null;
  patient?: { full_name_ar: string };
}

const columns: Column<ClinicVisit>[] = [
  { key: "patient", header: "المريض", render: (row) => row.patient?.full_name_ar ?? "—" },
  { key: "visit_date", header: "التاريخ" },
  { key: "complaint", header: "الشكوى" },
  { key: "diagnosis", header: "التشخيص", render: (row) => row.diagnosis ?? "—" },
  { key: "treatment", header: "العلاج", render: (row) => row.treatment ?? "—" },
];

export function ClinicList({ data }: { data: ClinicVisit[] }) {
  return <DataTable data={data} columns={columns} />;
}

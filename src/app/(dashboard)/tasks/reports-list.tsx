"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { FormDialog, FormField } from "@/components/shared/form-dialog";
import { insertRow } from "@/lib/supabase/actions";
import { useState } from "react";
import { useRBAC } from "@/lib/rbac/use-rbac";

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

const formFields: FormField[] = [
  { name: "title", label: "عنوان التقرير", required: true },
  {
    name: "report_type",
    label: "النوع",
    type: "select",
    required: true,
    options: [
      { value: "monthly", label: "شهري" },
      { value: "quarterly", label: "ربع سنوي" },
      { value: "annual", label: "سنوي" },
      { value: "adhoc", label: "استثنائي" },
    ],
  },
  { name: "period", label: "الفترة", placeholder: "1446-الفصل الأول" },
  { name: "description", label: "الملخص", type: "textarea" },
];

export function ReportsList({ data }: { data: Report[] }) {
  const [open, setOpen] = useState(false);
  const { can } = useRBAC();

  return (
    <>
      <DataTable
        data={data}
        columns={columns}
        addLabel="إضافة تقرير"
        onAdd={can("add_report") ? () => setOpen(true) : undefined}
      />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="إضافة تقرير جديد"
        fields={formFields}
        onSubmit={async (fd) => insertRow("reports", fd, "/tasks")}
      />
    </>
  );
}

"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { FormDialog, FormField } from "@/components/shared/form-dialog";
import { insertRow } from "@/lib/supabase/actions";
import { useState } from "react";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface LeaveRequest {
  id: string;
  leave_type: string;
  start_date: string;
  end_date: string;
  status: string;
  user?: { full_name_ar: string };
}

const columns: Column<LeaveRequest>[] = [
  {
    key: "user",
    header: "الموظف",
    render: (row) => row.user?.full_name_ar ?? "—",
  },
  { key: "leave_type", header: "نوع الإجازة" },
  { key: "start_date", header: "من" },
  { key: "end_date", header: "إلى" },
  {
    key: "status",
    header: "الحالة",
    render: (row) => <StatusBadge status={row.status} />,
  },
];

const formFields: FormField[] = [
  {
    name: "leave_type",
    label: "نوع الإجازة",
    type: "select",
    required: true,
    options: [
      { value: "annual", label: "سنوية" },
      { value: "sick", label: "مرضية" },
      { value: "emergency", label: "اضطرارية" },
      { value: "maternity", label: "أمومة" },
      { value: "unpaid", label: "بدون راتب" },
    ],
  },
  { name: "start_date", label: "من تاريخ", type: "date", required: true },
  { name: "end_date", label: "إلى تاريخ", type: "date", required: true },
  { name: "reason", label: "السبب", type: "textarea" },
];

export function LeaveRequestsList({ data }: { data: LeaveRequest[] }) {
  const [open, setOpen] = useState(false);
  const { can } = useRBAC();

  return (
    <>
      <DataTable
        data={data}
        columns={columns}
        addLabel="طلب إجازة"
        onAdd={can("approve_leave") ? () => setOpen(true) : undefined}
      />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="طلب إجازة جديد"
        fields={formFields}
        onSubmit={async (formData) =>
          insertRow("leave_requests", formData, "/hr")
        }
      />
    </>
  );
}

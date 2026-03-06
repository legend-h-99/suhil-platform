"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { FormDialog, FormField } from "@/components/shared/form-dialog";
import { insertRow } from "@/lib/supabase/actions";
import { useState } from "react";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface Committee {
  id: string;
  name_ar: string;
  committee_type: string;
  status: string;
  start_date: string;
  end_date: string | null;
  council?: { name_ar: string };
}

const columns: Column<Committee>[] = [
  { key: "name_ar", header: "اسم اللجنة" },
  { key: "committee_type", header: "النوع" },
  {
    key: "council",
    header: "المجلس",
    render: (row) => row.council?.name_ar ?? "—",
  },
  { key: "start_date", header: "تاريخ البدء" },
  {
    key: "status",
    header: "الحالة",
    render: (row) => <StatusBadge status={row.status} />,
  },
];

const formFields: FormField[] = [
  { name: "name_ar", label: "اسم اللجنة (عربي)", required: true },
  { name: "name_en", label: "اسم اللجنة (إنجليزي)" },
  {
    name: "committee_type",
    label: "النوع",
    type: "select",
    required: true,
    options: [
      { value: "permanent", label: "دائمة" },
      { value: "temporary", label: "مؤقتة" },
      { value: "adhoc", label: "طارئة" },
    ],
  },
  { name: "purpose", label: "الغرض", type: "textarea" },
  { name: "start_date", label: "تاريخ البدء", type: "date", required: true },
  { name: "end_date", label: "تاريخ الانتهاء", type: "date" },
];

export function CommitteesList({ data }: { data: Committee[] }) {
  const [open, setOpen] = useState(false);
  const { can } = useRBAC();

  return (
    <>
      <DataTable
        data={data}
        columns={columns}
        addLabel="إضافة لجنة"
        onAdd={can("manage_governance") ? () => setOpen(true) : undefined}
      />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="تشكيل لجنة جديدة"
        fields={formFields}
        onSubmit={async (formData) =>
          insertRow("committees", formData, "/governance")
        }
      />
    </>
  );
}

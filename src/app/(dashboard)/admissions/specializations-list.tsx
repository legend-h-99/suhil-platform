"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { FormDialog, FormField } from "@/components/shared/form-dialog";
import { insertRow } from "@/lib/supabase/actions";
import { useState } from "react";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface Specialization {
  id: string;
  name_ar: string;
  name_en: string | null;
  code: string;
  department: string | null;
  max_capacity: number | null;
  is_active: boolean;
}

const columns: Column<Specialization>[] = [
  { key: "code", header: "الرمز" },
  { key: "name_ar", header: "التخصص" },
  { key: "department", header: "القسم" },
  {
    key: "max_capacity",
    header: "الطاقة الاستيعابية",
    render: (row) => row.max_capacity ?? "—",
  },
  {
    key: "is_active",
    header: "الحالة",
    render: (row) => <StatusBadge status={row.is_active ? "active" : "closed"} />,
  },
];

const formFields: FormField[] = [
  { name: "code", label: "الرمز", required: true },
  { name: "name_ar", label: "الاسم (عربي)", required: true },
  { name: "name_en", label: "الاسم (إنجليزي)" },
  { name: "department", label: "القسم" },
  { name: "max_capacity", label: "الطاقة الاستيعابية", type: "number" },
];

export function SpecializationsList({ data }: { data: Specialization[] }) {
  const [open, setOpen] = useState(false);
  const { can } = useRBAC();

  return (
    <>
      <DataTable
        data={data}
        columns={columns}
        addLabel="إضافة تخصص"
        onAdd={can("add_trainee") ? () => setOpen(true) : undefined}
      />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="إضافة تخصص جديد"
        fields={formFields}
        onSubmit={async (formData) =>
          insertRow("specializations", formData, "/admissions")
        }
      />
    </>
  );
}

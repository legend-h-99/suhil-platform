"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { FormDialog, FormField } from "@/components/shared/form-dialog";
import { insertRow } from "@/lib/supabase/actions";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface Council {
  id: string;
  name_ar: string;
  council_type: string;
  status: string;
  org_unit?: { name_ar: string };
}

const columns: Column<Council>[] = [
  { key: "name_ar", header: "اسم المجلس" },
  { key: "council_type", header: "النوع" },
  {
    key: "status",
    header: "الحالة",
    render: (row) => <StatusBadge status={row.status} />,
  },
  {
    key: "org_unit",
    header: "الوحدة التنظيمية",
    render: (row) => row.org_unit?.name_ar ?? "—",
  },
];

const formFields: FormField[] = [
  { name: "name_ar", label: "اسم المجلس (عربي)", required: true },
  { name: "name_en", label: "اسم المجلس (إنجليزي)" },
  {
    name: "council_type",
    label: "النوع",
    type: "select",
    required: true,
    options: [
      { value: "college_council", label: "مجلس الكلية" },
      { value: "advisory", label: "مجلس استشاري" },
      { value: "department", label: "مجلس قسم" },
      { value: "committee", label: "لجنة" },
    ],
  },
  { name: "description", label: "الوصف", type: "textarea" },
];

export function CouncilsList({ data }: { data: Council[] }) {
  const [open, setOpen] = useState(false);
  const { can } = useRBAC();
  const router = useRouter();

  return (
    <>
      <DataTable
        data={data}
        columns={columns}
        addLabel="إضافة مجلس"
        onAdd={can("manage_governance") ? () => setOpen(true) : undefined}
        onRowClick={(row) => router.push(`/governance/councils/${row.id}`)}
      />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="إضافة مجلس جديد"
        fields={formFields}
        onSubmit={async (formData) => {
          const result = await insertRow("councils", formData, "/governance");
          return result;
        }}
      />
    </>
  );
}

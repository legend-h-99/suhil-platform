"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { FormDialog, FormField } from "@/components/shared/form-dialog";
import { insertRow } from "@/lib/supabase/actions";
import { useState } from "react";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface Standard {
  id: string;
  name_ar: string;
  category: string;
  weight: number;
  is_active: boolean;
}

const columns: Column<Standard>[] = [
  { key: "name_ar", header: "المعيار" },
  { key: "category", header: "الفئة" },
  { key: "weight", header: "الوزن" },
  { key: "is_active", header: "الحالة", render: (row) => <StatusBadge status={row.is_active ? "active" : "closed"} /> },
];

const formFields: FormField[] = [
  { name: "name_ar", label: "اسم المعيار (عربي)", required: true },
  { name: "name_en", label: "اسم المعيار (إنجليزي)" },
  { name: "category", label: "الفئة", required: true },
  { name: "description", label: "الوصف", type: "textarea" },
  { name: "weight", label: "الوزن", type: "number", defaultValue: "1" },
];

export function StandardsList({ data }: { data: Standard[] }) {
  const [open, setOpen] = useState(false);
  const { can } = useRBAC();

  return (
    <>
      <DataTable data={data} columns={columns} addLabel="إضافة معيار" onAdd={can("add_research") ? () => setOpen(true) : undefined} />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="إضافة معيار جودة"
        fields={formFields}
        onSubmit={async (fd) => insertRow("quality_standards", fd, "/quality")}
      />
    </>
  );
}

"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { FormDialog, FormField } from "@/components/shared/form-dialog";
import { insertRow } from "@/lib/supabase/actions";
import { useState } from "react";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface Company {
  id: string;
  name_ar: string;
  sector: string;
  city: string;
  contact_person: string | null;
  contact_phone: string | null;
  max_trainees: number | null;
  is_active: boolean;
}

const columns: Column<Company>[] = [
  { key: "name_ar", header: "اسم الشركة" },
  { key: "sector", header: "القطاع" },
  { key: "city", header: "المدينة" },
  { key: "contact_person", header: "جهة الاتصال" },
  { key: "max_trainees", header: "الطاقة", render: (row) => row.max_trainees ?? "—" },
  { key: "is_active", header: "الحالة", render: (row) => <StatusBadge status={row.is_active ? "active" : "closed"} /> },
];

const formFields: FormField[] = [
  { name: "name_ar", label: "اسم الشركة (عربي)", required: true },
  { name: "name_en", label: "اسم الشركة (إنجليزي)" },
  { name: "sector", label: "القطاع", required: true },
  { name: "city", label: "المدينة", required: true },
  { name: "contact_person", label: "جهة الاتصال" },
  { name: "contact_phone", label: "رقم الهاتف" },
  { name: "max_trainees", label: "الحد الأقصى للمتدربين", type: "number" },
];

export function CompaniesList({ data }: { data: Company[] }) {
  const [open, setOpen] = useState(false);
  const { can } = useRBAC();

  return (
    <>
      <DataTable data={data} columns={columns} addLabel="إضافة شركة" onAdd={can("add_trainee") ? () => setOpen(true) : undefined} />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="إضافة شركة تدريب"
        fields={formFields}
        onSubmit={async (fd) => insertRow("training_companies", fd, "/coop-training")}
      />
    </>
  );
}

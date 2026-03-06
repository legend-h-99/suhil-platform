"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { FormDialog, FormField } from "@/components/shared/form-dialog";
import { insertRow } from "@/lib/supabase/actions";
import { useState } from "react";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface Meeting {
  id: string;
  meeting_number: number;
  meeting_date: string;
  status: string;
  council?: { name_ar: string };
}

const columns: Column<Meeting>[] = [
  { key: "meeting_number", header: "رقم الاجتماع" },
  {
    key: "council",
    header: "المجلس",
    render: (row) => row.council?.name_ar ?? "—",
  },
  { key: "meeting_date", header: "التاريخ" },
  {
    key: "status",
    header: "الحالة",
    render: (row) => <StatusBadge status={row.status} />,
  },
];

const formFields: FormField[] = [
  { name: "meeting_number", label: "رقم الاجتماع", type: "number", required: true },
  { name: "council_id", label: "معرف المجلس", required: true, placeholder: "UUID" },
  { name: "meeting_date", label: "تاريخ الاجتماع", type: "date", required: true },
  { name: "location", label: "المكان" },
  { name: "agenda", label: "جدول الأعمال", type: "textarea" },
];

export function MeetingsList({ data }: { data: Meeting[] }) {
  const [open, setOpen] = useState(false);
  const { can } = useRBAC();

  return (
    <>
      <DataTable
        data={data}
        columns={columns}
        addLabel="إضافة اجتماع"
        onAdd={can("add_meeting") ? () => setOpen(true) : undefined}
      />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="إضافة اجتماع جديد"
        fields={formFields}
        onSubmit={async (formData) =>
          insertRow("council_meetings", formData, "/governance")
        }
      />
    </>
  );
}

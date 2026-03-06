"use client";

import { DataTable, Column } from "@/components/shared/data-table";
import { FormDialog, FormField } from "@/components/shared/form-dialog";
import { insertRow } from "@/lib/supabase/actions";
import { useState } from "react";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface Schedule {
  id: string;
  course_name: string;
  semester: string;
  day_of_week: string;
  start_time: string;
  end_time: string;
  room: string | null;
  trainer?: { full_name_ar: string };
}

const columns: Column<Schedule>[] = [
  {
    key: "trainer",
    header: "المدرب",
    render: (row) => row.trainer?.full_name_ar ?? "—",
  },
  { key: "course_name", header: "المقرر" },
  { key: "semester", header: "الفصل" },
  { key: "day_of_week", header: "اليوم" },
  {
    key: "time",
    header: "الوقت",
    render: (row) => `${row.start_time} - ${row.end_time}`,
  },
  { key: "room", header: "القاعة" },
];

const formFields: FormField[] = [
  { name: "trainer_id", label: "معرف المدرب", required: true },
  { name: "course_name", label: "اسم المقرر", required: true },
  { name: "semester", label: "الفصل الدراسي", required: true, placeholder: "1446-1" },
  {
    name: "day_of_week",
    label: "اليوم",
    type: "select",
    required: true,
    options: [
      { value: "الأحد", label: "الأحد" },
      { value: "الاثنين", label: "الاثنين" },
      { value: "الثلاثاء", label: "الثلاثاء" },
      { value: "الأربعاء", label: "الأربعاء" },
      { value: "الخميس", label: "الخميس" },
    ],
  },
  { name: "start_time", label: "وقت البدء", required: true, placeholder: "08:00" },
  { name: "end_time", label: "وقت الانتهاء", required: true, placeholder: "09:30" },
  { name: "room", label: "القاعة" },
];

export function TrainingSchedulesList({ data }: { data: Schedule[] }) {
  const [open, setOpen] = useState(false);
  const { can } = useRBAC();

  return (
    <>
      <DataTable
        data={data}
        columns={columns}
        addLabel="إضافة جدول"
        onAdd={can("add_section") ? () => setOpen(true) : undefined}
      />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="إضافة جدول تدريبي"
        fields={formFields}
        onSubmit={async (formData) =>
          insertRow("training_schedules", formData, "/hr")
        }
      />
    </>
  );
}

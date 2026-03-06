"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { FormDialog, FormField } from "@/components/shared/form-dialog";
import { insertRow } from "@/lib/supabase/actions";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface Task {
  id: string;
  title: string;
  status: string;
  priority: string;
  due_date: string | null;
  assignee?: { full_name_ar: string };
  plan?: { title_ar: string };
}

const priorityMap: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  urgent: { label: "عاجلة", variant: "destructive" },
  high: { label: "عالية", variant: "destructive" },
  medium: { label: "متوسطة", variant: "secondary" },
  low: { label: "منخفضة", variant: "outline" },
};

const columns: Column<Task>[] = [
  { key: "title", header: "المهمة" },
  { key: "assignee", header: "المسؤول", render: (row) => row.assignee?.full_name_ar ?? "—" },
  { key: "plan", header: "الخطة", render: (row) => row.plan?.title_ar ?? "—" },
  {
    key: "priority",
    header: "الأولوية",
    render: (row) => {
      const p = priorityMap[row.priority];
      return <Badge variant={p?.variant ?? "outline"}>{p?.label ?? row.priority}</Badge>;
    },
  },
  { key: "due_date", header: "الموعد", render: (row) => row.due_date ?? "—" },
  { key: "status", header: "الحالة", render: (row) => <StatusBadge status={row.status} /> },
];

const formFields: FormField[] = [
  { name: "title", label: "عنوان المهمة", required: true },
  {
    name: "priority",
    label: "الأولوية",
    type: "select",
    required: true,
    options: [
      { value: "low", label: "منخفضة" },
      { value: "medium", label: "متوسطة" },
      { value: "high", label: "عالية" },
      { value: "urgent", label: "عاجلة" },
    ],
  },
  { name: "due_date", label: "تاريخ الاستحقاق", placeholder: "2026-03-15" },
  { name: "description", label: "التفاصيل", type: "textarea" },
];

export function TasksList({ data }: { data: Task[] }) {
  const [open, setOpen] = useState(false);
  const { can } = useRBAC();

  return (
    <>
      <DataTable
        data={data}
        columns={columns}
        addLabel="إضافة مهمة"
        onAdd={can("add_task") ? () => setOpen(true) : undefined}
      />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="إضافة مهمة جديدة"
        fields={formFields}
        onSubmit={async (fd) => insertRow("tasks", fd, "/tasks")}
      />
    </>
  );
}

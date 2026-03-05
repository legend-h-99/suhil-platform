"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";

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

export function TasksList({ data }: { data: Task[] }) {
  return <DataTable data={data} columns={columns} />;
}

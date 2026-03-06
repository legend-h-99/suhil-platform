"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { FormDialog, FormField } from "@/components/shared/form-dialog";
import { insertRow } from "@/lib/supabase/actions";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface MaintenanceRequest {
  id: string;
  title: string;
  location: string;
  priority: string;
  status: string;
  requester?: { full_name_ar: string };
}

const columns: Column<MaintenanceRequest>[] = [
  { key: "title", header: "الوصف" },
  { key: "location", header: "الموقع" },
  {
    key: "priority",
    header: "الأولوية",
    render: (row) => {
      const v = row.priority === "high" ? "destructive" : row.priority === "medium" ? "secondary" : "outline";
      const l = { high: "عاجلة", medium: "متوسطة", low: "عادية" }[row.priority] ?? row.priority;
      return <Badge variant={v as "default"}>{l}</Badge>;
    },
  },
  { key: "requester", header: "مقدم الطلب", render: (row) => row.requester?.full_name_ar ?? "—" },
  { key: "status", header: "الحالة", render: (row) => <StatusBadge status={row.status} /> },
];

const formFields: FormField[] = [
  { name: "title", label: "وصف العطل", required: true },
  { name: "location", label: "الموقع", required: true },
  {
    name: "priority",
    label: "الأولوية",
    type: "select",
    required: true,
    options: [
      { value: "low", label: "عادية" },
      { value: "medium", label: "متوسطة" },
      { value: "high", label: "عاجلة" },
    ],
  },
  { name: "description", label: "تفاصيل", type: "textarea" },
];

export function MaintenanceList({ data }: { data: MaintenanceRequest[] }) {
  const [open, setOpen] = useState(false);
  const { can } = useRBAC();

  return (
    <>
      <DataTable data={data} columns={columns} addLabel="طلب صيانة" onAdd={can("manage_maintenance") ? () => setOpen(true) : undefined} />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="طلب صيانة جديد"
        fields={formFields}
        onSubmit={async (fd) => insertRow("maintenance_requests", fd, "/services")}
      />
    </>
  );
}

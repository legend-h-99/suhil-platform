"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { FormDialog, FormField } from "@/components/shared/form-dialog";
import { insertRow } from "@/lib/supabase/actions";
import { useState } from "react";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface Plan {
  id: string;
  title_ar: string;
  fiscal_year: string;
  status: string;
  completion_percentage: number;
}

const columns: Column<Plan>[] = [
  { key: "title_ar", header: "الخطة" },
  { key: "fiscal_year", header: "السنة" },
  {
    key: "completion_percentage",
    header: "الإنجاز",
    render: (row) => {
      const pct = Number(row.completion_percentage);
      return (
        <div className="flex items-center gap-2">
          <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground">{pct}%</span>
        </div>
      );
    },
  },
  { key: "status", header: "الحالة", render: (row) => <StatusBadge status={row.status} /> },
];

const formFields: FormField[] = [
  { name: "title_ar", label: "عنوان الخطة (عربي)", required: true },
  { name: "title_en", label: "عنوان الخطة (إنجليزي)" },
  { name: "fiscal_year", label: "السنة المالية", required: true, placeholder: "1446" },
  { name: "description", label: "الوصف", type: "textarea" },
];

export function PlansList({ data }: { data: Plan[] }) {
  const [open, setOpen] = useState(false);
  const { can } = useRBAC();

  return (
    <>
      <DataTable data={data} columns={columns} addLabel="خطة جديدة" onAdd={can("add_task") ? () => setOpen(true) : undefined} />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="إنشاء خطة تشغيلية"
        fields={formFields}
        onSubmit={async (fd) => insertRow("operational_plans", fd, "/tasks")}
      />
    </>
  );
}

"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { FormDialog, FormField } from "@/components/shared/form-dialog";
import { insertRow } from "@/lib/supabase/actions";
import { useState } from "react";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface Budget {
  id: string;
  name_ar: string;
  fiscal_year: string;
  total_amount: number;
  spent_amount: number;
  remaining_amount: number;
  status: string;
}

const fmt = (n: number) =>
  Number(n).toLocaleString("ar-SA", { style: "currency", currency: "SAR" });

const columns: Column<Budget>[] = [
  { key: "name_ar", header: "البند" },
  { key: "fiscal_year", header: "السنة المالية" },
  { key: "total_amount", header: "المبلغ الإجمالي", render: (row) => fmt(row.total_amount) },
  { key: "spent_amount", header: "المصروف", render: (row) => fmt(row.spent_amount) },
  {
    key: "remaining_amount",
    header: "المتبقي",
    render: (row) => fmt(row.remaining_amount),
  },
  {
    key: "status",
    header: "الحالة",
    render: (row) => <StatusBadge status={row.status} />,
  },
];

const formFields: FormField[] = [
  { name: "name_ar", label: "اسم البند (عربي)", required: true },
  { name: "fiscal_year", label: "السنة المالية", required: true, placeholder: "1446" },
  { name: "total_amount", label: "المبلغ الإجمالي", type: "number", required: true },
  { name: "category", label: "الفئة", placeholder: "operational / capital" },
];

export function BudgetsList({ data }: { data: Budget[] }) {
  const [open, setOpen] = useState(false);
  const { can } = useRBAC();

  return (
    <>
      <DataTable
        data={data}
        columns={columns}
        addLabel="إضافة بند ميزانية"
        onAdd={can("approve_budget") ? () => setOpen(true) : undefined}
      />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="إضافة بند ميزانية"
        fields={formFields}
        onSubmit={async (formData) =>
          insertRow("budgets", formData, "/finance")
        }
      />
    </>
  );
}

"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { FormDialog, FormField } from "@/components/shared/form-dialog";
import { insertRow } from "@/lib/supabase/actions";
import { useState } from "react";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface PurchaseOrder {
  id: string;
  po_number: string;
  vendor_name: string;
  total_amount: number;
  status: string;
  created_at: string;
}

const fmt = (n: number) =>
  Number(n).toLocaleString("ar-SA", { style: "currency", currency: "SAR" });

const columns: Column<PurchaseOrder>[] = [
  { key: "po_number", header: "رقم الطلب" },
  { key: "vendor_name", header: "المورد" },
  { key: "total_amount", header: "المبلغ", render: (row) => fmt(row.total_amount) },
  {
    key: "status",
    header: "الحالة",
    render: (row) => <StatusBadge status={row.status} />,
  },
  { key: "created_at", header: "التاريخ", render: (row) => row.created_at?.slice(0, 10) },
];

const formFields: FormField[] = [
  { name: "po_number", label: "رقم أمر الشراء", required: true },
  { name: "vendor_name", label: "اسم المورد", required: true },
  { name: "description", label: "الوصف", type: "textarea" },
  { name: "total_amount", label: "المبلغ الإجمالي", type: "number", required: true },
];

export function PurchaseOrdersList({ data }: { data: PurchaseOrder[] }) {
  const [open, setOpen] = useState(false);
  const { can } = useRBAC();

  return (
    <>
      <DataTable
        data={data}
        columns={columns}
        addLabel="أمر شراء جديد"
        onAdd={can("add_purchase_order") ? () => setOpen(true) : undefined}
      />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="إنشاء أمر شراء"
        fields={formFields}
        onSubmit={async (formData) =>
          insertRow("purchase_orders", formData, "/finance")
        }
      />
    </>
  );
}

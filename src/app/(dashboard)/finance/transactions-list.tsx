"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";

interface Transaction {
  id: string;
  transaction_type: string;
  amount: number;
  description: string;
  reference_number: string | null;
  status: string;
  created_at: string;
}

const fmt = (n: number) =>
  Number(n).toLocaleString("ar-SA", { style: "currency", currency: "SAR" });

const typeMap: Record<string, string> = {
  income: "إيراد",
  expense: "مصروف",
  transfer: "تحويل",
};

const columns: Column<Transaction>[] = [
  { key: "reference_number", header: "المرجع", render: (row) => row.reference_number ?? "—" },
  {
    key: "transaction_type",
    header: "النوع",
    render: (row) => (
      <Badge variant={row.transaction_type === "income" ? "default" : "secondary"}>
        {typeMap[row.transaction_type] ?? row.transaction_type}
      </Badge>
    ),
  },
  { key: "amount", header: "المبلغ", render: (row) => fmt(row.amount) },
  { key: "description", header: "الوصف" },
  {
    key: "status",
    header: "الحالة",
    render: (row) => <StatusBadge status={row.status} />,
  },
  { key: "created_at", header: "التاريخ", render: (row) => row.created_at?.slice(0, 10) },
];

export function TransactionsList({ data }: { data: Transaction[] }) {
  return <DataTable data={data} columns={columns} />;
}

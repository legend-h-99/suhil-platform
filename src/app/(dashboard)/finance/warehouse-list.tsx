"use client";

import { DataTable, Column } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";

interface WarehouseItem {
  id: string;
  item_name: string;
  item_code: string;
  category: string;
  quantity: number;
  unit: string;
  min_quantity: number;
}

const columns: Column<WarehouseItem>[] = [
  { key: "item_code", header: "الرمز" },
  { key: "item_name", header: "الصنف" },
  { key: "category", header: "الفئة" },
  {
    key: "quantity",
    header: "الكمية",
    render: (row) => {
      const low = row.quantity <= row.min_quantity;
      return (
        <Badge variant={low ? "destructive" : "default"}>
          {row.quantity} {row.unit}
        </Badge>
      );
    },
  },
  { key: "min_quantity", header: "الحد الأدنى" },
];

export function WarehouseList({ data }: { data: WarehouseItem[] }) {
  return <DataTable data={data} columns={columns} />;
}

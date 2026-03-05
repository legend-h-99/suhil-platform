"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { Badge } from "@/components/ui/badge";

interface SecurityIncident {
  id: string;
  incident_type: string;
  location: string;
  reported_at: string;
  severity: string;
  status: string;
}

const columns: Column<SecurityIncident>[] = [
  { key: "incident_type", header: "نوع الحادث" },
  { key: "location", header: "الموقع" },
  { key: "reported_at", header: "تاريخ البلاغ", render: (row) => row.reported_at?.slice(0, 10) },
  {
    key: "severity",
    header: "الخطورة",
    render: (row) => {
      const v = row.severity === "critical" ? "destructive" : row.severity === "high" ? "destructive" : "secondary";
      return <Badge variant={v}>{row.severity}</Badge>;
    },
  },
  { key: "status", header: "الحالة", render: (row) => <StatusBadge status={row.status} /> },
];

export function SecurityList({ data }: { data: SecurityIncident[] }) {
  return <DataTable data={data} columns={columns} />;
}

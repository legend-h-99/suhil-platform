"use client";

import { DataTable, Column, StatusBadge } from "@/components/shared/data-table";
import { FormDialog, FormField } from "@/components/shared/form-dialog";
import { insertRow } from "@/lib/supabase/actions";
import { useState } from "react";
import { useRBAC } from "@/lib/rbac/use-rbac";

interface Innovation {
  id: string;
  title_ar: string;
  status: string;
  created_at: string;
  proposer?: { full_name_ar: string };
}

const columns: Column<Innovation>[] = [
  { key: "title_ar", header: "العنوان" },
  { key: "proposer", header: "مقدم المقترح", render: (row) => row.proposer?.full_name_ar ?? "—" },
  { key: "status", header: "الحالة", render: (row) => <StatusBadge status={row.status} /> },
  { key: "created_at", header: "التاريخ", render: (row) => row.created_at?.slice(0, 10) },
];

const formFields: FormField[] = [
  { name: "title_ar", label: "عنوان المقترح", required: true },
  { name: "description", label: "وصف المقترح", type: "textarea", required: true },
];

export function InnovationList({ data }: { data: Innovation[] }) {
  const [open, setOpen] = useState(false);
  const { can } = useRBAC();

  return (
    <>
      <DataTable data={data} columns={columns} addLabel="مقترح ابتكار" onAdd={can("add_research") ? () => setOpen(true) : undefined} />
      <FormDialog
        open={open}
        onOpenChange={setOpen}
        title="تقديم مقترح ابتكار"
        fields={formFields}
        onSubmit={async (fd) => insertRow("innovation_proposals", fd, "/quality")}
      />
    </>
  );
}

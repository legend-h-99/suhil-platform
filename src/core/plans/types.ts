export type TaskStatus = "todo" | "in_progress" | "done" | "blocked" | "cancelled";
export type TaskPriority = "low" | "medium" | "high" | "urgent";
export type PlanStatus = "draft" | "pending_approval" | "approved" | "in_progress" | "completed" | "cancelled";

export interface OperationalPlan {
  id: string;
  tenant_id: string;
  module: string;
  title_ar: string;
  title_en: string | null;
  description: string | null;
  fiscal_year: string;
  semester: string | null;
  org_unit_id: string | null;
  owner_id: string;
  status: PlanStatus;
  completion_pct: number;
  start_date: string | null;
  end_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: string;
  tenant_id: string;
  plan_id: string | null;
  module: string;
  title_ar: string;
  title_en: string | null;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  assigned_to: string | null;
  created_by: string;
  org_unit_id: string | null;
  due_date: string | null;
  completed_at: string | null;
  parent_task_id: string | null;
  tags: string[];
  attachments: unknown[];
  created_at: string;
  updated_at: string;
}

export interface TaskComment {
  id: string;
  task_id: string;
  user_id: string;
  content: string;
  created_at: string;
}

export interface Report {
  id: string;
  tenant_id: string;
  module: string;
  plan_id: string | null;
  title_ar: string;
  title_en: string | null;
  content: Record<string, unknown>;
  report_type: string;
  period: string | null;
  created_by: string;
  created_at: string;
}

import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { OperationalPlan, PlanStatus, Task, TaskStatus } from "./types";

export async function createPlan(
  data: Omit<OperationalPlan, "id" | "created_at" | "updated_at" | "completion_pct" | "status">
): Promise<OperationalPlan> {
  const supabase = await createServerSupabaseClient();

  const { data: plan, error } = await supabase
    .from("operational_plans")
    .insert({ ...data, status: "draft" as PlanStatus })
    .select()
    .single();

  if (error || !plan) {
    throw new Error(`Failed to create plan: ${error?.message}`);
  }

  return plan as OperationalPlan;
}

export async function updatePlanStatus(
  planId: string,
  status: PlanStatus
): Promise<OperationalPlan> {
  const supabase = await createServerSupabaseClient();

  const { data: plan, error } = await supabase
    .from("operational_plans")
    .update({ status })
    .eq("id", planId)
    .select()
    .single();

  if (error || !plan) {
    throw new Error(`Failed to update plan: ${error?.message}`);
  }

  return plan as OperationalPlan;
}

export async function getPlans(
  module: string,
  filters?: { fiscal_year?: string; status?: PlanStatus; owner_id?: string }
): Promise<OperationalPlan[]> {
  const supabase = await createServerSupabaseClient();

  let query = supabase
    .from("operational_plans")
    .select("*")
    .eq("module", module)
    .order("created_at", { ascending: false });

  if (filters?.fiscal_year) query = query.eq("fiscal_year", filters.fiscal_year);
  if (filters?.status) query = query.eq("status", filters.status);
  if (filters?.owner_id) query = query.eq("owner_id", filters.owner_id);

  const { data } = await query;
  return (data ?? []) as OperationalPlan[];
}

export async function createTask(
  data: Omit<Task, "id" | "created_at" | "updated_at" | "completed_at">
): Promise<Task> {
  const supabase = await createServerSupabaseClient();

  const { data: task, error } = await supabase
    .from("tasks")
    .insert(data)
    .select()
    .single();

  if (error || !task) {
    throw new Error(`Failed to create task: ${error?.message}`);
  }

  return task as Task;
}

export async function updateTaskStatus(
  taskId: string,
  status: TaskStatus
): Promise<Task> {
  const supabase = await createServerSupabaseClient();

  const updateData: Record<string, unknown> = { status };
  if (status === "done") {
    updateData.completed_at = new Date().toISOString();
  }

  const { data: task, error } = await supabase
    .from("tasks")
    .update(updateData)
    .eq("id", taskId)
    .select()
    .single();

  if (error || !task) {
    throw new Error(`Failed to update task: ${error?.message}`);
  }

  return task as Task;
}

export async function getTasks(
  module: string,
  filters?: {
    plan_id?: string;
    assigned_to?: string;
    status?: TaskStatus;
    org_unit_id?: string;
  }
): Promise<Task[]> {
  const supabase = await createServerSupabaseClient();

  let query = supabase
    .from("tasks")
    .select(`
      *,
      assignee:profiles!assigned_to(name_ar, name_en, avatar_url),
      creator:profiles!created_by(name_ar, name_en)
    `)
    .eq("module", module)
    .order("priority", { ascending: false })
    .order("created_at", { ascending: false });

  if (filters?.plan_id) query = query.eq("plan_id", filters.plan_id);
  if (filters?.assigned_to) query = query.eq("assigned_to", filters.assigned_to);
  if (filters?.status) query = query.eq("status", filters.status);
  if (filters?.org_unit_id) query = query.eq("org_unit_id", filters.org_unit_id);

  const { data } = await query;
  return (data ?? []) as Task[];
}

export async function getMyTasks(userId: string): Promise<Task[]> {
  const supabase = await createServerSupabaseClient();

  const { data } = await supabase
    .from("tasks")
    .select(`
      *,
      plan:operational_plans(title_ar, module),
      creator:profiles!created_by(name_ar)
    `)
    .eq("assigned_to", userId)
    .in("status", ["todo", "in_progress", "blocked"])
    .order("priority", { ascending: false })
    .order("due_date", { ascending: true });

  return (data ?? []) as Task[];
}

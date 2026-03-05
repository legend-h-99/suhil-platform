import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { ApprovalAction, WorkflowDefinition, WorkflowInstance } from "./types";

export async function startWorkflow(
  workflowKey: string,
  entityType: string,
  entityId: string,
  initiatedBy: string,
  tenantId: string
): Promise<WorkflowInstance> {
  const supabase = await createServerSupabaseClient();

  // Get workflow definition
  const { data: def, error: defError } = await supabase
    .from("workflow_definitions")
    .select("*")
    .eq("workflow_key", workflowKey)
    .eq("is_active", true)
    .single();

  if (defError || !def) {
    throw new Error(`Workflow definition not found: ${workflowKey}`);
  }

  // Create instance
  const { data: instance, error: instanceError } = await supabase
    .from("workflow_instances")
    .insert({
      tenant_id: tenantId,
      workflow_definition_id: def.id,
      entity_type: entityType,
      entity_id: entityId,
      current_step_index: 0,
      status: "pending",
      initiated_by: initiatedBy,
    })
    .select()
    .single();

  if (instanceError || !instance) {
    throw new Error(`Failed to create workflow instance: ${instanceError?.message}`);
  }

  // Log the submit action
  await supabase.from("workflow_actions").insert({
    workflow_instance_id: instance.id,
    step_index: 0,
    action: "submit",
    acted_by: initiatedBy,
  });

  return instance as WorkflowInstance;
}

export async function processAction(
  instanceId: string,
  action: ApprovalAction,
  actedBy: string,
  comment?: string
): Promise<WorkflowInstance> {
  const supabase = await createServerSupabaseClient();

  // Get current instance with definition
  const { data: instance, error } = await supabase
    .from("workflow_instances")
    .select(`
      *,
      workflow_definition:workflow_definitions(*)
    `)
    .eq("id", instanceId)
    .single();

  if (error || !instance) {
    throw new Error("Workflow instance not found");
  }

  const def = instance.workflow_definition as WorkflowDefinition;
  const steps = def.steps;
  const currentStep = instance.current_step_index;

  // Log the action
  await supabase.from("workflow_actions").insert({
    workflow_instance_id: instanceId,
    step_index: currentStep,
    action,
    acted_by: actedBy,
    comment,
  });

  let newStatus = instance.status;
  let newStepIndex = currentStep;

  switch (action) {
    case "approve":
      if (currentStep >= steps.length - 1) {
        newStatus = "approved";
      } else {
        newStepIndex = currentStep + 1;
        newStatus = "pending";
      }
      break;
    case "reject":
      newStatus = "rejected";
      break;
    case "escalate":
      if (currentStep < steps.length - 1) {
        newStepIndex = currentStep + 1;
        newStatus = "escalated";
      }
      break;
    case "return":
      newStepIndex = Math.max(0, currentStep - 1);
      newStatus = "pending";
      break;
    case "cancel":
      newStatus = "cancelled";
      break;
  }

  // Update instance
  const { data: updated, error: updateError } = await supabase
    .from("workflow_instances")
    .update({
      current_step_index: newStepIndex,
      status: newStatus,
    })
    .eq("id", instanceId)
    .select()
    .single();

  if (updateError || !updated) {
    throw new Error(`Failed to update workflow: ${updateError?.message}`);
  }

  return updated as WorkflowInstance;
}

export async function getPendingApprovals(
  userId: string,
  roleKeys: string[]
): Promise<WorkflowInstance[]> {
  const supabase = await createServerSupabaseClient();

  // Get all pending instances where current step's approver matches user's roles
  const { data: instances } = await supabase
    .from("workflow_instances")
    .select(`
      *,
      workflow_definition:workflow_definitions(*)
    `)
    .in("status", ["pending", "escalated"]);

  if (!instances) return [];

  // Filter: current step's approver_role_key must match one of user's roles
  return (instances as (WorkflowInstance & { workflow_definition: WorkflowDefinition })[])
    .filter((inst) => {
      const def = inst.workflow_definition;
      const currentStep = def.steps[inst.current_step_index];
      if (!currentStep) return false;
      return roleKeys.includes(currentStep.approver_role_key);
    });
}

export async function getWorkflowHistory(instanceId: string) {
  const supabase = await createServerSupabaseClient();

  const { data } = await supabase
    .from("workflow_actions")
    .select(`
      *,
      actor:profiles!acted_by(name_ar, name_en)
    `)
    .eq("workflow_instance_id", instanceId)
    .order("created_at", { ascending: true });

  return data ?? [];
}

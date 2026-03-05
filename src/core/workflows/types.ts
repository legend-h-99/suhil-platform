export type WorkflowStatus = "draft" | "pending" | "approved" | "rejected" | "escalated" | "cancelled";
export type ApprovalAction = "submit" | "approve" | "reject" | "escalate" | "return" | "cancel";

export interface WorkflowStep {
  step_key: string;
  name_ar: string;
  approver_role_key: string;
  auto_escalate_days: number;
}

export interface WorkflowDefinition {
  id: string;
  workflow_key: string;
  name_ar: string;
  name_en: string | null;
  steps: WorkflowStep[];
  is_active: boolean;
}

export interface WorkflowInstance {
  id: string;
  tenant_id: string;
  workflow_definition_id: string;
  entity_type: string;
  entity_id: string;
  current_step_index: number;
  status: WorkflowStatus;
  initiated_by: string;
  created_at: string;
  updated_at: string;
}

export interface WorkflowActionRecord {
  id: string;
  workflow_instance_id: string;
  step_index: number;
  action: ApprovalAction;
  acted_by: string;
  comment: string | null;
  created_at: string;
}

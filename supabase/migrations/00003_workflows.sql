-- =============================================================
-- Workflow Engine: Approvals, Escalations
-- =============================================================

CREATE TYPE workflow_status AS ENUM (
  'draft', 'pending', 'approved', 'rejected', 'escalated', 'cancelled'
);

CREATE TYPE approval_action AS ENUM (
  'submit', 'approve', 'reject', 'escalate', 'return', 'cancel'
);

-- Workflow definitions (templates)
CREATE TABLE workflow_definitions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workflow_key TEXT UNIQUE NOT NULL,
  name_ar TEXT NOT NULL,
  name_en TEXT,
  steps JSONB NOT NULL,
  is_active BOOLEAN DEFAULT true
);

-- Workflow instances (running workflows)
CREATE TABLE workflow_instances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  workflow_definition_id UUID NOT NULL REFERENCES workflow_definitions(id),
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  current_step_index INTEGER DEFAULT 0,
  status workflow_status DEFAULT 'draft',
  initiated_by UUID NOT NULL REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_workflow_instances_entity ON workflow_instances(entity_type, entity_id);
CREATE INDEX idx_workflow_instances_tenant ON workflow_instances(tenant_id, status);

-- Workflow actions log
CREATE TABLE workflow_actions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workflow_instance_id UUID NOT NULL REFERENCES workflow_instances(id) ON DELETE CASCADE,
  step_index INTEGER NOT NULL,
  action approval_action NOT NULL,
  acted_by UUID NOT NULL REFERENCES profiles(id),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_workflow_actions_instance ON workflow_actions(workflow_instance_id);

-- RLS
ALTER TABLE workflow_definitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow_instances ENABLE ROW LEVEL SECURITY;
ALTER TABLE workflow_actions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "workflow_defs_read" ON workflow_definitions FOR SELECT USING (true);
CREATE POLICY "workflow_instances_tenant" ON workflow_instances
  FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "workflow_actions_read" ON workflow_actions
  FOR SELECT USING (
    workflow_instance_id IN (
      SELECT id FROM workflow_instances WHERE tenant_id = auth_tenant_id()
    )
  );

CREATE TRIGGER set_workflow_instances_updated_at
  BEFORE UPDATE ON workflow_instances FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Seed: workflow definitions
INSERT INTO workflow_definitions (workflow_key, name_ar, name_en, steps) VALUES
('operational_plan_approval', 'اعتماد الخطة التشغيلية', 'Operational Plan Approval',
  '[
    {"step_key": "vd_review", "name_ar": "مراجعة الوكيل", "approver_role_key": "auto_parent", "auto_escalate_days": 5},
    {"step_key": "dean_review", "name_ar": "مراجعة العميد", "approver_role_key": "dean", "auto_escalate_days": 7},
    {"step_key": "council_approval", "name_ar": "اعتماد المجلس", "approver_role_key": "council_chair", "auto_escalate_days": 14},
    {"step_key": "regional_approval", "name_ar": "اعتماد مدير المنطقة", "approver_role_key": "regional_director", "auto_escalate_days": 14}
  ]'::JSONB),

('leave_request', 'طلب إجازة', 'Leave Request',
  '[
    {"step_key": "dept_head_review", "name_ar": "مراجعة رئيس القسم", "approver_role_key": "auto_parent", "auto_escalate_days": 3},
    {"step_key": "dean_approval", "name_ar": "اعتماد العميد", "approver_role_key": "dean", "auto_escalate_days": 5}
  ]'::JSONB),

('financial_approval', 'اعتماد مالي', 'Financial Approval',
  '[
    {"step_key": "finance_review", "name_ar": "مراجعة المالية", "approver_role_key": "dept_head_finance", "auto_escalate_days": 3},
    {"step_key": "support_review", "name_ar": "مراجعة الخدمات المساندة", "approver_role_key": "dir_support_services", "auto_escalate_days": 5},
    {"step_key": "dean_approval", "name_ar": "اعتماد العميد", "approver_role_key": "dean", "auto_escalate_days": 7}
  ]'::JSONB),

('admission_plan_approval', 'اعتماد خطة القبول', 'Admission Plan Approval',
  '[
    {"step_key": "vd_trainees_review", "name_ar": "مراجعة وكيل المتدربين", "approver_role_key": "vd_trainees", "auto_escalate_days": 5},
    {"step_key": "dean_review", "name_ar": "مراجعة العميد", "approver_role_key": "dean", "auto_escalate_days": 7},
    {"step_key": "council_approval", "name_ar": "اعتماد المجلس", "approver_role_key": "council_chair", "auto_escalate_days": 14}
  ]'::JSONB),

('committee_formation', 'تشكيل لجنة', 'Committee Formation',
  '[
    {"step_key": "dean_approval", "name_ar": "اعتماد العميد", "approver_role_key": "dean", "auto_escalate_days": 5}
  ]'::JSONB);

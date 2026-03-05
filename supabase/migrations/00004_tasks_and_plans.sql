-- =============================================================
-- Tasks & Operational Plans Engine (shared by all modules)
-- =============================================================

CREATE TYPE task_status AS ENUM ('todo', 'in_progress', 'done', 'blocked', 'cancelled');
CREATE TYPE task_priority AS ENUM ('low', 'medium', 'high', 'urgent');
CREATE TYPE plan_status AS ENUM ('draft', 'pending_approval', 'approved', 'in_progress', 'completed', 'cancelled');

-- Operational Plans
CREATE TABLE operational_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  module TEXT NOT NULL,
  title_ar TEXT NOT NULL,
  title_en TEXT,
  description TEXT,
  fiscal_year TEXT NOT NULL,
  semester TEXT,
  org_unit_id UUID REFERENCES org_units(id),
  owner_id UUID NOT NULL REFERENCES profiles(id),
  status plan_status DEFAULT 'draft',
  completion_pct NUMERIC(5,2) DEFAULT 0,
  start_date DATE,
  end_date DATE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_plans_tenant_module ON operational_plans(tenant_id, module);
CREATE INDEX idx_plans_owner ON operational_plans(owner_id);

-- Tasks
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  plan_id UUID REFERENCES operational_plans(id) ON DELETE SET NULL,
  module TEXT NOT NULL,
  title_ar TEXT NOT NULL,
  title_en TEXT,
  description TEXT,
  status task_status DEFAULT 'todo',
  priority task_priority DEFAULT 'medium',
  assigned_to UUID REFERENCES profiles(id),
  created_by UUID NOT NULL REFERENCES profiles(id),
  org_unit_id UUID REFERENCES org_units(id),
  due_date DATE,
  completed_at TIMESTAMPTZ,
  parent_task_id UUID REFERENCES tasks(id),
  tags TEXT[] DEFAULT '{}',
  attachments JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_tasks_tenant_module ON tasks(tenant_id, module);
CREATE INDEX idx_tasks_assigned ON tasks(assigned_to, status);
CREATE INDEX idx_tasks_plan ON tasks(plan_id);

-- Task Comments
CREATE TABLE task_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_task_comments_task ON task_comments(task_id);

-- Reports
CREATE TABLE reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  module TEXT NOT NULL,
  plan_id UUID REFERENCES operational_plans(id),
  title_ar TEXT NOT NULL,
  title_en TEXT,
  content JSONB NOT NULL DEFAULT '{}',
  report_type TEXT NOT NULL,
  period TEXT,
  created_by UUID NOT NULL REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_reports_tenant_module ON reports(tenant_id, module);

-- Auto-update plan completion percentage trigger
CREATE OR REPLACE FUNCTION update_plan_completion()
RETURNS TRIGGER AS $$
DECLARE
  total_tasks INTEGER;
  done_tasks INTEGER;
BEGIN
  SELECT COUNT(*), COUNT(*) FILTER (WHERE status = 'done')
  INTO total_tasks, done_tasks
  FROM tasks
  WHERE plan_id = COALESCE(NEW.plan_id, OLD.plan_id);

  IF total_tasks > 0 THEN
    UPDATE operational_plans
    SET completion_pct = ROUND((done_tasks::NUMERIC / total_tasks) * 100, 2)
    WHERE id = COALESCE(NEW.plan_id, OLD.plan_id);
  END IF;

  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_plan_completion_on_task_change
  AFTER INSERT OR UPDATE OF status OR DELETE ON tasks
  FOR EACH ROW
  WHEN (COALESCE(NEW.plan_id, OLD.plan_id) IS NOT NULL)
  EXECUTE FUNCTION update_plan_completion();

-- Updated_at triggers
CREATE TRIGGER set_plans_updated_at
  BEFORE UPDATE ON operational_plans FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER set_tasks_updated_at
  BEFORE UPDATE ON tasks FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- RLS
ALTER TABLE operational_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "plans_tenant" ON operational_plans
  FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "tasks_tenant" ON tasks
  FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "task_comments_tenant" ON task_comments
  FOR SELECT USING (
    task_id IN (SELECT id FROM tasks WHERE tenant_id = auth_tenant_id())
  );
CREATE POLICY "reports_tenant" ON reports
  FOR ALL USING (tenant_id = auth_tenant_id());

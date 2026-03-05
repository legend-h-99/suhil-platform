-- =============================================================
-- Module: HR & Trainers Affairs (شؤون المدربين والموظفين)
-- =============================================================

CREATE TYPE leave_type AS ENUM ('annual', 'sick', 'emergency', 'maternity', 'study', 'unpaid');
CREATE TYPE leave_status AS ENUM ('draft', 'pending', 'approved', 'rejected', 'cancelled');
CREATE TYPE attendance_status AS ENUM ('present', 'absent', 'late', 'excused', 'leave');

-- Leave Requests
CREATE TABLE leave_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  employee_id UUID NOT NULL REFERENCES profiles(id),
  type leave_type NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  days INTEGER NOT NULL,
  reason TEXT,
  substitute_id UUID REFERENCES profiles(id),
  status leave_status DEFAULT 'draft',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_leave_requests_employee ON leave_requests(employee_id, status);

-- Attendance Records
CREATE TABLE attendance_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  employee_id UUID NOT NULL REFERENCES profiles(id),
  date DATE NOT NULL,
  check_in TIMESTAMPTZ,
  check_out TIMESTAMPTZ,
  status attendance_status DEFAULT 'present',
  notes TEXT,
  UNIQUE(employee_id, date)
);

CREATE INDEX idx_attendance_date ON attendance_records(tenant_id, date);

-- Training Schedules
CREATE TABLE training_schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  trainer_id UUID NOT NULL REFERENCES profiles(id),
  course_name TEXT NOT NULL,
  semester TEXT NOT NULL,
  day_of_week INTEGER NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  room TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Performance Evaluations
CREATE TABLE performance_evaluations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  employee_id UUID NOT NULL REFERENCES profiles(id),
  evaluator_id UUID NOT NULL REFERENCES profiles(id),
  period TEXT NOT NULL,
  scores JSONB NOT NULL DEFAULT '{}',
  total_score NUMERIC(5,2),
  comments TEXT,
  status TEXT DEFAULT 'draft',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Training Needs
CREATE TABLE training_needs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  employee_id UUID REFERENCES profiles(id),
  org_unit_id UUID REFERENCES org_units(id),
  title_ar TEXT NOT NULL,
  description TEXT,
  priority TEXT DEFAULT 'medium',
  status TEXT DEFAULT 'identified',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Internal Assignments (تكليفات)
CREATE TABLE internal_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  employee_id UUID NOT NULL REFERENCES profiles(id),
  assigned_by UUID NOT NULL REFERENCES profiles(id),
  title_ar TEXT NOT NULL,
  description TEXT,
  start_date DATE NOT NULL,
  end_date DATE,
  decision_number TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE leave_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE training_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE performance_evaluations ENABLE ROW LEVEL SECURITY;
ALTER TABLE training_needs ENABLE ROW LEVEL SECURITY;
ALTER TABLE internal_assignments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "leave_tenant" ON leave_requests FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "attendance_tenant" ON attendance_records FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "schedules_tenant" ON training_schedules FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "evals_tenant" ON performance_evaluations FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "needs_tenant" ON training_needs FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "assignments_tenant" ON internal_assignments FOR ALL USING (tenant_id = auth_tenant_id());

CREATE TRIGGER set_leave_updated_at
  BEFORE UPDATE ON leave_requests FOR EACH ROW EXECUTE FUNCTION update_updated_at();

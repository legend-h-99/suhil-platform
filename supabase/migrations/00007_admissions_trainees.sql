-- =============================================================
-- Module: Admissions & Trainees (القبول والتسجيل وشؤون المتدربين)
-- =============================================================

CREATE TYPE application_status AS ENUM ('submitted', 'under_review', 'accepted', 'rejected', 'waitlisted', 'enrolled');
CREATE TYPE enrollment_status AS ENUM ('active', 'suspended', 'withdrawn', 'graduated', 'dismissed');
CREATE TYPE disciplinary_type AS ENUM ('warning', 'deduction', 'suspension', 'dismissal');

-- Admission Plans
CREATE TABLE admission_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  academic_year TEXT NOT NULL,
  semester TEXT NOT NULL,
  total_seats INTEGER NOT NULL,
  status TEXT DEFAULT 'draft',
  approved_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Specializations (programs)
CREATE TABLE specializations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  dept_id UUID REFERENCES org_units(id),
  name_ar TEXT NOT NULL,
  name_en TEXT,
  code TEXT,
  duration_semesters INTEGER DEFAULT 4,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Applications
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  admission_plan_id UUID REFERENCES admission_plans(id),
  applicant_name_ar TEXT NOT NULL,
  national_id TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  specialization_id UUID REFERENCES specializations(id),
  gpa NUMERIC(4,2),
  status application_status DEFAULT 'submitted',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_applications_tenant ON applications(tenant_id, status);

-- Trainee Records
CREATE TABLE trainee_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  profile_id UUID NOT NULL REFERENCES profiles(id),
  student_id TEXT UNIQUE,
  specialization_id UUID REFERENCES specializations(id),
  enrollment_status enrollment_status DEFAULT 'active',
  enrollment_date DATE,
  expected_graduation DATE,
  current_semester INTEGER DEFAULT 1,
  gpa NUMERIC(4,2),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_trainee_records_tenant ON trainee_records(tenant_id, enrollment_status);

-- Disciplinary Actions
CREATE TABLE disciplinary_actions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  trainee_id UUID NOT NULL REFERENCES trainee_records(id),
  type disciplinary_type NOT NULL,
  reason TEXT NOT NULL,
  decision_number TEXT,
  issued_by UUID REFERENCES profiles(id),
  issued_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Transfer Requests
CREATE TABLE transfer_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  trainee_id UUID NOT NULL REFERENCES trainee_records(id),
  from_specialization_id UUID REFERENCES specializations(id),
  to_specialization_id UUID REFERENCES specializations(id),
  reason TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Counseling Sessions
CREATE TABLE counseling_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  trainee_id UUID NOT NULL REFERENCES trainee_records(id),
  counselor_id UUID NOT NULL REFERENCES profiles(id),
  session_date TIMESTAMPTZ NOT NULL,
  type TEXT NOT NULL,
  notes TEXT,
  follow_up_date DATE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Activities
CREATE TABLE activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  name_ar TEXT NOT NULL,
  name_en TEXT,
  type TEXT NOT NULL,
  description TEXT,
  start_date DATE,
  end_date DATE,
  coordinator_id UUID REFERENCES profiles(id),
  max_participants INTEGER,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE admission_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE specializations ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE trainee_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE disciplinary_actions ENABLE ROW LEVEL SECURITY;
ALTER TABLE transfer_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE counseling_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admission_plans_tenant" ON admission_plans FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "specs_tenant" ON specializations FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "apps_tenant" ON applications FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "trainees_tenant" ON trainee_records FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "disciplinary_tenant" ON disciplinary_actions FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "transfers_tenant" ON transfer_requests FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "counseling_tenant" ON counseling_sessions FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "activities_tenant" ON activities FOR ALL USING (tenant_id = auth_tenant_id());

CREATE TRIGGER set_trainee_records_updated_at
  BEFORE UPDATE ON trainee_records FOR EACH ROW EXECUTE FUNCTION update_updated_at();

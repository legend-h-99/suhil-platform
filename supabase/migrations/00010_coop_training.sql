-- =============================================================
-- Module: Cooperative Training (التدريب التعاوني)
-- =============================================================

CREATE TYPE placement_status AS ENUM ('pending', 'matched', 'active', 'completed', 'cancelled');

-- Training Companies
CREATE TABLE training_companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  name_ar TEXT NOT NULL,
  name_en TEXT,
  sector TEXT,
  city TEXT,
  contact_person TEXT,
  contact_phone TEXT,
  contact_email TEXT,
  agreement_date DATE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Coop Training Plans
CREATE TABLE coop_training_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  academic_year TEXT NOT NULL,
  semester TEXT NOT NULL,
  total_trainees INTEGER,
  total_companies INTEGER,
  status TEXT DEFAULT 'draft',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Placements
CREATE TABLE coop_placements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  plan_id UUID REFERENCES coop_training_plans(id),
  trainee_id UUID NOT NULL REFERENCES trainee_records(id),
  company_id UUID NOT NULL REFERENCES training_companies(id),
  supervisor_id UUID REFERENCES profiles(id),
  company_supervisor_name TEXT,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  status placement_status DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Coop Evaluations
CREATE TABLE coop_evaluations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  placement_id UUID NOT NULL REFERENCES coop_placements(id),
  evaluator_type TEXT NOT NULL, -- 'college_supervisor', 'company_supervisor'
  evaluator_id UUID REFERENCES profiles(id),
  scores JSONB NOT NULL DEFAULT '{}',
  total_score NUMERIC(5,2),
  comments TEXT,
  evaluation_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Company Visit Reports
CREATE TABLE company_visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  placement_id UUID NOT NULL REFERENCES coop_placements(id),
  visitor_id UUID NOT NULL REFERENCES profiles(id),
  visit_date DATE NOT NULL,
  notes TEXT,
  issues TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE training_companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE coop_training_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE coop_placements ENABLE ROW LEVEL SECURITY;
ALTER TABLE coop_evaluations ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_visits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "companies_tenant" ON training_companies FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "coop_plans_tenant" ON coop_training_plans FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "placements_tenant" ON coop_placements FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "coop_evals_tenant" ON coop_evaluations FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "visits_tenant" ON company_visits FOR ALL USING (tenant_id = auth_tenant_id());

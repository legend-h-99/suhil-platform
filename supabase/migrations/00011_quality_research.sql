-- =============================================================
-- Module: Quality & Research (الجودة والبحث والابتكار)
-- =============================================================

-- Quality Standards
CREATE TABLE quality_standards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  name_ar TEXT NOT NULL,
  name_en TEXT,
  category TEXT NOT NULL,
  description TEXT,
  weight NUMERIC(5,2) DEFAULT 1,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Quality Assessments
CREATE TABLE quality_assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  standard_id UUID NOT NULL REFERENCES quality_standards(id),
  org_unit_id UUID REFERENCES org_units(id),
  period TEXT NOT NULL,
  score NUMERIC(5,2),
  evidence JSONB DEFAULT '[]',
  assessor_id UUID REFERENCES profiles(id),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Research Projects
CREATE TABLE research_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  title_ar TEXT NOT NULL,
  title_en TEXT,
  abstract TEXT,
  principal_investigator_id UUID NOT NULL REFERENCES profiles(id),
  status TEXT DEFAULT 'proposed',
  start_date DATE,
  end_date DATE,
  budget NUMERIC(15,2),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Research Team Members
CREATE TABLE research_team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES research_projects(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id),
  role TEXT DEFAULT 'researcher',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Innovation Proposals
CREATE TABLE innovation_proposals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  title_ar TEXT NOT NULL,
  description TEXT NOT NULL,
  proposed_by UUID NOT NULL REFERENCES profiles(id),
  status TEXT DEFAULT 'submitted',
  review_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Community Service Programs
CREATE TABLE community_programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  name_ar TEXT NOT NULL,
  name_en TEXT,
  description TEXT,
  target_audience TEXT,
  coordinator_id UUID REFERENCES profiles(id),
  start_date DATE,
  end_date DATE,
  max_participants INTEGER,
  status TEXT DEFAULT 'planned',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE quality_standards ENABLE ROW LEVEL SECURITY;
ALTER TABLE quality_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE research_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE research_team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE innovation_proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_programs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "quality_std_tenant" ON quality_standards FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "quality_assess_tenant" ON quality_assessments FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "research_tenant" ON research_projects FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "research_team_tenant" ON research_team_members FOR SELECT USING (
  project_id IN (SELECT id FROM research_projects WHERE tenant_id = auth_tenant_id())
);
CREATE POLICY "innovation_tenant" ON innovation_proposals FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "community_tenant" ON community_programs FOR ALL USING (tenant_id = auth_tenant_id());

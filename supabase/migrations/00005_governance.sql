-- =============================================================
-- Module: Governance & Councils (الحوكمة والمجالس)
-- =============================================================

CREATE TYPE council_type AS ENUM ('college', 'branch', 'institute');
CREATE TYPE meeting_status AS ENUM ('scheduled', 'in_progress', 'completed', 'cancelled');
CREATE TYPE decision_status AS ENUM ('draft', 'approved', 'implemented', 'cancelled');

-- Councils
CREATE TABLE councils (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  type council_type NOT NULL,
  name_ar TEXT NOT NULL,
  name_en TEXT,
  chair_id UUID REFERENCES profiles(id),
  secretary_id UUID REFERENCES profiles(id),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Council Members
CREATE TABLE council_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  council_id UUID NOT NULL REFERENCES councils(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id),
  role TEXT DEFAULT 'member',
  joined_at TIMESTAMPTZ DEFAULT now()
);

-- Council Meetings
CREATE TABLE council_meetings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  council_id UUID NOT NULL REFERENCES councils(id),
  meeting_number INTEGER NOT NULL,
  title_ar TEXT NOT NULL,
  scheduled_at TIMESTAMPTZ NOT NULL,
  location TEXT,
  status meeting_status DEFAULT 'scheduled',
  minutes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Agenda Items
CREATE TABLE agenda_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  meeting_id UUID NOT NULL REFERENCES council_meetings(id) ON DELETE CASCADE,
  title_ar TEXT NOT NULL,
  description TEXT,
  sort_order INTEGER DEFAULT 0,
  presented_by UUID REFERENCES profiles(id)
);

-- Council Decisions
CREATE TABLE council_decisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  meeting_id UUID NOT NULL REFERENCES council_meetings(id),
  agenda_item_id UUID REFERENCES agenda_items(id),
  decision_number TEXT,
  title_ar TEXT NOT NULL,
  content TEXT NOT NULL,
  status decision_status DEFAULT 'draft',
  decided_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Committees
CREATE TABLE committees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  name_ar TEXT NOT NULL,
  name_en TEXT,
  purpose TEXT,
  formed_by UUID REFERENCES profiles(id),
  decision_id UUID REFERENCES council_decisions(id),
  start_date DATE,
  end_date DATE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Committee Members
CREATE TABLE committee_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  committee_id UUID NOT NULL REFERENCES committees(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id),
  role TEXT DEFAULT 'member',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE councils ENABLE ROW LEVEL SECURITY;
ALTER TABLE council_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE council_meetings ENABLE ROW LEVEL SECURITY;
ALTER TABLE agenda_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE council_decisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE committees ENABLE ROW LEVEL SECURITY;
ALTER TABLE committee_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "councils_tenant" ON councils FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "council_members_tenant" ON council_members FOR SELECT USING (
  council_id IN (SELECT id FROM councils WHERE tenant_id = auth_tenant_id())
);
CREATE POLICY "meetings_tenant" ON council_meetings FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "agenda_tenant" ON agenda_items FOR SELECT USING (
  meeting_id IN (SELECT id FROM council_meetings WHERE tenant_id = auth_tenant_id())
);
CREATE POLICY "decisions_tenant" ON council_decisions FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "committees_tenant" ON committees FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "committee_members_tenant" ON committee_members FOR SELECT USING (
  committee_id IN (SELECT id FROM committees WHERE tenant_id = auth_tenant_id())
);

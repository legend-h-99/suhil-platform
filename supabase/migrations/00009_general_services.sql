-- =============================================================
-- Module: General Services (الخدمات العامة)
-- =============================================================

CREATE TYPE maintenance_status AS ENUM ('submitted', 'assigned', 'in_progress', 'completed', 'cancelled');
CREATE TYPE maintenance_priority AS ENUM ('low', 'medium', 'high', 'emergency');

-- Maintenance Requests
CREATE TABLE maintenance_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  request_number TEXT,
  title_ar TEXT NOT NULL,
  description TEXT,
  location TEXT NOT NULL,
  priority maintenance_priority DEFAULT 'medium',
  status maintenance_status DEFAULT 'submitted',
  reported_by UUID NOT NULL REFERENCES profiles(id),
  assigned_to UUID REFERENCES profiles(id),
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_maintenance_tenant ON maintenance_requests(tenant_id, status);

-- Facilities
CREATE TABLE facilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  name_ar TEXT NOT NULL,
  name_en TEXT,
  type TEXT NOT NULL,
  building TEXT,
  floor TEXT,
  capacity INTEGER,
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Safety Inspections
CREATE TABLE safety_inspections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  inspector_id UUID NOT NULL REFERENCES profiles(id),
  facility_id UUID REFERENCES facilities(id),
  inspection_date DATE NOT NULL,
  findings JSONB DEFAULT '[]',
  status TEXT DEFAULT 'completed',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Security Incidents
CREATE TABLE security_incidents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  reported_by UUID NOT NULL REFERENCES profiles(id),
  incident_date TIMESTAMPTZ NOT NULL,
  location TEXT,
  description TEXT NOT NULL,
  severity TEXT DEFAULT 'low',
  status TEXT DEFAULT 'reported',
  resolution TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Clinic Visits
CREATE TABLE clinic_visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  patient_id UUID NOT NULL REFERENCES profiles(id),
  doctor_id UUID REFERENCES profiles(id),
  visit_date TIMESTAMPTZ DEFAULT now(),
  complaint TEXT,
  diagnosis TEXT,
  treatment TEXT,
  follow_up_date DATE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE maintenance_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE safety_inspections ENABLE ROW LEVEL SECURITY;
ALTER TABLE security_incidents ENABLE ROW LEVEL SECURITY;
ALTER TABLE clinic_visits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "maintenance_tenant" ON maintenance_requests FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "facilities_tenant" ON facilities FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "inspections_tenant" ON safety_inspections FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "incidents_tenant" ON security_incidents FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "clinic_tenant" ON clinic_visits FOR ALL USING (tenant_id = auth_tenant_id());

CREATE TRIGGER set_maintenance_updated_at
  BEFORE UPDATE ON maintenance_requests FOR EACH ROW EXECUTE FUNCTION update_updated_at();

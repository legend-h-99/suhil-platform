-- =============================================================
-- TVTC ERP Core Schema: Tenants, Users, Org Units
-- =============================================================

-- Enum types
CREATE TYPE tenant_type AS ENUM ('college', 'branch', 'institute');
CREATE TYPE tenant_category AS ENUM ('A', 'B', 'C');
CREATE TYPE user_type AS ENUM ('employee', 'trainee', 'external');
CREATE TYPE org_unit_type AS ENUM (
  'deanship', 'vice_deanship', 'department', 'unit', 'center', 'committee'
);

-- Tenants (Multi-tenant: colleges, branches, institutes)
CREATE TABLE tenants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_ar TEXT NOT NULL,
  name_en TEXT,
  type tenant_type NOT NULL DEFAULT 'college',
  category tenant_category NOT NULL DEFAULT 'A',
  region_id UUID,
  parent_tenant_id UUID REFERENCES tenants(id),
  settings JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Profiles (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  employee_id TEXT,
  name_ar TEXT NOT NULL,
  name_en TEXT,
  email TEXT,
  phone TEXT,
  national_id TEXT,
  user_type user_type NOT NULL DEFAULT 'employee',
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE UNIQUE INDEX idx_profiles_employee_id ON profiles(tenant_id, employee_id) WHERE employee_id IS NOT NULL;

-- Organizational Units
CREATE TABLE org_units (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  name_ar TEXT NOT NULL,
  name_en TEXT,
  type org_unit_type NOT NULL,
  parent_id UUID REFERENCES org_units(id),
  head_user_id UUID REFERENCES profiles(id),
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_org_units_tenant ON org_units(tenant_id);
CREATE INDEX idx_org_units_parent ON org_units(parent_id);

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_tenants_updated_at
  BEFORE UPDATE ON tenants FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER set_org_units_updated_at
  BEFORE UPDATE ON org_units FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, tenant_id, name_ar, email, user_type)
  VALUES (
    NEW.id,
    COALESCE((NEW.raw_user_meta_data->>'tenant_id')::UUID, (SELECT id FROM tenants LIMIT 1)),
    COALESCE(NEW.raw_user_meta_data->>'name_ar', NEW.email),
    NEW.email,
    COALESCE((NEW.raw_user_meta_data->>'user_type')::user_type, 'employee')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- RLS Policies
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE org_units ENABLE ROW LEVEL SECURITY;

-- Helper function to get current user's tenant
CREATE OR REPLACE FUNCTION auth_tenant_id()
RETURNS UUID AS $$
  SELECT tenant_id FROM profiles WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Tenant isolation policies
CREATE POLICY "tenant_isolation" ON profiles
  FOR ALL USING (tenant_id = auth_tenant_id());

CREATE POLICY "tenant_isolation" ON org_units
  FOR ALL USING (tenant_id = auth_tenant_id());

CREATE POLICY "tenants_read_own" ON tenants
  FOR SELECT USING (id = auth_tenant_id() OR parent_tenant_id = auth_tenant_id());

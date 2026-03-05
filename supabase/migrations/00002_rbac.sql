-- =============================================================
-- TVTC ERP: RBAC — Roles, Permissions, Role-Permissions
-- =============================================================

CREATE TYPE permission_category AS ENUM ('admin', 'financial', 'technical');
CREATE TYPE role_tier AS ENUM ('governance', 'executive', 'vice_dean', 'department', 'staff');

-- Roles
CREATE TABLE roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id),  -- NULL = system-wide role
  role_key TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  name_en TEXT,
  tier role_tier NOT NULL,
  parent_role_key TEXT,  -- hierarchy reference
  is_system_role BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE UNIQUE INDEX idx_roles_key_tenant ON roles(role_key, tenant_id);

-- Permissions
CREATE TABLE permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  module TEXT NOT NULL,
  action TEXT NOT NULL,
  resource TEXT NOT NULL,
  name_ar TEXT,
  name_en TEXT,
  category permission_category NOT NULL DEFAULT 'admin',
  UNIQUE(module, action, resource)
);

-- Role-Permissions junction
CREATE TABLE role_permissions (
  role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  permission_id UUID NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
  constraints JSONB DEFAULT '{}',  -- e.g. {"max_amount": 100000, "scope": "own_department"}
  PRIMARY KEY (role_id, permission_id)
);

-- User-Roles assignment
CREATE TABLE user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  org_unit_id UUID REFERENCES org_units(id),
  is_primary BOOLEAN DEFAULT false,
  start_date DATE DEFAULT CURRENT_DATE,
  end_date DATE,  -- NULL = permanent, date = temporary assignment
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE UNIQUE INDEX idx_user_roles_unique ON user_roles(user_id, role_id, org_unit_id)
  WHERE end_date IS NULL OR end_date > CURRENT_DATE;
CREATE INDEX idx_user_roles_user ON user_roles(user_id);

-- Audit Log
CREATE TABLE audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL,
  user_id UUID,
  action TEXT NOT NULL,
  module TEXT,
  resource_type TEXT,
  resource_id UUID,
  old_data JSONB,
  new_data JSONB,
  ip_address INET,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_audit_log_tenant ON audit_log(tenant_id, created_at DESC);

-- RLS
ALTER TABLE roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE role_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "roles_read" ON roles FOR SELECT USING (
  tenant_id IS NULL OR tenant_id = auth_tenant_id()
);

CREATE POLICY "permissions_read" ON permissions FOR SELECT USING (true);

CREATE POLICY "role_permissions_read" ON role_permissions FOR SELECT USING (
  role_id IN (SELECT id FROM roles WHERE tenant_id IS NULL OR tenant_id = auth_tenant_id())
);

CREATE POLICY "user_roles_read" ON user_roles FOR SELECT USING (
  user_id IN (SELECT id FROM profiles WHERE tenant_id = auth_tenant_id())
);

CREATE POLICY "audit_log_read" ON audit_log FOR SELECT USING (
  tenant_id = auth_tenant_id()
);

-- Helper: check if user has a specific permission
CREATE OR REPLACE FUNCTION user_has_permission(
  p_user_id UUID,
  p_module TEXT,
  p_action TEXT,
  p_resource TEXT
) RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1
    FROM user_roles ur
    JOIN role_permissions rp ON rp.role_id = ur.role_id
    JOIN permissions p ON p.id = rp.permission_id
    WHERE ur.user_id = p_user_id
      AND (ur.end_date IS NULL OR ur.end_date > CURRENT_DATE)
      AND p.module = p_module
      AND p.action = p_action
      AND p.resource = p_resource
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Helper: get all permissions for a user
CREATE OR REPLACE FUNCTION user_permissions(p_user_id UUID)
RETURNS TABLE(module TEXT, action TEXT, resource TEXT, constraints JSONB) AS $$
  SELECT DISTINCT p.module, p.action, p.resource, rp.constraints
  FROM user_roles ur
  JOIN role_permissions rp ON rp.role_id = ur.role_id
  JOIN permissions p ON p.id = rp.permission_id
  WHERE ur.user_id = p_user_id
    AND (ur.end_date IS NULL OR ur.end_date > CURRENT_DATE);
$$ LANGUAGE sql SECURITY DEFINER STABLE;

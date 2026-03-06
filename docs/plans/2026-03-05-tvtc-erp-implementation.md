# TVTC Category A Technical College — SaaS ERP Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a complete multi-tenant SaaS ERP for TVTC Category A Technical Colleges with 15 integrated systems, RBAC derived from the official duties document, and AI-powered analytics + chatbot.

**Architecture:** Modular Monolith in Next.js 15 App Router with Supabase (PostgreSQL + Auth + Realtime + RLS). Multi-tenant isolation via RLS policies. Shared engines for tasks, workflows, operational plans, and reports. AI layer via Claude API with RAG.

**Tech Stack:** Next.js 15, TypeScript, Supabase, Tailwind CSS, Shadcn/ui, Zustand, React Query, Claude API, Vercel

---

## Phase 1: Foundation (Tasks 1-8)

### Task 1: Initialize Next.js Project

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `tailwind.config.ts`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `.env.local`

**Step 1: Scaffold Next.js with TypeScript + Tailwind**

Run:
```bash
cd "/Volumes/Extreme SSD 1/saas-w-5m"
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```

**Step 2: Install core dependencies**

Run:
```bash
npm install @supabase/supabase-js @supabase/ssr zustand @tanstack/react-query zod react-hook-form @hookform/resolvers next-intl date-fns lucide-react
```

**Step 3: Install Shadcn/ui**

Run:
```bash
npx shadcn@latest init -d
npx shadcn@latest add button card input label select table tabs badge dialog sheet dropdown-menu separator avatar command toast sonner form checkbox textarea popover calendar
```

**Step 4: Configure RTL + Arabic support in root layout**

Create `src/app/layout.tsx`:
```tsx
import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "منصة الكلية التقنية | Technical College ERP",
  description: "نظام إدارة متكامل للكليات التقنية فئة أ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="font-cairo antialiased">
        {children}
        <Toaster position="top-center" dir="rtl" />
      </body>
    </html>
  );
}
```

**Step 5: Verify dev server runs**

Run: `npm run dev`
Expected: Server starts at localhost:3000, shows default page with Arabic font

**Step 6: Initialize git and commit**

Run:
```bash
git init
echo "node_modules/\n.next/\n.env.local\n.env" > .gitignore
git add -A
git commit -m "feat: initialize Next.js 15 project with TypeScript, Tailwind, Shadcn/ui, Arabic RTL support"
```

---

### Task 2: Supabase Setup + Core Schema Migration

**Files:**
- Create: `supabase/migrations/00001_core_tenants_users.sql`
- Create: `src/lib/supabase/client.ts`
- Create: `src/lib/supabase/server.ts`
- Create: `src/lib/supabase/middleware.ts`
- Modify: `src/middleware.ts`
- Modify: `.env.local`

**Step 1: Install Supabase CLI and initialize**

Run:
```bash
npm install -D supabase
npx supabase init
```

**Step 2: Create environment variables**

Add to `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

**Step 3: Create Supabase client utilities**

Create `src/lib/supabase/client.ts`:
```typescript
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
```

Create `src/lib/supabase/server.ts`:
```typescript
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createServerSupabaseClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Server Component — ignore
          }
        },
      },
    }
  );
}
```

Create `src/lib/supabase/middleware.ts`:
```typescript
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (
    !user &&
    !request.nextUrl.pathname.startsWith("/login") &&
    !request.nextUrl.pathname.startsWith("/auth")
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
```

Create `src/middleware.ts`:
```typescript
import { updateSession } from "@/lib/supabase/middleware";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
```

**Step 4: Create core tenants + users migration**

Create `supabase/migrations/00001_core_tenants_users.sql`:
```sql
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
```

**Step 5: Commit**

Run:
```bash
git add -A
git commit -m "feat: add Supabase setup with core tenants, profiles, org_units schema and RLS"
```

---

### Task 3: RBAC Schema — Roles & Permissions

**Files:**
- Create: `supabase/migrations/00002_rbac.sql`
- Create: `supabase/seed/roles_seed.sql`

**Step 1: Create RBAC migration**

Create `supabase/migrations/00002_rbac.sql`:
```sql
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
```

**Step 2: Create roles seed data (all 28 roles from document)**

Create `supabase/seed/roles_seed.sql`:
```sql
-- =============================================================
-- Seed: System Roles from TVTC Document (28 roles)
-- =============================================================

-- Tier 0: Governance
INSERT INTO roles (role_key, name_ar, name_en, tier, parent_role_key, is_system_role) VALUES
('council_chair', 'رئيس مجلس المنشأة التدريبية', 'Council Chair', 'governance', NULL, true),
('council_secretary', 'أمين المجلس', 'Council Secretary', 'governance', 'council_chair', true);

-- Tier 1: Executive
INSERT INTO roles (role_key, name_ar, name_en, tier, parent_role_key, is_system_role) VALUES
('dean', 'عميد الكلية', 'College Dean', 'executive', 'council_chair', true),
('institute_director', 'مدير المعهد', 'Institute Director', 'executive', 'council_chair', true),
('secretary', 'سكرتير', 'Secretary', 'executive', 'dean', true);

-- Tier 2: Vice-Deanships & Directors
INSERT INTO roles (role_key, name_ar, name_en, tier, parent_role_key, is_system_role) VALUES
('vd_trainers', 'وكيل شؤون المدربين', 'Vice-Dean Trainers Affairs', 'vice_dean', 'dean', true),
('vd_trainees', 'وكيل شؤون المتدربين', 'Vice-Dean Trainees Affairs', 'vice_dean', 'dean', true),
('vd_quality', 'وكيل الجودة', 'Vice-Dean Quality', 'vice_dean', 'dean', true),
('dir_support_services', 'مدير الخدمات المساندة', 'Director of Support Services', 'vice_dean', 'dean', true);

-- Tier 3: Department Heads & Coordinators
INSERT INTO roles (role_key, name_ar, name_en, tier, parent_role_key, is_system_role) VALUES
('dept_head_training', 'رئيس القسم التدريبي', 'Training Dept Head', 'department', 'vd_trainers', true),
('dept_head_elearning', 'رئيس قسم التدرب الإلكتروني', 'E-Learning Dept Head', 'department', 'vd_trainers', true),
('coord_curriculum', 'منسق وحدة المناهج والإشراف', 'Curriculum Coordinator', 'department', 'vd_trainers', true),
('dept_head_prison_training', 'رئيس قسم تدريب البنات بالسجون', 'Prison Training Dept Head', 'department', 'vd_trainers', true),
('dept_head_admissions', 'رئيس قسم القبول والتسجيل', 'Admissions Dept Head', 'department', 'vd_trainees', true),
('coord_counseling', 'منسق وحدة الخدمات الإرشادية', 'Counseling Coordinator', 'department', 'vd_trainees', true),
('coord_activities', 'منسق وحدة الأنشطة', 'Activities Coordinator', 'department', 'vd_trainees', true),
('dept_head_career', 'رئيس قسم التنسيق الوظيفي', 'Career Coordination Dept Head', 'department', 'vd_trainees', true),
('coord_career', 'منسق وحدة التنسيق الوظيفي', 'Career Coordinator', 'department', 'dept_head_career', true),
('coord_coop_training', 'منسق وحدة التدريب التعاوني', 'Coop Training Coordinator', 'department', 'vd_trainees', true),
('dept_head_finance', 'رئيس قسم الشؤون المالية', 'Finance Dept Head', 'department', 'dir_support_services', true),
('dept_head_admin', 'رئيس قسم الشؤون الإدارية', 'Admin Dept Head', 'department', 'dir_support_services', true),
('dept_head_general_services', 'رئيس قسم الخدمات العامة', 'General Services Dept Head', 'department', 'dir_support_services', true),
('coord_quality', 'منسق وحدة ضبط الجودة', 'Quality Control Coordinator', 'department', 'vd_quality', true),
('head_research_center', 'رئيس مركز البحث والابتكار', 'Research Center Head', 'department', 'dean', true),
('head_community_center', 'رئيس مركز خدمة المجتمع', 'Community Service Center Head', 'department', 'dean', true),
('coord_oversight', 'منسق وحدة الرقابة', 'Oversight Coordinator', 'department', 'dean', true),
('coord_comms', 'منسق وحدة الاتصال المؤسسي', 'Communications Coordinator', 'department', 'dean', true),
('coord_it', 'منسق وحدة تقنية المعلومات', 'IT Coordinator', 'department', 'dean', true);

-- Tier 4: Operational Staff
INSERT INTO roles (role_key, name_ar, name_en, tier, parent_role_key, is_system_role) VALUES
('accountant', 'محاسب', 'Accountant', 'staff', 'dept_head_finance', true),
('warehouse_keeper', 'أمين مستودع', 'Warehouse Keeper', 'staff', 'dept_head_finance', true),
('cashier', 'أمين صندوق', 'Cashier', 'staff', 'dept_head_finance', true),
('coord_admin_comms', 'منسق وحدة الاتصالات الإدارية', 'Admin Communications Coordinator', 'staff', 'dept_head_admin', true),
('hr_auditor', 'مدقق شؤون موظفين', 'HR Auditor', 'staff', 'dept_head_admin', true),
('coord_security', 'منسق وحدة الأمن', 'Security Coordinator', 'staff', 'dept_head_general_services', true),
('coord_facilities', 'منسق وحدة المرافق والصيانة', 'Facilities Coordinator', 'staff', 'dept_head_general_services', true),
('coord_health_safety', 'منسق وحدة الصحة والسلامة', 'Health & Safety Coordinator', 'staff', 'dept_head_general_services', true),
('doctor', 'طبيب', 'Doctor', 'staff', 'dept_head_general_services', true);

-- Special roles
INSERT INTO roles (role_key, name_ar, name_en, tier, parent_role_key, is_system_role) VALUES
('trainee', 'متدرب', 'Trainee', 'staff', NULL, true),
('super_admin', 'مدير النظام', 'System Admin', 'governance', NULL, true);

-- =============================================================
-- Seed: Core Permissions (modular, granular)
-- =============================================================

-- Governance permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('governance', 'create', 'council_meeting', 'إنشاء اجتماع مجلس', 'Create council meeting', 'admin'),
('governance', 'read', 'council_meeting', 'عرض اجتماعات المجلس', 'View council meetings', 'admin'),
('governance', 'approve', 'council_decision', 'اعتماد قرار المجلس', 'Approve council decision', 'admin'),
('governance', 'create', 'agenda_item', 'إضافة بند لجدول الأعمال', 'Add agenda item', 'admin'),
('governance', 'approve', 'operational_plan', 'اعتماد الخطة التشغيلية', 'Approve operational plan', 'admin'),
('governance', 'approve', 'admission_plan', 'اعتماد خطة القبول', 'Approve admission plan', 'admin'),
('governance', 'approve', 'graduation_results', 'اعتماد نتائج الخريجين', 'Approve graduation results', 'admin'),
('governance', 'approve', 'coop_training_plan', 'اعتماد خطة التدريب التعاوني', 'Approve coop training plan', 'admin');

-- Deanship permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('deanship', 'approve', 'leave_request', 'اعتماد الإجازات', 'Approve leave requests', 'admin'),
('deanship', 'create', 'committee', 'تشكيل لجنة', 'Form committee', 'admin'),
('deanship', 'approve', 'performance_eval', 'اعتماد تقييم الأداء', 'Approve performance evaluation', 'admin'),
('deanship', 'create', 'internal_assignment', 'إصدار قرار تكليف داخلي', 'Create internal assignment', 'admin'),
('deanship', 'approve', 'training_schedule', 'اعتماد الجداول التدريبية', 'Approve training schedules', 'admin'),
('deanship', 'nominate', 'leadership', 'ترشيح الوكلاء ورؤساء الأقسام', 'Nominate vice-deans and dept heads', 'admin');

-- Financial permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('finance', 'approve', 'travel_order', 'إصدار أمر الإركاب', 'Issue travel order', 'financial'),
('finance', 'approve', 'direct_purchase', 'اعتماد التأمين المباشر', 'Approve direct purchase', 'financial'),
('finance', 'approve', 'scrap_sale', 'اعتماد بيع الرجيع', 'Approve scrap sale', 'financial'),
('finance', 'create', 'transaction', 'إنشاء معاملة مالية', 'Create financial transaction', 'financial'),
('finance', 'read', 'budget', 'عرض الميزانية', 'View budget', 'financial'),
('finance', 'create', 'purchase_order', 'إنشاء أمر شراء', 'Create purchase order', 'financial'),
('finance', 'approve', 'purchase_order', 'اعتماد أمر شراء', 'Approve purchase order', 'financial'),
('finance', 'manage', 'warehouse', 'إدارة المستودع', 'Manage warehouse', 'financial'),
('finance', 'manage', 'cashier', 'إدارة الصندوق', 'Manage cashier', 'financial');

-- Admissions permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('admissions', 'create', 'application', 'إنشاء طلب قبول', 'Create application', 'admin'),
('admissions', 'approve', 'enrollment', 'اعتماد التسجيل', 'Approve enrollment', 'admin'),
('admissions', 'approve', 'transfer', 'اعتماد التحويل', 'Approve transfer', 'admin'),
('admissions', 'approve', 're_enrollment', 'اعتماد إعادة القيد', 'Approve re-enrollment', 'admin'),
('admissions', 'create', 'graduation', 'إصدار شهادة تخرج', 'Issue graduation certificate', 'admin');

-- Trainees permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('trainees', 'read', 'trainee_record', 'عرض سجل المتدرب', 'View trainee record', 'admin'),
('trainees', 'update', 'trainee_record', 'تعديل سجل المتدرب', 'Update trainee record', 'admin'),
('trainees', 'create', 'disciplinary_action', 'إصدار إجراء تأديبي', 'Create disciplinary action', 'admin');

-- HR permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('hr', 'create', 'employee', 'إضافة موظف', 'Add employee', 'admin'),
('hr', 'read', 'employee', 'عرض بيانات الموظفين', 'View employees', 'admin'),
('hr', 'manage', 'attendance', 'إدارة الحضور والانصراف', 'Manage attendance', 'admin'),
('hr', 'manage', 'training_needs', 'إدارة الاحتياجات التدريبية', 'Manage training needs', 'admin');

-- Tasks permissions (universal)
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('tasks', 'create', 'task', 'إنشاء مهمة', 'Create task', 'admin'),
('tasks', 'read', 'task', 'عرض المهام', 'View tasks', 'admin'),
('tasks', 'update', 'task', 'تحديث مهمة', 'Update task', 'admin'),
('tasks', 'assign', 'task', 'تعيين مهمة', 'Assign task', 'admin');

-- Reports permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('reports', 'create', 'report', 'إنشاء تقرير', 'Create report', 'admin'),
('reports', 'read', 'report', 'عرض التقارير', 'View reports', 'admin'),
('reports', 'read', 'kpi', 'عرض مؤشرات الأداء', 'View KPIs', 'admin');

-- Dashboards permissions
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('dashboards', 'read', 'dashboard', 'عرض لوحة المعلومات', 'View dashboard', 'admin'),
('dashboards', 'manage', 'dashboard', 'إدارة لوحة المعلومات', 'Manage dashboard', 'admin');

-- General services
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('general_services', 'create', 'maintenance_request', 'إنشاء طلب صيانة', 'Create maintenance request', 'admin'),
('general_services', 'manage', 'safety', 'إدارة السلامة', 'Manage safety', 'admin'),
('general_services', 'manage', 'security', 'إدارة الأمن', 'Manage security', 'admin'),
('general_services', 'manage', 'clinic', 'إدارة العيادة', 'Manage clinic', 'admin');

-- Cooperative training
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('coop_training', 'create', 'placement', 'إنشاء تعيين تدريب تعاوني', 'Create coop placement', 'admin'),
('coop_training', 'manage', 'company', 'إدارة شركات التدريب', 'Manage training companies', 'admin'),
('coop_training', 'create', 'evaluation', 'إنشاء تقييم تدريب تعاوني', 'Create coop evaluation', 'admin');

-- AI & Chatbot
INSERT INTO permissions (module, action, resource, name_ar, name_en, category) VALUES
('ai', 'use', 'chatbot', 'استخدام الشات بوت', 'Use chatbot', 'technical'),
('ai', 'read', 'analytics', 'عرض تحليلات الذكاء الاصطناعي', 'View AI analytics', 'technical'),
('ai', 'manage', 'ai_config', 'إدارة إعدادات الذكاء الاصطناعي', 'Manage AI config', 'technical');
```

**Step 3: Commit**

Run:
```bash
git add -A
git commit -m "feat: add RBAC schema (roles, permissions, user_roles) with 28 document-derived roles and seed data"
```

---

### Task 4: RBAC Permission Engine (TypeScript)

**Files:**
- Create: `src/core/rbac/types.ts`
- Create: `src/core/rbac/check-permission.ts`
- Create: `src/core/rbac/financial-threshold.ts`
- Create: `src/core/rbac/role-hierarchy.ts`

**Step 1: Create RBAC types**

Create `src/core/rbac/types.ts`:
```typescript
export type PermissionCategory = "admin" | "financial" | "technical";
export type RoleTier = "governance" | "executive" | "vice_dean" | "department" | "staff";

export interface Role {
  id: string;
  role_key: string;
  name_ar: string;
  name_en: string | null;
  tier: RoleTier;
  parent_role_key: string | null;
}

export interface Permission {
  module: string;
  action: string;
  resource: string;
  constraints?: Record<string, unknown>;
}

export interface UserPermission extends Permission {
  constraints: Record<string, unknown>;
}

export interface FinancialCheckResult {
  allowed: boolean;
  requiresEscalation: boolean;
  escalateTo: string | null;
  reason_ar: string;
  reason_en: string;
}
```

**Step 2: Create permission checker**

Create `src/core/rbac/check-permission.ts`:
```typescript
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { UserPermission } from "./types";

export async function checkPermission(
  userId: string,
  module: string,
  action: string,
  resource: string
): Promise<{ allowed: boolean; constraints?: Record<string, unknown> }> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase.rpc("user_has_permission", {
    p_user_id: userId,
    p_module: module,
    p_action: action,
    p_resource: resource,
  });

  if (error || !data) {
    return { allowed: false };
  }

  // Get constraints if allowed
  const { data: perms } = await supabase.rpc("user_permissions", {
    p_user_id: userId,
  });

  const matchedPerm = (perms as UserPermission[] | null)?.find(
    (p) => p.module === module && p.action === action && p.resource === resource
  );

  return {
    allowed: true,
    constraints: matchedPerm?.constraints ?? {},
  };
}

export async function getUserPermissions(
  userId: string
): Promise<UserPermission[]> {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase.rpc("user_permissions", {
    p_user_id: userId,
  });

  if (error || !data) return [];
  return data as UserPermission[];
}

export async function getUserRoles(userId: string) {
  const supabase = await createServerSupabaseClient();

  const { data } = await supabase
    .from("user_roles")
    .select(`
      *,
      role:roles(*)
    `)
    .eq("user_id", userId)
    .or("end_date.is.null,end_date.gt.now()");

  return data ?? [];
}
```

**Step 3: Create financial threshold checker**

Create `src/core/rbac/financial-threshold.ts`:
```typescript
import type { FinancialCheckResult } from "./types";

const FINANCIAL_LIMITS = {
  scrap_sale: {
    max: 100_000,
    escalateTo: "regional_director",
  },
  direct_insurance: {
    max: 100_000,
    escalateTo: "regional_director",
  },
  direct_purchase: {
    max: null, // within allocated budget, requires purchase committee
    requiresCommittee: true,
  },
} as const;

type FinancialActionType = keyof typeof FINANCIAL_LIMITS;

export function checkFinancialThreshold(
  actionType: FinancialActionType,
  amount: number,
  budgetRemaining?: number
): FinancialCheckResult {
  const rule = FINANCIAL_LIMITS[actionType];

  if ("max" in rule && rule.max !== null && amount > rule.max) {
    return {
      allowed: false,
      requiresEscalation: true,
      escalateTo: "escalateTo" in rule ? rule.escalateTo : null,
      reason_ar: `المبلغ ${amount.toLocaleString("ar-SA")} ريال يتجاوز الحد الأقصى ${rule.max.toLocaleString("ar-SA")} ريال`,
      reason_en: `Amount ${amount.toLocaleString()} SAR exceeds max ${rule.max.toLocaleString()} SAR`,
    };
  }

  if (budgetRemaining !== undefined && amount > budgetRemaining) {
    return {
      allowed: false,
      requiresEscalation: true,
      escalateTo: "dean",
      reason_ar: "المبلغ يتجاوز المتبقي في الميزانية",
      reason_en: "Amount exceeds remaining budget",
    };
  }

  return {
    allowed: true,
    requiresEscalation: false,
    escalateTo: null,
    reason_ar: "المعاملة ضمن الحدود المسموحة",
    reason_en: "Transaction within allowed limits",
  };
}
```

**Step 4: Create role hierarchy utility**

Create `src/core/rbac/role-hierarchy.ts`:
```typescript
export const ROLE_HIERARCHY: Record<string, string[]> = {
  council_chair: ["dean", "institute_director"],
  dean: ["vd_trainers", "vd_trainees", "vd_quality", "dir_support_services", "head_research_center", "head_community_center", "coord_oversight", "coord_comms", "coord_it", "secretary"],
  institute_director: ["vd_trainers", "vd_trainees", "vd_quality", "dir_support_services", "head_research_center", "head_community_center", "coord_oversight", "coord_comms", "coord_it", "secretary"],
  vd_trainers: ["dept_head_training", "dept_head_elearning", "coord_curriculum", "dept_head_prison_training"],
  vd_trainees: ["dept_head_admissions", "coord_counseling", "coord_activities", "dept_head_career", "coord_coop_training"],
  vd_quality: ["coord_quality"],
  dir_support_services: ["dept_head_finance", "dept_head_admin", "dept_head_general_services"],
  dept_head_finance: ["accountant", "warehouse_keeper", "cashier"],
  dept_head_admin: ["coord_admin_comms", "hr_auditor"],
  dept_head_general_services: ["coord_security", "coord_facilities", "coord_health_safety", "doctor"],
  dept_head_career: ["coord_career"],
};

export const ESCALATION_CHAINS: Record<string, string[]> = {
  operational_plan: ["dept_head", "vd", "dean", "council_chair", "regional_director"],
  admission_plan: ["vd_trainees", "dean", "council_chair", "regional_director"],
  graduation_results: ["dept_head", "council_chair"],
  new_specialization: ["dean", "council_chair", "regional_director"],
  financial_approval: ["dept_head_finance", "dir_support_services", "dean"],
  leave_request: ["dept_head", "dean"],
};

export function getSubordinateRoles(roleKey: string): string[] {
  const direct = ROLE_HIERARCHY[roleKey] ?? [];
  const all = [...direct];
  for (const sub of direct) {
    all.push(...getSubordinateRoles(sub));
  }
  return [...new Set(all)];
}

export function getEscalationChain(workflowType: string): string[] {
  return ESCALATION_CHAINS[workflowType] ?? [];
}
```

**Step 5: Commit**

Run:
```bash
git add -A
git commit -m "feat: add RBAC permission engine with financial threshold checker and role hierarchy"
```

---

### Task 5: Workflow Approval Engine

**Files:**
- Create: `supabase/migrations/00003_workflows.sql`
- Create: `src/core/workflows/types.ts`
- Create: `src/core/workflows/approval-engine.ts`

**Step 1: Create workflow schema**

Create `supabase/migrations/00003_workflows.sql`:
```sql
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
  workflow_key TEXT UNIQUE NOT NULL,  -- e.g. 'operational_plan_approval'
  name_ar TEXT NOT NULL,
  name_en TEXT,
  steps JSONB NOT NULL,  -- ordered array of {step_key, name_ar, approver_role_key, auto_escalate_days}
  is_active BOOLEAN DEFAULT true
);

-- Workflow instances (running workflows)
CREATE TABLE workflow_instances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  workflow_definition_id UUID NOT NULL REFERENCES workflow_definitions(id),
  entity_type TEXT NOT NULL,      -- 'operational_plan', 'leave_request', etc.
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
    {"step_key": "dept_review", "name_ar": "مراجعة رئيس القسم", "approver_role_key": "auto_parent", "auto_escalate_days": 3},
    {"step_key": "dean_approval", "name_ar": "اعتماد العميد", "approver_role_key": "dean", "auto_escalate_days": 5}
  ]'::JSONB),

('financial_approval', 'اعتماد مالي', 'Financial Approval',
  '[
    {"step_key": "finance_review", "name_ar": "مراجعة الشؤون المالية", "approver_role_key": "dept_head_finance", "auto_escalate_days": 3},
    {"step_key": "support_services_review", "name_ar": "مراجعة الخدمات المساندة", "approver_role_key": "dir_support_services", "auto_escalate_days": 5},
    {"step_key": "dean_approval", "name_ar": "اعتماد العميد", "approver_role_key": "dean", "auto_escalate_days": 7}
  ]'::JSONB),

('admission_plan', 'خطة القبول', 'Admission Plan',
  '[
    {"step_key": "vd_trainees_review", "name_ar": "مراجعة وكيل شؤون المتدربين", "approver_role_key": "vd_trainees", "auto_escalate_days": 5},
    {"step_key": "dean_review", "name_ar": "مراجعة العميد", "approver_role_key": "dean", "auto_escalate_days": 7},
    {"step_key": "council_approval", "name_ar": "اعتماد المجلس", "approver_role_key": "council_chair", "auto_escalate_days": 14},
    {"step_key": "regional_approval", "name_ar": "رفع لمدير المنطقة", "approver_role_key": "regional_director", "auto_escalate_days": 14}
  ]'::JSONB);
```

**Step 2: Create workflow TypeScript engine**

Create `src/core/workflows/types.ts`:
```typescript
export type WorkflowStatus = "draft" | "pending" | "approved" | "rejected" | "escalated" | "cancelled";
export type ApprovalAction = "submit" | "approve" | "reject" | "escalate" | "return" | "cancel";

export interface WorkflowStep {
  step_key: string;
  name_ar: string;
  approver_role_key: string;
  auto_escalate_days: number;
}

export interface WorkflowInstance {
  id: string;
  tenant_id: string;
  workflow_definition_id: string;
  entity_type: string;
  entity_id: string;
  current_step_index: number;
  status: WorkflowStatus;
  initiated_by: string;
}
```

Create `src/core/workflows/approval-engine.ts`:
```typescript
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { ApprovalAction, WorkflowInstance, WorkflowStep } from "./types";

export async function startWorkflow(params: {
  workflowKey: string;
  entityType: string;
  entityId: string;
  initiatedBy: string;
  tenantId: string;
}): Promise<WorkflowInstance> {
  const supabase = await createServerSupabaseClient();

  // Get workflow definition
  const { data: def } = await supabase
    .from("workflow_definitions")
    .select("*")
    .eq("workflow_key", params.workflowKey)
    .single();

  if (!def) throw new Error(`Workflow ${params.workflowKey} not found`);

  // Create instance
  const { data: instance, error } = await supabase
    .from("workflow_instances")
    .insert({
      tenant_id: params.tenantId,
      workflow_definition_id: def.id,
      entity_type: params.entityType,
      entity_id: params.entityId,
      current_step_index: 0,
      status: "pending",
      initiated_by: params.initiatedBy,
    })
    .select()
    .single();

  if (error) throw error;

  // Log the submit action
  await supabase.from("workflow_actions").insert({
    workflow_instance_id: instance.id,
    step_index: 0,
    action: "submit",
    acted_by: params.initiatedBy,
  });

  return instance as WorkflowInstance;
}

export async function processAction(params: {
  workflowInstanceId: string;
  action: ApprovalAction;
  actedBy: string;
  comment?: string;
}): Promise<WorkflowInstance> {
  const supabase = await createServerSupabaseClient();

  // Get current instance with definition
  const { data: instance } = await supabase
    .from("workflow_instances")
    .select("*, workflow_definition:workflow_definitions(*)")
    .eq("id", params.workflowInstanceId)
    .single();

  if (!instance) throw new Error("Workflow instance not found");

  const steps = instance.workflow_definition.steps as WorkflowStep[];
  const currentStepIndex = instance.current_step_index;

  // Log the action
  await supabase.from("workflow_actions").insert({
    workflow_instance_id: instance.id,
    step_index: currentStepIndex,
    action: params.action,
    acted_by: params.actedBy,
    comment: params.comment,
  });

  let newStatus = instance.status;
  let newStepIndex = currentStepIndex;

  switch (params.action) {
    case "approve":
      if (currentStepIndex >= steps.length - 1) {
        newStatus = "approved";
      } else {
        newStepIndex = currentStepIndex + 1;
        newStatus = "pending";
      }
      break;
    case "reject":
      newStatus = "rejected";
      break;
    case "return":
      newStepIndex = Math.max(0, currentStepIndex - 1);
      newStatus = "pending";
      break;
    case "escalate":
      if (currentStepIndex < steps.length - 1) {
        newStepIndex = currentStepIndex + 1;
        newStatus = "escalated";
      }
      break;
    case "cancel":
      newStatus = "cancelled";
      break;
  }

  // Update instance
  const { data: updated, error } = await supabase
    .from("workflow_instances")
    .update({
      current_step_index: newStepIndex,
      status: newStatus,
    })
    .eq("id", instance.id)
    .select()
    .single();

  if (error) throw error;
  return updated as WorkflowInstance;
}

export async function getWorkflowStatus(entityType: string, entityId: string) {
  const supabase = await createServerSupabaseClient();

  const { data } = await supabase
    .from("workflow_instances")
    .select(`
      *,
      workflow_definition:workflow_definitions(*),
      actions:workflow_actions(*)
    `)
    .eq("entity_type", entityType)
    .eq("entity_id", entityId)
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  return data;
}

export async function getPendingApprovals(userId: string) {
  const supabase = await createServerSupabaseClient();

  // Get user's roles
  const { data: userRoles } = await supabase
    .from("user_roles")
    .select("role:roles(role_key)")
    .eq("user_id", userId);

  const roleKeys = userRoles?.map((ur: any) => ur.role.role_key) ?? [];

  // Get pending instances where current step matches user's role
  const { data: instances } = await supabase
    .from("workflow_instances")
    .select(`
      *,
      workflow_definition:workflow_definitions(*)
    `)
    .eq("status", "pending");

  // Filter by role match on current step
  return (instances ?? []).filter((inst: any) => {
    const steps = inst.workflow_definition.steps as WorkflowStep[];
    const currentStep = steps[inst.current_step_index];
    if (!currentStep) return false;

    if (currentStep.approver_role_key === "auto_parent") {
      return true; // Will be further filtered by org hierarchy
    }
    return roleKeys.includes(currentStep.approver_role_key);
  });
}
```

**Step 3: Commit**

Run:
```bash
git add -A
git commit -m "feat: add workflow approval engine with definitions, instances, and action processing"
```

---

### Task 6: Operational Plans & Tasks Engine (Shared)

**Files:**
- Create: `supabase/migrations/00004_tasks_and_plans.sql`
- Create: `src/core/operational-plans/plan-engine.ts`

**Step 1: Create tasks & operational plans schema**

Create `supabase/migrations/00004_tasks_and_plans.sql`:
```sql
-- =============================================================
-- Shared Engines: Operational Plans + Tasks + Reports
-- =============================================================

CREATE TYPE task_status AS ENUM ('pending', 'in_progress', 'completed', 'overdue', 'cancelled');
CREATE TYPE task_priority AS ENUM ('low', 'medium', 'high', 'urgent');
CREATE TYPE task_type AS ENUM ('operational_plan', 'committee', 'assignment', 'recurring', 'ad_hoc');
CREATE TYPE plan_status AS ENUM ('draft', 'submitted', 'approved', 'in_progress', 'completed');

-- Operational Plans
CREATE TABLE operational_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  org_unit_id UUID NOT NULL REFERENCES org_units(id),
  academic_year TEXT NOT NULL,
  title_ar TEXT NOT NULL,
  title_en TEXT,
  description TEXT,
  status plan_status DEFAULT 'draft',
  submitted_by UUID REFERENCES profiles(id),
  approved_by UUID REFERENCES profiles(id),
  approved_at TIMESTAMPTZ,
  completion_percentage DECIMAL(5,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_op_plans_tenant ON operational_plans(tenant_id, academic_year);

-- Tasks
CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  module TEXT,
  title_ar TEXT NOT NULL,
  title_en TEXT,
  description TEXT,
  type task_type NOT NULL DEFAULT 'ad_hoc',
  priority task_priority DEFAULT 'medium',
  status task_status DEFAULT 'pending',
  assigned_to UUID REFERENCES profiles(id),
  assigned_by UUID REFERENCES profiles(id),
  org_unit_id UUID REFERENCES org_units(id),
  operational_plan_id UUID REFERENCES operational_plans(id),
  due_date DATE,
  completed_at TIMESTAMPTZ,
  parent_task_id UUID REFERENCES tasks(id),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_tasks_tenant ON tasks(tenant_id, status);
CREATE INDEX idx_tasks_assigned ON tasks(assigned_to, status);
CREATE INDEX idx_tasks_plan ON tasks(operational_plan_id);

-- Task comments
CREATE TABLE task_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Task attachments
CREATE TABLE task_attachments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_size INTEGER,
  uploaded_by UUID NOT NULL REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Notifications
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id),
  user_id UUID NOT NULL REFERENCES profiles(id),
  title_ar TEXT NOT NULL,
  title_en TEXT,
  body_ar TEXT,
  body_en TEXT,
  type TEXT NOT NULL,  -- 'task_assigned', 'approval_needed', 'deadline_warning', etc.
  reference_type TEXT,
  reference_id UUID,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_notifications_user ON notifications(user_id, is_read, created_at DESC);

-- RLS
ALTER TABLE operational_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "op_plans_tenant" ON operational_plans
  FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "tasks_tenant" ON tasks
  FOR ALL USING (tenant_id = auth_tenant_id());
CREATE POLICY "task_comments_tenant" ON task_comments
  FOR SELECT USING (task_id IN (SELECT id FROM tasks WHERE tenant_id = auth_tenant_id()));
CREATE POLICY "task_attachments_tenant" ON task_attachments
  FOR SELECT USING (task_id IN (SELECT id FROM tasks WHERE tenant_id = auth_tenant_id()));
CREATE POLICY "notifications_own" ON notifications
  FOR ALL USING (user_id = auth.uid());

-- Triggers
CREATE TRIGGER set_op_plans_updated_at
  BEFORE UPDATE ON operational_plans FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER set_tasks_updated_at
  BEFORE UPDATE ON tasks FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Function: recalculate plan completion
CREATE OR REPLACE FUNCTION recalc_plan_completion()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.operational_plan_id IS NOT NULL THEN
    UPDATE operational_plans SET
      completion_percentage = (
        SELECT COALESCE(
          (COUNT(*) FILTER (WHERE status = 'completed')::DECIMAL / NULLIF(COUNT(*), 0)) * 100,
          0
        )
        FROM tasks WHERE operational_plan_id = NEW.operational_plan_id
      )
    WHERE id = NEW.operational_plan_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER recalc_plan_on_task_change
  AFTER INSERT OR UPDATE OF status ON tasks
  FOR EACH ROW EXECUTE FUNCTION recalc_plan_completion();
```

**Step 2: Create plan engine**

Create `src/core/operational-plans/plan-engine.ts`:
```typescript
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { startWorkflow } from "@/core/workflows/approval-engine";

export async function createOperationalPlan(params: {
  tenantId: string;
  orgUnitId: string;
  academicYear: string;
  titleAr: string;
  titleEn?: string;
  description?: string;
  createdBy: string;
}) {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("operational_plans")
    .insert({
      tenant_id: params.tenantId,
      org_unit_id: params.orgUnitId,
      academic_year: params.academicYear,
      title_ar: params.titleAr,
      title_en: params.titleEn,
      description: params.description,
      submitted_by: params.createdBy,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function submitPlanForApproval(params: {
  planId: string;
  submittedBy: string;
  tenantId: string;
}) {
  const supabase = await createServerSupabaseClient();

  // Update plan status
  await supabase
    .from("operational_plans")
    .update({ status: "submitted" })
    .eq("id", params.planId);

  // Start approval workflow
  return startWorkflow({
    workflowKey: "operational_plan_approval",
    entityType: "operational_plan",
    entityId: params.planId,
    initiatedBy: params.submittedBy,
    tenantId: params.tenantId,
  });
}

export async function getPlanWithTasks(planId: string) {
  const supabase = await createServerSupabaseClient();

  const { data: plan } = await supabase
    .from("operational_plans")
    .select(`
      *,
      org_unit:org_units(name_ar, name_en),
      submitted_by_user:profiles!submitted_by(name_ar),
      approved_by_user:profiles!approved_by(name_ar)
    `)
    .eq("id", planId)
    .single();

  const { data: tasks } = await supabase
    .from("tasks")
    .select(`
      *,
      assigned_to_user:profiles!assigned_to(name_ar, name_en)
    `)
    .eq("operational_plan_id", planId)
    .order("created_at");

  return { plan, tasks: tasks ?? [] };
}
```

**Step 3: Commit**

Run:
```bash
git add -A
git commit -m "feat: add operational plans and tasks engine with auto completion percentage calculation"
```

---

### Task 7: Auth Pages (Login + Dashboard Layout)

**Files:**
- Create: `src/app/(auth)/login/page.tsx`
- Create: `src/app/(auth)/layout.tsx`
- Create: `src/app/(auth)/login/actions.ts`
- Create: `src/app/(dashboard)/layout.tsx`
- Create: `src/app/(dashboard)/page.tsx`
- Create: `src/components/layout/sidebar.tsx`
- Create: `src/components/layout/header.tsx`
- Create: `src/components/layout/sidebar-items.ts`

**Step 1: Create login page**

Create `src/app/(auth)/layout.tsx`:
```tsx
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      {children}
    </div>
  );
}
```

Create `src/app/(auth)/login/actions.ts`:
```typescript
"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function login(formData: FormData) {
  const supabase = await createServerSupabaseClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  });

  if (error) {
    return { error: error.message };
  }

  redirect("/");
}

export async function logout() {
  const supabase = await createServerSupabaseClient();
  await supabase.auth.signOut();
  redirect("/login");
}
```

Create `src/app/(auth)/login/page.tsx`:
```tsx
import { login } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">منصة الكلية التقنية</CardTitle>
        <p className="text-muted-foreground text-sm">تسجيل الدخول للنظام</p>
      </CardHeader>
      <CardContent>
        <form action={login} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">البريد الإلكتروني</Label>
            <Input id="email" name="email" type="email" required dir="ltr" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">كلمة المرور</Label>
            <Input id="password" name="password" type="password" required dir="ltr" />
          </div>
          <Button type="submit" className="w-full">تسجيل الدخول</Button>
        </form>
      </CardContent>
    </Card>
  );
}
```

**Step 2: Create sidebar navigation items**

Create `src/components/layout/sidebar-items.ts`:
```typescript
import {
  LayoutDashboard, Building2, GraduationCap, Users, UserCog,
  Wallet, Wrench, Briefcase, Activity, CheckSquare,
  FileText, Database, BarChart3, Brain, MessageSquare,
  Settings, Shield,
} from "lucide-react";

export const sidebarItems = [
  { key: "dashboard", href: "/", label_ar: "الرئيسية", label_en: "Dashboard", icon: LayoutDashboard },
  { key: "governance", href: "/governance", label_ar: "الحوكمة والمجالس", label_en: "Governance", icon: Shield },
  { key: "deanship", href: "/deanship", label_ar: "العمادة والوكالات", label_en: "Deanship", icon: Building2 },
  { key: "admissions", href: "/admissions", label_ar: "القبول والتسجيل", label_en: "Admissions", icon: GraduationCap },
  { key: "trainees", href: "/trainees", label_ar: "شؤون المتدربين", label_en: "Trainees", icon: Users },
  { key: "hr", href: "/hr", label_ar: "الموارد البشرية", label_en: "HR", icon: UserCog },
  { key: "finance", href: "/finance", label_ar: "الشؤون المالية", label_en: "Finance", icon: Wallet },
  { key: "general-services", href: "/general-services", label_ar: "الخدمات العامة", label_en: "Services", icon: Wrench },
  { key: "cooperative-training", href: "/cooperative-training", label_ar: "التدريب التعاوني", label_en: "Coop Training", icon: Briefcase },
  { key: "activities", href: "/activities", label_ar: "الأنشطة والإرشاد", label_en: "Activities", icon: Activity },
  { type: "separator" as const },
  { key: "tasks", href: "/tasks", label_ar: "المهام", label_en: "Tasks", icon: CheckSquare },
  { key: "reports", href: "/reports", label_ar: "التقارير", label_en: "Reports", icon: FileText },
  { key: "data", href: "/data", label_ar: "البيانات", label_en: "Data", icon: Database },
  { key: "dashboards", href: "/dashboards", label_ar: "لوحات المعلومات", label_en: "Dashboards", icon: BarChart3 },
  { key: "ai", href: "/ai/analytics", label_ar: "الذكاء الاصطناعي", label_en: "AI", icon: Brain },
  { key: "chat", href: "/ai/chat", label_ar: "المحادثة الذكية", label_en: "Chat", icon: MessageSquare },
  { type: "separator" as const },
  { key: "settings", href: "/settings", label_ar: "الإعدادات", label_en: "Settings", icon: Settings },
] as const;
```

**Step 3: Create sidebar component**

Create `src/components/layout/sidebar.tsx`:
```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { sidebarItems } from "./sidebar-items";
import { Separator } from "@/components/ui/separator";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-l border-gray-200 h-screen sticky top-0 overflow-y-auto">
      <div className="p-4 border-b">
        <h1 className="text-lg font-bold text-primary">الكلية التقنية</h1>
        <p className="text-xs text-muted-foreground">نظام الإدارة المتكامل</p>
      </div>
      <nav className="p-2 space-y-1">
        {sidebarItems.map((item, i) => {
          if ("type" in item && item.type === "separator") {
            return <Separator key={`sep-${i}`} className="my-2" />;
          }
          if (!("href" in item)) return null;
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                isActive
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-gray-600 hover:bg-gray-100"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label_ar}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
```

**Step 4: Create header component**

Create `src/components/layout/header.tsx`:
```tsx
import { Bell, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { logout } from "@/app/(auth)/login/actions";

interface HeaderProps {
  user: { name_ar: string; email: string; role_name_ar?: string } | null;
}

export function Header({ user }: HeaderProps) {
  return (
    <header className="h-14 border-b bg-white flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center gap-2">
        <Avatar className="h-8 w-8">
          <AvatarFallback className="text-xs">
            {user?.name_ar?.charAt(0) ?? "م"}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium">{user?.name_ar ?? "مستخدم"}</p>
          <p className="text-xs text-muted-foreground">{user?.role_name_ar ?? ""}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon">
          <Bell className="h-4 w-4" />
        </Button>
        <form action={logout}>
          <Button variant="ghost" size="icon" type="submit">
            <LogOut className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </header>
  );
}
```

**Step 5: Create dashboard layout**

Create `src/app/(dashboard)/layout.tsx`:
```tsx
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("name_ar, email")
    .eq("id", user.id)
    .single();

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header user={profile} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
```

**Step 6: Create main dashboard page**

Create `src/app/(dashboard)/page.tsx`:
```tsx
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckSquare, Users, FileText, AlertTriangle } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Get stats
  const [tasksResult, pendingApprovalsResult] = await Promise.all([
    supabase.from("tasks").select("status", { count: "exact" }).eq("assigned_to", user!.id),
    supabase.from("workflow_instances").select("*", { count: "exact" }).eq("status", "pending"),
  ]);

  const stats = [
    {
      title: "المهام المسندة",
      value: tasksResult.count ?? 0,
      icon: CheckSquare,
      color: "text-blue-600",
    },
    {
      title: "بانتظار الاعتماد",
      value: pendingApprovalsResult.count ?? 0,
      icon: AlertTriangle,
      color: "text-amber-600",
    },
    {
      title: "المتدربين",
      value: "—",
      icon: Users,
      color: "text-green-600",
    },
    {
      title: "التقارير",
      value: "—",
      icon: FileText,
      color: "text-purple-600",
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">لوحة المعلومات الرئيسية</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
```

**Step 7: Commit**

Run:
```bash
git add -A
git commit -m "feat: add auth pages, dashboard layout with RTL sidebar, header, and main dashboard with stats"
```

---

### Task 8: Module Schema Migrations (All 15 Systems)

**Files:**
- Create: `supabase/migrations/00005_governance.sql`
- Create: `supabase/migrations/00006_admissions_trainees.sql`
- Create: `supabase/migrations/00007_hr_trainers.sql`
- Create: `supabase/migrations/00008_finance.sql`
- Create: `supabase/migrations/00009_general_services.sql`
- Create: `supabase/migrations/00010_coop_training_activities.sql`
- Create: `supabase/migrations/00011_reports_dashboards.sql`
- Create: `supabase/migrations/00012_ai_chatbot.sql`

**Step 1: Create all remaining migration files**

These migrations create the module-specific tables as defined in the design document (Section 3: Core Entities). Each file creates the tables for its module with proper foreign keys, indexes, and RLS policies following the same pattern established in migrations 00001-00004.

> **Note for implementing agent:** Generate each migration file following the entity definitions from `docs/plans/2026-03-05-tvtc-erp-design.md` Section 3. Apply the same RLS pattern: `tenant_id = auth_tenant_id()` on every table. Apply `update_updated_at()` trigger on tables with `updated_at` column.

**Step 2: Run migrations against Supabase**

Run:
```bash
npx supabase db push
```

**Step 3: Run seed data**

Run:
```bash
npx supabase db seed
```

**Step 4: Commit**

Run:
```bash
git add -A
git commit -m "feat: add all module-specific database migrations (governance through AI/chatbot)"
```

---

## Phase 2: Module Pages (Tasks 9-23)

> **Note:** Tasks 9-23 follow the same pattern for each module:
> 1. Create the list page at `src/app/(dashboard)/<module>/page.tsx`
> 2. Create the detail/form page at `src/app/(dashboard)/<module>/[id]/page.tsx`
> 3. Create server actions at `src/app/(dashboard)/<module>/actions.ts`
> 4. Create module-specific components at `src/modules/<module>/components/`
> 5. Commit per module

### Task 9: Governance Module Pages
### Task 10: Admissions Module Pages
### Task 11: Trainees Module Pages
### Task 12: HR Module Pages
### Task 13: Finance Module Pages
### Task 14: General Services Module Pages
### Task 15: Cooperative Training Module Pages
### Task 16: Activities Module Pages
### Task 17: Tasks Module Pages
### Task 18: Reports Module Pages
### Task 19: Data Module Pages
### Task 20: Dashboards Module Pages

Each task follows the pattern above. The implementing agent should reference the design document for entity definitions and the RBAC matrix for permission checks on each page.

---

## Phase 3: AI Layer (Tasks 21-23)

### Task 21: AI Analytics System
### Task 22: AI Chatbot (Bilingual)
### Task 23: Dashboard KPI Widgets

---

## Phase 4: Integration & Polish (Tasks 24-26)

### Task 24: Cross-Module Integration Testing
### Task 25: i18n (Arabic/English) Full Coverage
### Task 26: Deploy to Vercel + Supabase Production

---

*End of Implementation Plan*

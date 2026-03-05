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

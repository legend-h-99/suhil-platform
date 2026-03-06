"use client";

import { useRBAC } from "@/lib/rbac/use-rbac";
import type { Ability } from "@/lib/rbac/permissions";

interface CanProps {
  /** The ability to check */
  ability: Ability;
  /** Content shown when user HAS the ability */
  children: React.ReactNode;
  /** Optional fallback when user does NOT have the ability */
  fallback?: React.ReactNode;
}

/**
 * Conditionally renders children based on the current user's RBAC abilities.
 *
 * Usage:
 *   <Can ability="add_task">
 *     <Button>إضافة مهمة</Button>
 *   </Can>
 */
export function Can({ ability, children, fallback = null }: CanProps) {
  const { can } = useRBAC();

  if (!can(ability)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

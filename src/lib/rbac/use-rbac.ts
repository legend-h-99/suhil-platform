"use client";

import { useMockAuth } from "@/lib/mock/auth-context";
import { canAccessRoute, hasAbility, getVisibleGroups, type Ability } from "./permissions";

/**
 * Hook providing RBAC helpers for the current user.
 *
 * Usage:
 *   const { can, canVisit, visibleGroups } = useRBAC();
 *   if (can("approve_budget")) { ... }
 *   if (canVisit("/finance")) { ... }
 */
export function useRBAC() {
  const { user } = useMockAuth();
  const roleKey = user?.role_key ?? "";

  return {
    /** Check fine-grained ability */
    can: (ability: Ability) => hasAbility(roleKey, ability),

    /** Check route access */
    canVisit: (pathname: string) => canAccessRoute(roleKey, pathname),

    /** Sidebar groups visible to this role */
    visibleGroups: getVisibleGroups(roleKey),

    /** Current role key */
    roleKey,
  };
}

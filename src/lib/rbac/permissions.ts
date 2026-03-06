/**
 * Role-Based Access Control (RBAC) configuration.
 *
 * Maps each role_key to:
 *   - allowedRoutes: pages the role can visit (prefix-matched)
 *   - sidebarGroups: which sidebar groups to show
 *   - abilities: fine-grained UI permissions (add, edit, delete, approve)
 */

// ── Route access per role ────────────────────────────────────

/** Routes every authenticated user can access */
const COMMON_ROUTES = ["/dashboard", "/chat", "/settings", "/org-chart"];

/**
 * Role → allowed route prefixes.
 * A route is allowed if it starts with any prefix in this list.
 */
export const ROLE_ROUTES: Record<string, string[]> = {
  college_dean: [
    ...COMMON_ROUTES,
    "/governance",
    "/admissions",
    "/coop-training",
    "/hr",
    "/training-sections",
    "/quality",
    "/finance",
    "/services",
    "/tasks",
  ],
  vice_dean_trainees: [
    ...COMMON_ROUTES,
    "/admissions",
    "/coop-training",
    "/tasks",
  ],
  vice_dean_training: [
    ...COMMON_ROUTES,
    "/hr",
    "/training-sections",
    "/tasks",
  ],
  vice_dean_quality: [
    ...COMMON_ROUTES,
    "/quality",
    "/finance",
    "/tasks",
    "/hr",
  ],
  council_secretary: [
    ...COMMON_ROUTES,
    "/governance",
    "/tasks",
  ],
  department_head: [
    ...COMMON_ROUTES,
    "/hr",
    "/training-sections",
    "/admissions",
    "/tasks",
  ],
  trainer: [
    ...COMMON_ROUTES,
    "/training-sections",
    "/tasks",
  ],
  finance_head: [
    ...COMMON_ROUTES,
    "/finance",
    "/tasks",
  ],
  registrar: [
    ...COMMON_ROUTES,
    "/admissions",
    "/tasks",
  ],
};

// ── Sidebar group visibility per role ────────────────────────

export const ROLE_SIDEBAR_GROUPS: Record<string, string[]> = {
  college_dean: [
    "navMain", "navGovernance", "navTraineeAffairs", "navTrainingAffairs",
    "navQuality", "navSupport", "navSystem",
  ],
  vice_dean_trainees: [
    "navMain", "navTraineeAffairs", "navSystem",
  ],
  vice_dean_training: [
    "navMain", "navTrainingAffairs", "navSystem",
  ],
  vice_dean_quality: [
    "navMain", "navQuality", "navTrainingAffairs", "navSystem",
  ],
  council_secretary: [
    "navMain", "navGovernance", "navSystem",
  ],
  department_head: [
    "navMain", "navTrainingAffairs", "navTraineeAffairs", "navSystem",
  ],
  trainer: [
    "navMain", "navTrainingAffairs", "navSystem",
  ],
  finance_head: [
    "navMain", "navQuality", "navSystem",
  ],
  registrar: [
    "navMain", "navTraineeAffairs", "navSystem",
  ],
};

// ── Fine-grained abilities ───────────────────────────────────

export type Ability =
  | "add_task"
  | "edit_task"
  | "delete_task"
  | "approve_leave"
  | "add_meeting"
  | "edit_meeting"
  | "approve_budget"
  | "add_purchase_order"
  | "edit_purchase_order"
  | "add_trainee"
  | "edit_trainee"
  | "add_trainer"
  | "edit_trainer"
  | "add_section"
  | "edit_section"
  | "add_research"
  | "edit_research"
  | "manage_maintenance"
  | "manage_governance"
  | "add_report";

export const ROLE_ABILITIES: Record<string, Ability[]> = {
  college_dean: [
    "add_task", "edit_task", "delete_task", "approve_leave",
    "add_meeting", "edit_meeting", "approve_budget",
    "add_purchase_order", "edit_purchase_order",
    "add_trainee", "edit_trainee", "add_trainer", "edit_trainer",
    "add_section", "edit_section", "add_research", "edit_research",
    "manage_maintenance", "manage_governance", "add_report",
  ],
  vice_dean_trainees: [
    "add_task", "edit_task", "approve_leave",
    "add_trainee", "edit_trainee", "add_report",
  ],
  vice_dean_training: [
    "add_task", "edit_task", "approve_leave",
    "add_trainer", "edit_trainer", "add_section", "edit_section", "add_report",
  ],
  vice_dean_quality: [
    "add_task", "edit_task", "approve_leave", "approve_budget",
    "add_purchase_order", "edit_purchase_order",
    "add_research", "edit_research", "manage_maintenance", "add_report",
  ],
  council_secretary: [
    "add_meeting", "edit_meeting", "manage_governance",
    "add_task", "edit_task",
  ],
  department_head: [
    "add_task", "edit_task", "add_section", "edit_section",
    "edit_trainer", "add_report",
  ],
  trainer: [
    "edit_task",
  ],
  finance_head: [
    "add_purchase_order", "edit_purchase_order",
    "add_task", "edit_task",
  ],
  registrar: [
    "add_trainee", "edit_trainee",
    "add_task", "edit_task",
  ],
};

// ── Helper functions ─────────────────────────────────────────

/** Check if a role can access a given route path */
export function canAccessRoute(roleKey: string, pathname: string): boolean {
  const routes = ROLE_ROUTES[roleKey];
  if (!routes) return false;
  return routes.some((prefix) => pathname === prefix || pathname.startsWith(prefix + "/"));
}

/** Check if a role has a specific ability */
export function hasAbility(roleKey: string, ability: Ability): boolean {
  const abilities = ROLE_ABILITIES[roleKey];
  if (!abilities) return false;
  return abilities.includes(ability);
}

/** Get sidebar groups visible to a role */
export function getVisibleGroups(roleKey: string): string[] {
  return ROLE_SIDEBAR_GROUPS[roleKey] ?? ROLE_SIDEBAR_GROUPS.college_dean;
}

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

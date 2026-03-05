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

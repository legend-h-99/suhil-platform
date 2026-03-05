"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export type ActionResult<T = null> =
  | { success: true; data: T }
  | { success: false; error: string };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function fetchRows<T = any>(
  table: string,
  options?: {
    select?: string;
    orderBy?: string;
    ascending?: boolean;
    limit?: number;
    filters?: Record<string, unknown>;
  }
): Promise<T[]> {
  const supabase = await createServerSupabaseClient();
  let query = supabase
    .from(table)
    .select(options?.select ?? "*")
    .order(options?.orderBy ?? "created_at", {
      ascending: options?.ascending ?? false,
    });

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  if (options?.filters) {
    for (const [key, value] of Object.entries(options.filters)) {
      if (value !== undefined && value !== null && value !== "") {
        query = query.eq(key, value);
      }
    }
  }

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data as T[]) ?? [];
}

export async function fetchRow<T>(
  table: string,
  id: string,
  select?: string
): Promise<T | null> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from(table)
    .select(select ?? "*")
    .eq("id", id)
    .single();
  if (error) return null;
  return data as T;
}

export async function insertRow<T extends Record<string, unknown>>(
  table: string,
  row: T,
  revalidate?: string
): Promise<ActionResult<{ id: string }>> {
  const supabase = await createServerSupabaseClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return { success: false, error: "غير مصرح" };

  const { data, error } = await supabase
    .from(table)
    .insert(row)
    .select("id")
    .single();

  if (error) return { success: false, error: error.message };
  if (revalidate) revalidatePath(revalidate);
  return { success: true, data: data as { id: string } };
}

export async function updateRow<T extends Record<string, unknown>>(
  table: string,
  id: string,
  updates: Partial<T>,
  revalidate?: string
): Promise<ActionResult> {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from(table).update(updates).eq("id", id);
  if (error) return { success: false, error: error.message };
  if (revalidate) revalidatePath(revalidate);
  return { success: true, data: null };
}

export async function deleteRow(
  table: string,
  id: string,
  revalidate?: string
): Promise<ActionResult> {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) return { success: false, error: error.message };
  if (revalidate) revalidatePath(revalidate);
  return { success: true, data: null };
}

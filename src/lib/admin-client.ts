import { createClient } from "@supabase/supabase-js";
import { ADMIN_PROFILE_TABLE, MENU_BUCKET } from "./constants";
import type { Database } from "./database.types";
import { supabase as publicClient } from "./supabase";

export const adminSupabase = publicClient;

/** Current session's admin profile (null when not logged in / not an admin). */
export async function getAdminProfile() {
  const {
    data: { session },
  } = await adminSupabase.auth.getSession();
  if (!session?.user) return { session: null, profile: null };
  const { data: profile } = await adminSupabase
    .from(ADMIN_PROFILE_TABLE)
    .select("*")
    .eq("id", session.user.id)
    .maybeSingle();
  return { session, profile };
}

export async function signOutAdmin() {
  await adminSupabase.auth.signOut();
}

/** Public URL of an uploaded image. */
export function menuImageUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  return `${base}/storage/v1/object/public/${MENU_BUCKET}/${path.replace(/^\/+/, "")}`;
}

export const storageClient = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "public-anon-key",
);

export type { Database };

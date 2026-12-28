import { createClient } from "@supabase/supabase-js";
import type { Category, Product } from "./types";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

if (!url || !publishableKey) {
  // Fail loudly in development, softly in production.
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables.");
}

export const supabase = createClient(url || "https://placeholder.supabase.co", publishableKey || "public-anon-key", {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export const MENU_BUCKET = "menu-images";

/** Public URL for a storage path in the menu-images bucket. */
export function publicImageUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${url}/storage/v1/object/public/${MENU_BUCKET}/${path.replace(/^\/+/, "")}`;
}

/**
 * Fetch the complete active menu (categories with active products and all
 * translations), ordered for display.
 */
export async function fetchMenu(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categories")
    .select(
      `*,
      category_translations(language_code, name, description),
      products(*, product_translations(language_code, name, ingredients, description))
      `,
    )
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (error) throw error;

  const categories = (data ?? []) as unknown as Category[];
  for (const c of categories) {
    c.products = (c.products ?? [])
      .filter((p) => p.is_available)
      .sort((a, b) => a.display_order - b.display_order);
    for (const p of c.products) {
      p.product_translations = p.product_translations ?? [];
    }
    c.category_translations = c.category_translations ?? [];
  }
  return categories;
}

/** Live updates: subscribe to menu data changes so tablets refresh automatically. */
export function subscribeToMenuChanges(onChange: () => void) {
  const channel = supabase
    .channel("menu-live")
    .on("postgres_changes", { event: "*", schema: "public", table: "products" }, onChange)
    .on("postgres_changes", { event: "*", schema: "public", table: "product_translations" }, onChange)
    .on("postgres_changes", { event: "*", schema: "public", table: "categories" }, onChange)
    .on("postgres_changes", { event: "*", schema: "public", table: "category_translations" }, onChange)
    .on("postgres_changes", { event: "*", schema: "public", table: "restaurant_settings" }, onChange)
    .subscribe();
  return () => {
    void supabase.removeChannel(channel);
  };
}

/** Fetch restaurant settings as a key → value map. */
export async function fetchSettings(): Promise<Record<string, string | null>> {
  const { data, error } = await supabase.from("restaurant_settings").select("setting_key, setting_value");
  if (error) throw error;
  const map: Record<string, string | null> = {};
  for (const row of data ?? []) map[row.setting_key as string] = row.setting_value as string | null;
  return map;
}

/**
 * Fetch the complete menu for the admin area, including inactive categories
 * and unavailable products.
 */
export async function fetchAdminMenu(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categories")
    .select(
      `*,
      category_translations(language_code, name, description),
      products(*, product_translations(language_code, name, ingredients, description))
      `,
    )
    .order("display_order", { ascending: true });

  if (error) throw error;

  const categories = (data ?? []) as unknown as Category[];
  for (const c of categories) {
    c.products = (c.products ?? []).sort((a, b) => a.display_order - b.display_order);
    c.category_translations = c.category_translations ?? [];
  }
  return categories;
}

/** Product helper used across customer + admin UIs. */
export function translationFor<T extends { language_code: string }>(rows: T[] | undefined, lang: string): T | undefined {
  return (rows ?? []).find((r) => r.language_code === lang);
}

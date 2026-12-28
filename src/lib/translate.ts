import type { Language } from "./types";

export const FALLBACK_ORDER: Language[] = ["fr", "es", "en", "ar"];

interface Row {
  language_code: string;
  name: string;
  ingredients?: string | null;
  description?: string | null;
}

/** First non-empty field following FR → ES → EN → AR fallback. */
export function pickField<T extends Row>(rows: T[] | undefined, lang: Language, field: "name" | "ingredients" | "description"): string | null {
  if (!rows || rows.length === 0) return null;
  const order = [lang, ...FALLBACK_ORDER.filter((l) => l !== lang)];
  for (const l of order) {
    const row = rows.find((r) => r.language_code === l);
    const v = row?.[field];
    if (v && v.trim().length > 0) return v;
  }
  return null;
}

export function localizedName(rows: Row[] | undefined, lang: Language): string {
  return pickField(rows, lang, "name") ?? "";
}

export function localizedIngredients(rows: Row[] | undefined, lang: Language): string | null {
  return pickField(rows, lang, "ingredients");
}

export function localizedDescription(rows: Row[] | undefined, lang: Language): string | null {
  return pickField(rows, lang, "description");
}

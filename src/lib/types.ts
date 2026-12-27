export const LANGUAGES = ["fr", "es", "en", "ar"] as const;
export type Language = (typeof LANGUAGES)[number];

export const LANGUAGE_META: Record<Language, { label: string; short: string; dir: "ltr" | "rtl"; flag: string }> = {
  fr: { label: "Français", short: "FR", dir: "ltr", flag: "🇫🇷" },
  es: { label: "Español", short: "ES", dir: "ltr", flag: "🇪🇸" },
  en: { label: "English", short: "EN", dir: "ltr", flag: "🇬🇧" },
  ar: { label: "العربية", short: "AR", dir: "rtl", flag: "🇲🇦" },
};

export function isLanguage(v: string | null | undefined): v is Language {
  return !!v && (LANGUAGES as readonly string[]).includes(v);
}

/** A row of translatable content in one language. */
export interface TranslationRow {
  language_code: Language;
  name: string;
  ingredients: string | null;
  description: string | null;
}

export interface CategoryTranslation {
  language_code: Language;
  name: string;
  description: string | null;
}

export interface ProductTranslation {
  language_code: Language;
  name: string;
  ingredients: string | null;
  description: string | null;
}

export interface Product {
  id: string;
  slug: string;
  category_id: string;
  price: number | null;
  price_unit: string; // "DH" | "DH/kg"
  price_verified: boolean;
  image: string | null; // storage path inside the "menu-images" bucket
  image_source: "ai_generated" | "restaurant" | "none";
  display_order: number;
  is_available: boolean;
  created_at: string;
  updated_at: string;
  product_translations: ProductTranslation[];
}

export interface Category {
  id: string;
  slug: string;
  image: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  category_translations: CategoryTranslation[];
  products?: Product[];
}

export interface RestaurantSettings {
  [key: string]: string | null;
}

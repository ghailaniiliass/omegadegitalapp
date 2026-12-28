import { isLanguage, type Language } from "./types";

export const CUSTOMER_LANG_KEY = "omega3_customer_lang";
export const ADMIN_LANG_KEY = "omega3_admin_lang";

export function getStoredLanguage(key: string, fallback: Language = "fr"): Language {
  if (typeof window === "undefined") return fallback;
  const v = window.localStorage.getItem(key);
  return isLanguage(v) ? v : fallback;
}

export function setStoredLanguage(key: string, lang: Language) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, lang);
}

export function getCustomerLanguage(): Language {
  return getStoredLanguage(CUSTOMER_LANG_KEY, "fr");
}

export function getAdminLanguage(): Language {
  return getStoredLanguage(ADMIN_LANG_KEY, "fr");
}

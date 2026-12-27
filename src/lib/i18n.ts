import { Language } from "./types";

type Dict = Record<string, string>;

const fr: Dict = {
  // Welcome
  "welcome.title": "Bienvenue",
  "welcome.tagline": "Cabo Negro · Maroc",
  "welcome.subtitle": "Restaurant de fruits de mer & cuisine méditerranéenne",
  "welcome.cta": "Découvrir notre carte",
  "welcome.languages": "Choisissez votre langue",

  // Menu
  "menu.title": "Notre Carte",
  "menu.search": "Rechercher un plat…",
  "menu.search.short": "Rechercher",
  "menu.noResults": "Aucun plat ne correspond à votre recherche",
  "menu.back": "Retour",
  "menu.all": "Tout",
  "menu.viewDetails": "Voir",

  // Product
  "product.ingredients": "Ingrédients",
  "product.description": "Description",
  "product.priceTbc": "Prix à confirmer",
  "product.illustrative": "Photo illustrative",
  "product.perKg": "le kilo",
  "product.backToMenu": "Retour à la carte",

  // Footer
  "footer.copyright": "Omega 3 Cabo — Cabo Negro, Maroc",
  "footer.aiNote": "Les photographies sont illustratives et seront remplacées par les photos officielles du restaurant.",
  "footer.contact": "Contact",

  // Common
  "common.loading": "Chargement…",
  "common.error": "Une erreur est survenue. Veuillez réessayer.",
  "common.close": "Fermer",
  "common.currency": "DH",
};

const es: Dict = {
  "welcome.title": "Bienvenidos",
  "welcome.tagline": "Cabo Negro · Marruecos",
  "welcome.subtitle": "Restaurante de mariscos & cocina mediterránea",
  "welcome.cta": "Descubrir nuestra carta",
  "welcome.languages": "Elija su idioma",

  "menu.title": "Nuestra Carta",
  "menu.search": "Buscar un plato…",
  "menu.search.short": "Buscar",
  "menu.noResults": "Ningún plato coincide con su búsqueda",
  "menu.back": "Volver",
  "menu.all": "Todo",
  "menu.viewDetails": "Ver",

  "product.ingredients": "Ingredientes",
  "product.description": "Descripción",
  "product.priceTbc": "Precio por confirmar",
  "product.illustrative": "Foto ilustrativa",
  "product.perKg": "el kilo",
  "product.backToMenu": "Volver a la carta",

  "footer.copyright": "Omega 3 Cabo — Cabo Negro, Marruecos",
  "footer.aiNote": "Las fotografías son ilustrativas y serán sustituidas por las fotos oficiales del restaurante.",
  "footer.contact": "Contacto",

  "common.loading": "Cargando…",
  "common.error": "Ha ocurrido un error. Inténtelo de nuevo.",
  "common.close": "Cerrar",
  "common.currency": "DH",
};

const en: Dict = {
  "welcome.title": "Welcome",
  "welcome.tagline": "Cabo Negro · Morocco",
  "welcome.subtitle": "Seafood restaurant & Mediterranean cuisine",
  "welcome.cta": "Discover our menu",
  "welcome.languages": "Choose your language",

  "menu.title": "Our Menu",
  "menu.search": "Search for a dish…",
  "menu.search.short": "Search",
  "menu.noResults": "No dish matches your search",
  "menu.back": "Back",
  "menu.all": "All",
  "menu.viewDetails": "View",

  "product.ingredients": "Ingredients",
  "product.description": "Description",
  "product.priceTbc": "Price to be confirmed",
  "product.illustrative": "Illustrative photo",
  "product.perKg": "per kilo",
  "product.backToMenu": "Back to the menu",

  "footer.copyright": "Omega 3 Cabo — Cabo Negro, Morocco",
  "footer.aiNote": "Photographs are illustrative and will be replaced by the restaurant's official photos.",
  "footer.contact": "Contact",

  "common.loading": "Loading…",
  "common.error": "Something went wrong. Please try again.",
  "common.close": "Close",
  "common.currency": "MAD",
};

const ar: Dict = {
  "welcome.title": "أهلاً وسهلاً",
  "welcome.tagline": "كابو نيغرو · المغرب",
  "welcome.subtitle": "مطعم المأكولات البحرية والمطبخ المتوسطي",
  "welcome.cta": "اكتشف قائمتنا",
  "welcome.languages": "اختر لغتك",

  "menu.title": "قائمتنا",
  "menu.search": "ابحث عن طبق…",
  "menu.search.short": "بحث",
  "menu.noResults": "لا يوجد طبق مطابق لبحثك",
  "menu.back": "رجوع",
  "menu.all": "الكل",
  "menu.viewDetails": "عرض",

  "product.ingredients": "المكونات",
  "product.description": "الوصف",
  "product.priceTbc": "السعر في انتظار التأكيد",
  "product.illustrative": "صورة توضيحية",
  "product.perKg": "للكيلوغرام",
  "product.backToMenu": "الرجوع إلى القائمة",

  "footer.copyright": "أوميغا 3 كابو — كابو نيغرو، المغرب",
  "footer.aiNote": "الصور توضيحية وسيتم استبدالها بالصور الرسمية للمطعم.",
  "footer.contact": "اتصل بنا",

  "common.loading": "جار التحميل…",
  "common.error": "حدث خطأ. حاول مرة أخرى.",
  "common.close": "إغلاق",
  "common.currency": "د.م.",
};

const dictionaries: Record<Language, Dict> = { fr, es, en, ar };

export function t(lang: Language, key: string): string {
  return dictionaries[lang]?.[key] ?? fr[key] ?? key;
}

export function dirFor(lang: Language): "ltr" | "rtl" {
  return lang === "ar" ? "rtl" : "ltr";
}

/** Format a price for display. */
export function formatPrice(
  price: number | null | undefined,
  unit: string,
  lang: Language,
  opts?: { withUnit?: boolean },
): string {
  if (price === null || price === undefined) return t(lang, "product.priceTbc");
  const value = new Intl.NumberFormat(lang === "ar" ? "ar-MA" : lang === "fr" ? "fr-MA" : lang, {
    minimumFractionDigits: price % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(price);
  const currency = t(lang, "common.currency");
  const withUnit = opts?.withUnit ?? true;
  if (!withUnit) return value;
  if (unit === "DH/kg") {
    return `${value} ${currency}/${lang === "ar" ? "كغ" : "kg"}`;
  }
  return `${value} ${currency}`;
}

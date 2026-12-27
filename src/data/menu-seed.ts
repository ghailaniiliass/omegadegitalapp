import type { Language } from "@/lib/types";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * OMEGA 3 CABO — original restaurant menu (source of truth for DB seeding).
 *
 * Rules encoded here:
 *  - Original Spanish product names are preserved as the `es` source data.
 *  - Prices are numeric; `price_verified: false` flags prices that must be
 *    confirmed by the administrator before being treated as confirmed.
 *  - No ingredient lists are invented — they stay empty until verified.
 *  - Product images reference Supabase Storage paths (AI-generated initially).
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface SeedTranslation {
  name: string;
  ingredients?: string | null;
  description?: string | null;
}

export interface SeedProduct {
  slug: string;
  price: number | null;
  price_unit: "DH" | "DH/kg";
  price_verified: boolean;
  image: string;
  translations: Record<Language, SeedTranslation>;
}

export interface SeedCategory {
  slug: string;
  display_order: number;
  translations: Record<Language, SeedTranslation>;
  products: SeedProduct[];
}

const KG_NOTE = (lang: Language): string =>
  ({
    fr: "Prix indiqué au kilogramme.",
    es: "Precio por kilogramo.",
    en: "Price per kilogram.",
    ar: "السعر لكل كيلوغرام.",
  })[lang];

const kg = (lang: Language): SeedTranslation => ({ name: "", description: KG_NOTE(lang) });

function kgProduct(slug: string, price: number | null, priceVerified: boolean, names: Record<Language, string>): SeedProduct {
  return {
    slug,
    price,
    price_unit: "DH/kg",
    price_verified: priceVerified,
    image: `seed/products/${slug}.jpg`,
    translations: {
      fr: { name: names.fr, description: KG_NOTE("fr") },
      es: { name: names.es, description: KG_NOTE("es") },
      en: { name: names.en, description: KG_NOTE("en") },
      ar: { name: names.ar, description: KG_NOTE("ar") },
    },
  };
}

export const MENU_SEED: SeedCategory[] = [
  {
    slug: "ensaladas",
    display_order: 1,
    translations: {
      fr: { name: "Salades", description: "Salades fraîcheur méditerranéennes" },
      es: { name: "Ensaladas", description: "Ensaladas frescas mediterráneas" },
      en: { name: "Salads", description: "Fresh Mediterranean salads" },
      ar: { name: "السلطات", description: "سلطات متوسطية طازجة" },
    },
    products: [
      {
        slug: "ensalada-mixta-verde",
        price: 45, price_unit: "DH", price_verified: true,
        image: "seed/products/ensalada-mixta-verde.jpg",
        translations: {
          fr: { name: "Salade mixte verte" },
          es: { name: "Ensalada mixta - verde" },
          en: { name: "Mixed green salad" },
          ar: { name: "سلطة خضراء مشكلة" },
        },
      },
      {
        slug: "ensalada-queso-cabra",
        price: 65, price_unit: "DH", price_verified: true,
        image: "seed/products/ensalada-queso-cabra.jpg",
        translations: {
          fr: { name: "Salade de chèvre" },
          es: { name: "Ensalada de queso de cabra" },
          en: { name: "Goat cheese salad" },
          ar: { name: "سلطة جبن الماعز" },
        },
      },
      {
        slug: "ensalada-ventresca-atun",
        price: 70, price_unit: "DH", price_verified: true,
        image: "seed/products/ensalada-ventresca-atun.jpg",
        translations: {
          fr: { name: "Salade de ventrèche de thon" },
          es: { name: "Ensalada de ventresca de atún" },
          en: { name: "Tuna belly salad" },
          ar: { name: "سلطة بطن التونة" },
        },
      },
      {
        slug: "ensaladilla-rusa",
        price: 50, price_unit: "DH", price_verified: true,
        image: "seed/products/ensaladilla-rusa.jpg",
        translations: {
          fr: { name: "Salade russe" },
          es: { name: "Ensaladilla rusa" },
          en: { name: "Russian salad" },
          ar: { name: "السلطة الروسية" },
        },
      },
      {
        slug: "aguacate-gambas",
        price: 65, price_unit: "DH", price_verified: true,
        image: "seed/products/aguacate-gambas.jpg",
        translations: {
          fr: { name: "Avocat aux crevettes" },
          es: { name: "Aguacate con gambas" },
          en: { name: "Avocado with prawns" },
          ar: { name: "أفوكادو بالجمبري" },
        },
      },
      {
        slug: "salpicon-marisco",
        price: 70, price_unit: "DH", price_verified: true,
        image: "seed/products/salpicon-marisco.jpg",
        translations: {
          fr: { name: "Salpicon de fruits de mer" },
          es: { name: "Salpicón de marisco" },
          en: { name: "Seafood salpicón" },
          ar: { name: "سلطة المأكولات البحرية" },
        },
      },
      {
        slug: "ensalada-pulpo",
        price: 50, price_unit: "DH", price_verified: true,
        image: "seed/products/ensalada-pulpo.jpg",
        translations: {
          fr: { name: "Salade de poulpe" },
          es: { name: "Ensalada de pulpo" },
          en: { name: "Octopus salad" },
          ar: { name: "سلطة الأخطبوط" },
        },
      },
      {
        slug: "ensalada-burrata",
        price: 80, price_unit: "DH", price_verified: true,
        image: "seed/products/ensalada-burrata.jpg",
        translations: {
          fr: { name: "Salade de burrata" },
          es: { name: "Ensalada de burrata" },
          en: { name: "Burrata salad" },
          ar: { name: "سلطة البوراتا" },
        },
      },
    ],
  },
  {
    slug: "entrantes",
    display_order: 2,
    translations: {
      fr: { name: "Entrées", description: "Délices de la mer à partager" },
      es: { name: "Entrantes", description: "Delicias del mar para compartir" },
      en: { name: "Starters", description: "Delights from the sea to share" },
      ar: { name: "المقبلات", description: "مقبلات البحر للمشاركة" },
    },
    products: [
      {
        slug: "pastel-cabracho",
        price: 65, price_unit: "DH", price_verified: true,
        image: "seed/products/pastel-cabracho.jpg",
        translations: {
          fr: { name: "Pastel de rascasse" },
          es: { name: "Pastel de cabracho" },
          en: { name: "Scorpionfish cake" },
          ar: { name: "كعكة السمك العقرب" },
        },
      },
      {
        slug: "pulpo-brasa-gallega",
        price: 85, price_unit: "DH", price_verified: true,
        image: "seed/products/pulpo-brasa-gallega.jpg",
        translations: {
          fr: { name: "Poulpe à la braise / à la galicienne" },
          es: { name: "Pulpo - a la brasa / alla Gallega" },
          en: { name: "Grilled octopus / Galician style" },
          ar: { name: "أخطبوط مشوي على الطريقة الغاليكية" },
        },
      },
      {
        slug: "langostinos-empanados",
        price: 100, price_unit: "DH", price_verified: true,
        image: "seed/products/langostinos-empanados.jpg",
        translations: {
          fr: { name: "Langoustines panées" },
          es: { name: "Langostinos empañados" },
          en: { name: "Breaded langoustines" },
          ar: { name: "لانغوستين مقرمشة بالبقسماط" },
        },
      },
      {
        slug: "almejas-marinadas",
        price: 75, price_unit: "DH", price_verified: true,
        image: "seed/products/almejas-marinadas.jpg",
        translations: {
          fr: { name: "Palourdes marinées" },
          es: { name: "Almejas marinadas" },
          en: { name: "Marinated clams" },
          ar: { name: "المحار المتبل" },
        },
      },
      {
        slug: "concha-fina",
        price: 60, price_unit: "DH", price_verified: true,
        image: "seed/products/concha-fina.jpg",
        translations: {
          fr: { name: "Coquilles fines" },
          es: { name: "Concha fina" },
          en: { name: "Fine shell clams" },
          ar: { name: "المحار الناعم" },
        },
      },
      {
        slug: "croquetas-caseras",
        price: 40, price_unit: "DH", price_verified: true,
        image: "seed/products/croquetas-caseras.jpg",
        translations: {
          fr: { name: "Croquettes maison" },
          es: { name: "Croquetas caseras" },
          en: { name: "Homemade croquettes" },
          ar: { name: "كروكيت محلي" },
        },
      },
      {
        slug: "croquetas-choco",
        price: 50, price_unit: "DH", price_verified: true,
        image: "seed/products/croquetas-choco.jpg",
        translations: {
          fr: { name: "Croquettes de seiche" },
          es: { name: "Croquetas de choco" },
          en: { name: "Cuttlefish croquettes" },
          ar: { name: "كروكيت الحبار" },
        },
      },
      {
        slug: "gambas-plancha",
        price: 120, price_unit: "DH", price_verified: false,
        image: "seed/products/gambas-plancha.jpg",
        translations: {
          fr: { name: "Crevettes à la plancha" },
          es: { name: "Gambas a la plancha" },
          en: { name: "Griddled prawns" },
          ar: { name: "جمبري على الصاج" },
        },
      },
      {
        slug: "calamares-fritos",
        price: 100, price_unit: "DH", price_verified: true,
        image: "seed/products/calamares-fritos.jpg",
        translations: {
          fr: { name: "Calmars frits" },
          es: { name: "Calamares fritos" },
          en: { name: "Fried calamari" },
          ar: { name: "كاليماري مقلي" },
        },
      },
      {
        slug: "calamares-rellenos",
        price: 120, price_unit: "DH", price_verified: true,
        image: "seed/products/calamares-rellenos.jpg",
        translations: {
          fr: { name: "Calmars farcis" },
          es: { name: "Calamares rellenos" },
          en: { name: "Stuffed calamari" },
          ar: { name: "كاليماري محشي" },
        },
      },
      {
        slug: "puntillas-frita",
        price: 100, price_unit: "DH", price_verified: true,
        image: "seed/products/puntillas-frita.jpg",
        translations: {
          fr: { name: "Puntillas frites" },
          es: { name: "Puntillas frita" },
          en: { name: "Fried baby squid" },
          ar: { name: "صغير الحبار المقلي" },
        },
      },
      {
        slug: "brochetas-pez-espada",
        price: 90, price_unit: "DH", price_verified: true,
        image: "seed/products/brochetas-pez-espada.jpg",
        translations: {
          fr: { name: "Brochettes d'espadon" },
          es: { name: "Brochetas de pez espada" },
          en: { name: "Swordfish skewers" },
          ar: { name: "سيخ سمك أبو سيف" },
        },
      },
      {
        slug: "brochetas-omega-3",
        price: 100, price_unit: "DH", price_verified: true,
        image: "seed/products/brochetas-omega-3.jpg",
        translations: {
          fr: { name: "Brochettes omega-3" },
          es: { name: "Brochetas omega-3" },
          en: { name: "Omega-3 skewers" },
          ar: { name: "سيخ أوميغا 3" },
        },
      },
      {
        slug: "brochetas-rape",
        price: 120, price_unit: "DH", price_verified: true,
        image: "seed/products/brochetas-rape.jpg",
        translations: {
          fr: { name: "Brochettes de baudroie" },
          es: { name: "Brochetas de rape" },
          en: { name: "Monkfish skewers" },
          ar: { name: "سيخ سمك الضفدع" },
        },
      },
      {
        slug: "salmonete",
        price: 70, price_unit: "DH", price_verified: true,
        image: "seed/products/salmonete.jpg",
        translations: {
          fr: { name: "Rouget" },
          es: { name: "Salmonete" },
          en: { name: "Red mullet" },
          ar: { name: "الروغيت الأحمر" },
        },
      },
    ],
  },
  {
    slug: "pescado-en-kg",
    display_order: 3,
    translations: {
      fr: { name: "Poisson au kilo", description: "Poissons et fruits de mer frais — prix au kilogramme" },
      es: { name: "Pescado en kg", description: "Pescados y mariscos frescos — precio por kilogramo" },
      en: { name: "Fish by the kilo", description: "Fresh fish & seafood — priced per kilogram" },
      ar: { name: "السمك بالكيلو", description: "أسماك ومأكولات بحرية طازجة — السعر بالكيلوغرام" },
    },
    products: [
      kgProduct("dorada", 350, true, { fr: "Daurade", es: "Dorada", en: "Sea bream", ar: "الدوراد" }),
      kgProduct("besugo", 400, true, { fr: "Besugo", es: "Besugo", en: "Red seabream", ar: "البسوغو" }),
      kgProduct("pargo", 350, false, { fr: "Pargo", es: "Pargo", en: "Red snapper", ar: "البارغو" }),
      kgProduct("san-pedro", 300, true, { fr: "Saint-Pierre", es: "San Pedro", en: "John Dory", ar: "سمك سان بيير" }),
      kgProduct("lenguado", 250, true, { fr: "Sole", es: "Lenguado", en: "Sole", ar: "السمك المفلطح" }),
      kgProduct("robalo", null, false, { fr: "Bar (Róbalo)", es: "Róbalo", en: "Sea bass", ar: "القاروص" }),
      kgProduct("mero", 500, false, { fr: "Mérou", es: "Mero", en: "Grouper", ar: "الهامور" }),
      kgProduct("rape", 300, true, { fr: "Baudroie", es: "Rape", en: "Monkfish", ar: "سمك الضفدع" }),
      kgProduct("rodaballo", 350, true, { fr: "Turbot", es: "Rodaballo", en: "Turbot", ar: "التربوت" }),
      kgProduct("langosta", 600, true, { fr: "Langouste", es: "Langosta", en: "Lobster", ar: "الكركند" }),
      kgProduct("gambas-rojas-royal", 1600, false, { fr: "Crevettes rouges royales", es: "Gambas rojas - royal", en: "Royal red prawns", ar: "جمبري أحمر ملكي" }),
      kgProduct("cigala", 800, true, { fr: "Cigale de mer", es: "Cigala", en: "Norway lobster", ar: "سيغالا" }),
      kgProduct("langostinos", 500, true, { fr: "Langoustines", es: "Langostinos", en: "Langoustines", ar: "لانغوستين" }),
    ],
  },
  {
    slug: "filetes",
    display_order: 4,
    translations: {
      fr: { name: "Filets", description: "Filets de poisson préparés à la minute" },
      es: { name: "Filetes", description: "Filetes de pescado preparados al momento" },
      en: { name: "Fillets", description: "Fish fillets freshly prepared" },
      ar: { name: "فيليه", description: "فيليه السمك الطازج" },
    },
    products: [
      {
        slug: "filete-pez-espada",
        price: 100, price_unit: "DH", price_verified: false,
        image: "seed/products/filete-pez-espada.jpg",
        translations: {
          fr: { name: "Filet d'espadon" },
          es: { name: "Pez Espada" },
          en: { name: "Swordfish fillet" },
          ar: { name: "فيليه أبو سيف" },
        },
      },
      {
        slug: "filete-lenguado",
        price: 90, price_unit: "DH", price_verified: true,
        image: "seed/products/filete-lenguado.jpg",
        translations: {
          fr: { name: "Filet de sole" },
          es: { name: "Lenguado" },
          en: { name: "Sole fillet" },
          ar: { name: "فيليه السمك المفلطح" },
        },
      },
      {
        slug: "filete-atun-rojo",
        price: 90, price_unit: "DH", price_verified: true,
        image: "seed/products/filete-atun-rojo.jpg",
        translations: {
          fr: { name: "Filet de thon rouge" },
          es: { name: "Atún rojo" },
          en: { name: "Bluefin tuna fillet" },
          ar: { name: "فيليه التونة الحمراء" },
        },
      },
      {
        slug: "kefta-atun-filete",
        price: 100, price_unit: "DH", price_verified: true,
        image: "seed/products/kefta-atun-filete.jpg",
        translations: {
          fr: { name: "Kefta de thon" },
          es: { name: "Kefta de atún" },
          en: { name: "Tuna kefta" },
          ar: { name: "كفتة التونة" },
        },
      },
      {
        slug: "filete-rape",
        price: 130, price_unit: "DH", price_verified: true,
        image: "seed/products/filete-rape.jpg",
        translations: {
          fr: { name: "Filet de baudroie" },
          es: { name: "Rape" },
          en: { name: "Monkfish fillet" },
          ar: { name: "فيليه سمك الضفدع" },
        },
      },
      {
        slug: "filete-salmon",
        price: 130, price_unit: "DH", price_verified: true,
        image: "seed/products/filete-salmon.jpg",
        translations: {
          fr: { name: "Filet de saumon" },
          es: { name: "Salmón" },
          en: { name: "Salmon fillet" },
          ar: { name: "فيليه السلمون" },
        },
      },
      {
        slug: "filete-san-pedro",
        price: 130, price_unit: "DH", price_verified: true,
        image: "seed/products/filete-san-pedro.jpg",
        translations: {
          fr: { name: "Filet de Saint-Pierre" },
          es: { name: "San Pedro" },
          en: { name: "John Dory fillet" },
          ar: { name: "فيليه سان بيير" },
        },
      },
      {
        slug: "filete-mero",
        price: 150, price_unit: "DH", price_verified: true,
        image: "seed/products/filete-mero.jpg",
        translations: {
          fr: { name: "Filet de mérou" },
          es: { name: "Mero" },
          en: { name: "Grouper fillet" },
          ar: { name: "فيليه الهامور" },
        },
      },
    ],
  },
  {
    slug: "cazuelas-tajin",
    display_order: 5,
    translations: {
      fr: { name: "Casseroles / Tajine", description: "Spécialités mijotées à la marocaine" },
      es: { name: "Cazuelas / Tajín", description: "Especialidades estofadas a la marroquí" },
      en: { name: "Casseroles / Tajine", description: "Slow-cooked Moroccan specialties" },
      ar: { name: "الطواجن والقذائر", description: "تخصصات مطبوخة على الطريقة المغربية" },
    },
    products: [
      {
        slug: "pilpil",
        price: 100, price_unit: "DH", price_verified: true,
        image: "seed/products/pilpil.jpg",
        translations: {
          fr: { name: "Pil-pil" },
          es: { name: "Pilpil" },
          en: { name: "Pil-pil" },
          ar: { name: "بيل بيل" },
        },
      },
      {
        slug: "pulpo-tomate-ajillo",
        price: 90, price_unit: "DH", price_verified: true,
        image: "seed/products/pulpo-tomate-ajillo.jpg",
        translations: {
          fr: { name: "Poulpe à la tomate / à l'ail" },
          es: { name: "Pulpo con tomate / al ajillo" },
          en: { name: "Octopus with tomato / garlic" },
          ar: { name: "أخطبوط بالطماطم / بالثوم" },
        },
      },
      {
        slug: "rape-salsa",
        price: 150, price_unit: "DH", price_verified: false,
        image: "seed/products/rape-salsa.jpg",
        translations: {
          fr: { name: "Baudroie en sauce" },
          es: { name: "Rape en salsa" },
          en: { name: "Monkfish in sauce" },
          ar: { name: "سمك الضفدع بالصلصة" },
        },
      },
      {
        slug: "huevas-pescado",
        price: 90, price_unit: "DH", price_verified: true,
        image: "seed/products/huevas-pescado.jpg",
        translations: {
          fr: { name: "Œufs de poisson" },
          es: { name: "Huevas de pescado" },
          en: { name: "Fish roe" },
          ar: { name: "بيوض السمك" },
        },
      },
      {
        slug: "calamares-salsa-picante",
        price: 100, price_unit: "DH", price_verified: true,
        image: "seed/products/calamares-salsa-picante.jpg",
        translations: {
          fr: { name: "Calmars sauce piquante" },
          es: { name: "Calamares salsa picante" },
          en: { name: "Calamari in spicy sauce" },
          ar: { name: "كاليماري بصلصة حارة" },
        },
      },
      {
        slug: "regamonte-mixto",
        price: 100, price_unit: "DH", price_verified: true,
        image: "seed/products/regamonte-mixto.jpg",
        translations: {
          fr: { name: "Regamonte mixte" },
          es: { name: "Regamonte Mixto" },
          en: { name: "Regamonte mix" },
          ar: { name: "ريغامونتي مشكل" },
        },
      },
      {
        slug: "royal-rape-mero",
        price: 160, price_unit: "DH", price_verified: true,
        image: "seed/products/royal-rape-mero.jpg",
        translations: {
          fr: { name: "Royal — baudroie et mérou" },
          es: { name: "Royal - Rape y Mero" },
          en: { name: "Royal — monkfish & grouper" },
          ar: { name: "رويال — سمك الضفدع والهامور" },
        },
      },
      {
        slug: "espada-salsa",
        price: 100, price_unit: "DH", price_verified: true,
        image: "seed/products/espada-salsa.jpg",
        translations: {
          fr: { name: "Espadon en sauce" },
          es: { name: "Espada salsa" },
          en: { name: "Swordfish in sauce" },
          ar: { name: "أبو سيف بالصلصة" },
        },
      },
      {
        slug: "mero-cazuela",
        price: 150, price_unit: "DH", price_verified: true,
        image: "seed/products/mero-cazuela.jpg",
        translations: {
          fr: { name: "Mérou en casserole" },
          es: { name: "Mero" },
          en: { name: "Grouper casserole" },
          ar: { name: "الهامور بالقذايرة" },
        },
      },
      {
        slug: "taquitos-atun",
        price: 100, price_unit: "DH", price_verified: true,
        image: "seed/products/taquitos-atun.jpg",
        translations: {
          fr: { name: "Taquitos de thon sautés" },
          es: { name: "Taquitos de atún salteados" },
          en: { name: "Sautéed tuna bites" },
          ar: { name: "مكعبات التونة المقلية" },
        },
      },
      {
        slug: "langostinos-cazuela",
        price: 160, price_unit: "DH", price_verified: true,
        image: "seed/products/langostinos-cazuela.jpg",
        translations: {
          fr: { name: "Langoustines" },
          es: { name: "Langostinos" },
          en: { name: "Langoustines" },
          ar: { name: "لانغوستين" },
        },
      },
      {
        slug: "angula-ajillo",
        price: 400, price_unit: "DH", price_verified: true,
        image: "seed/products/angula-ajillo.jpg",
        translations: {
          fr: { name: "Angula à l'ail" },
          es: { name: "Angula al ajillo" },
          en: { name: "Baby eels with garlic" },
          ar: { name: "صغار ثعبان البحر بالثوم" },
        },
      },
      {
        slug: "kefta-atun-cazuela",
        price: 100, price_unit: "DH", price_verified: true,
        image: "seed/products/kefta-atun-cazuela.jpg",
        translations: {
          fr: { name: "Kefta de thon" },
          es: { name: "Kefta de atún" },
          en: { name: "Tuna kefta" },
          ar: { name: "كفتة التونة" },
        },
      },
      {
        slug: "higado-rape",
        price: 100, price_unit: "DH", price_verified: true,
        image: "seed/products/higado-rape.jpg",
        translations: {
          fr: { name: "Foie de baudroie" },
          es: { name: "Hígado de rape" },
          en: { name: "Monkfish liver" },
          ar: { name: "كبد سمك الضفدع" },
        },
      },
    ],
  },
  {
    slug: "atun-rojo",
    display_order: 6,
    translations: {
      fr: { name: "Spécialités de thon rouge", description: "L'excellence du thon rouge" },
      es: { name: "Especialidad de atún rojo", description: "La excelencia del atún rojo" },
      en: { name: "Red tuna specialties", description: "The finest bluefin tuna" },
      ar: { name: "تخصصات التونة الحمراء", description: "أرقى أطباق التونة الحمراء" },
    },
    products: [
      {
        slug: "albondigas-atun-tomate",
        price: 100, price_unit: "DH", price_verified: false,
        image: "seed/products/albondigas-atun-tomate.jpg",
        translations: {
          fr: { name: "Boulettes de thon à la tomate" },
          es: { name: "Albóndigas de atún con tomate" },
          en: { name: "Tuna meatballs in tomato sauce" },
          ar: { name: "كرات التونة بالطماطم" },
        },
      },
      {
        slug: "brochetas-atun-brasa",
        price: 100, price_unit: "DH", price_verified: false,
        image: "seed/products/brochetas-atun-brasa.jpg",
        translations: {
          fr: { name: "Brochettes de thon à la braise" },
          es: { name: "Brochetas de atún a la brasa" },
          en: { name: "Grilled tuna skewers" },
          ar: { name: "سيخ التونة المشوية" },
        },
      },
      {
        slug: "ventresca-rellena",
        price: 120, price_unit: "DH", price_verified: true,
        image: "seed/products/ventresca-rellena.jpg",
        translations: {
          fr: { name: "Ventrèche de thon farcie" },
          es: { name: "Ventresca de atún rellena" },
          en: { name: "Stuffed tuna belly" },
          ar: { name: "بطن التونة المحشية" },
        },
      },
      {
        slug: "tataki-atun",
        price: 120, price_unit: "DH", price_verified: true,
        image: "seed/products/tataki-atun.jpg",
        translations: {
          fr: { name: "Tataki de thon" },
          es: { name: "Tataki de atún" },
          en: { name: "Tuna tataki" },
          ar: { name: "تاتاكي التونة" },
        },
      },
      {
        slug: "carpaccio-atun",
        price: 100, price_unit: "DH", price_verified: true,
        image: "seed/products/carpaccio-atun.jpg",
        translations: {
          fr: { name: "Carpaccio de thon" },
          es: { name: "Carpaccio de atún" },
          en: { name: "Tuna carpaccio" },
          ar: { name: "كارباتشيو التونة" },
        },
      },
      {
        slug: "mojama-atun",
        price: 100, price_unit: "DH", price_verified: true,
        image: "seed/products/mojama-atun.jpg",
        translations: {
          fr: { name: "Mojama de thon maison" },
          es: { name: "Mojama de atún / Casera" },
          en: { name: "Homemade tuna mojama" },
          ar: { name: "الموجاما البيتية" },
        },
      },
    ],
  },
  {
    slug: "pastas",
    display_order: 7,
    translations: {
      fr: { name: "Pâtes", description: "Pâtes fraîches méditerranéennes" },
      es: { name: "Pastas", description: "Pastas frescas mediterráneas" },
      en: { name: "Pasta", description: "Fresh Mediterranean pasta" },
      ar: { name: "المعكرونة", description: "معكرونة متوسطية طازجة" },
    },
    products: [
      {
        slug: "tagliatelle-bolognesa-atun",
        price: 95, price_unit: "DH", price_verified: true,
        image: "seed/products/tagliatelle-bolognesa-atun.jpg",
        translations: {
          fr: { name: "Tagliatelle bolognaise au thon" },
          es: { name: "Tagliatelle Bolognesa de atún" },
          en: { name: "Tuna bolognese tagliatelle" },
          ar: { name: "تاليياتيلي بولونيز بالتونة" },
        },
      },
      {
        slug: "tagliatelle-marinera",
        price: 95, price_unit: "DH", price_verified: true,
        image: "seed/products/tagliatelle-marinera.jpg",
        translations: {
          fr: { name: "Tagliatelle à la marinera" },
          es: { name: "Tagliatelle a la marinera" },
          en: { name: "Seafood tagliatelle" },
          ar: { name: "تاليياتيلي بالمأكولات البحرية" },
        },
      },
      {
        slug: "tagliatelle-norvege-salmon",
        price: 100, price_unit: "DH", price_verified: true,
        image: "seed/products/tagliatelle-norvege-salmon.jpg",
        translations: {
          fr: { name: "Tagliatelle norvégienne au saumon" },
          es: { name: "Tagliatelle norvege con Salmón" },
          en: { name: "Norwegian salmon tagliatelle" },
          ar: { name: "تاليياتيلي نرويجية بالسلمون" },
        },
      },
    ],
  },
  {
    slug: "carne",
    display_order: 8,
    translations: {
      fr: { name: "Viandes", description: "Viandes grillées d'exception" },
      es: { name: "Carne", description: "Carnes a la brasa de primera calidad" },
      en: { name: "Meat", description: "Exceptional grilled meats" },
      ar: { name: "اللحوم", description: "لحوم مشوية فاخرة" },
    },
    products: [
      {
        slug: "solomillo-brasa-salsa",
        price: 160, price_unit: "DH", price_verified: true,
        image: "seed/products/solomillo-brasa-salsa.jpg",
        translations: {
          fr: { name: "Solomillo grillé en sauce" },
          es: { name: "Solomillo a la brasa en salsa" },
          en: { name: "Grilled sirloin in sauce" },
          ar: { name: "لحم سولوميلو مشوي بالصلصة" },
        },
      },
      {
        slug: "entrecot",
        price: 140, price_unit: "DH", price_verified: true,
        image: "seed/products/entrecot.jpg",
        translations: {
          fr: { name: "Entrecôte" },
          es: { name: "Entrecot" },
          en: { name: "Entrecôte" },
          ar: { name: "أنتريكوت" },
        },
      },
      {
        slug: "chuletas-cordero",
        price: 120, price_unit: "DH", price_verified: true,
        image: "seed/products/chuletas-cordero.jpg",
        translations: {
          fr: { name: "Côtelettes d'agneau" },
          es: { name: "Chuletas de cordero" },
          en: { name: "Lamb chops" },
          ar: { name: "ريش الضأن" },
        },
      },
    ],
  },
  {
    slug: "bebidas",
    display_order: 9,
    translations: {
      fr: { name: "Boissons", description: "Boissons rafraîchissantes" },
      es: { name: "Bebidas", description: "Bebidas refrescantes" },
      en: { name: "Drinks", description: "Refreshing drinks" },
      ar: { name: "المشروبات", description: "مشروبات منعشة" },
    },
    products: [
      { slug: "citron", price: 25, price_unit: "DH", price_verified: true, image: "seed/products/citron.jpg",
        translations: { fr: { name: "Citron" }, es: { name: "Citron" }, en: { name: "Lemon" }, ar: { name: "ليمون" } } },
      { slug: "orange", price: 25, price_unit: "DH", price_verified: true, image: "seed/products/orange.jpg",
        translations: { fr: { name: "Orange" }, es: { name: "Orange" }, en: { name: "Orange" }, ar: { name: "برتقال" } } },
      { slug: "sangria", price: 25, price_unit: "DH", price_verified: true, image: "seed/products/sangria.jpg",
        translations: { fr: { name: "Sangria" }, es: { name: "Sangria" }, en: { name: "Sangria" }, ar: { name: "سانغريا" } } },
      { slug: "ananas", price: 40, price_unit: "DH", price_verified: true, image: "seed/products/ananas.jpg",
        translations: { fr: { name: "Ananas" }, es: { name: "Ananas" }, en: { name: "Pineapple" }, ar: { name: "أناناس" } } },
      { slug: "mango", price: 35, price_unit: "DH", price_verified: true, image: "seed/products/mango.jpg",
        translations: { fr: { name: "Mangue" }, es: { name: "Mango" }, en: { name: "Mango" }, ar: { name: "مانجو" } } },
      { slug: "sidi-ali-15l", price: 15, price_unit: "DH", price_verified: true, image: "seed/products/sidi-ali-15l.jpg",
        translations: { fr: { name: "Sidi Ali 1,5 L" }, es: { name: "Sidi Ali 1.5 L" }, en: { name: "Sidi Ali 1.5 L" }, ar: { name: "سيدي علي 1.5 ل" } } },
      { slug: "sidi-ali-50cl", price: 10, price_unit: "DH", price_verified: true, image: "seed/products/sidi-ali-50cl.jpg",
        translations: { fr: { name: "Sidi Ali 50 cl" }, es: { name: "Sidi Ali 50 cl" }, en: { name: "Sidi Ali 50 cl" }, ar: { name: "سيدي علي 50 سل" } } },
      { slug: "sidi-ali-75v", price: 20, price_unit: "DH", price_verified: true, image: "seed/products/sidi-ali-75v.jpg",
        translations: { fr: { name: "Sidi Ali 75V" }, es: { name: "Sidi Ali 75V" }, en: { name: "Sidi Ali 75V" }, ar: { name: "سيدي علي 75V" } } },
      { slug: "sidi-ali-50v", price: 10, price_unit: "DH", price_verified: false, image: "seed/products/sidi-ali-50v.jpg",
        translations: { fr: { name: "Sidi Ali 50V" }, es: { name: "Sidi Ali 50V" }, en: { name: "Sidi Ali 50V" }, ar: { name: "سيدي علي 50V" } } },
      { slug: "sidi-ali-33v", price: 10, price_unit: "DH", price_verified: true, image: "seed/products/sidi-ali-33v.jpg",
        translations: { fr: { name: "Sidi Ali 33V" }, es: { name: "Sidi Ali 33V" }, en: { name: "Sidi Ali 33V" }, ar: { name: "سيدي علي 33V" } } },
      { slug: "oulmes-1l", price: 15, price_unit: "DH", price_verified: false, image: "seed/products/oulmes-1l.jpg",
        translations: { fr: { name: "Oulmes 1 L" }, es: { name: "Oulmes 1 L" }, en: { name: "Oulmes 1 L" }, ar: { name: "أولمس 1 ل" } } },
      { slug: "oulmes-75v", price: 20, price_unit: "DH", price_verified: false, image: "seed/products/oulmes-75v.jpg",
        translations: { fr: { name: "Oulmes 75V" }, es: { name: "Oulmes 75V" }, en: { name: "Oulmes 75V" }, ar: { name: "أولمس 75V" } } },
      { slug: "oulmes-33v", price: 10, price_unit: "DH", price_verified: true, image: "seed/products/oulmes-33v.jpg",
        translations: { fr: { name: "Oulmes 33V" }, es: { name: "Oulmes 33V" }, en: { name: "Oulmes 33V" }, ar: { name: "أولمس 33V" } } },
      { slug: "coca-cola", price: 15, price_unit: "DH", price_verified: true, image: "seed/products/coca-cola.jpg",
        translations: { fr: { name: "Coca-Cola" }, es: { name: "Coca-Cola" }, en: { name: "Coca-Cola" }, ar: { name: "كوكا كولا" } } },
      { slug: "cafe", price: 15, price_unit: "DH", price_verified: true, image: "seed/products/cafe.jpg",
        translations: { fr: { name: "Café" }, es: { name: "Café" }, en: { name: "Coffee" }, ar: { name: "قهوة" } } },
    ],
  },
];

export const RESTAURANT_SETTINGS_SEED: Array<{ setting_key: string; setting_value: string }> = [
  { setting_key: "restaurant_name", setting_value: "Omega 3 Cabo" },
  { setting_key: "restaurant_tagline", setting_value: "Cabo Negro · Maroc" },
  { setting_key: "welcome_message_fr", setting_value: "Bienvenue chez Omega 3 Cabo" },
  { setting_key: "welcome_message_es", setting_value: "Bienvenidos a Omega 3 Cabo" },
  { setting_key: "welcome_message_en", setting_value: "Welcome to Omega 3 Cabo" },
  { setting_key: "welcome_message_ar", setting_value: "أهلاً بكم في أوميغا 3 كابو" },
  { setting_key: "description_fr", setting_value: "Restaurant de fruits de mer et cuisine méditerranéenne à Cabo Negro. Poissons frais, saveurs authentiques." },
  { setting_key: "description_es", setting_value: "Restaurante de mariscos y cocina mediterránea en Cabo Negro. Pescados frescos, sabores auténticos." },
  { setting_key: "description_en", setting_value: "Seafood restaurant and Mediterranean cuisine in Cabo Negro. Fresh fish, authentic flavours." },
  { setting_key: "description_ar", setting_value: "مطعم مأكولات بحرية ومطبخ متوسطي في كابو نيغرو. سمك طازج ونكهات أصيلة." },
  { setting_key: "contact_phone", setting_value: "" },
  { setting_key: "contact_address", setting_value: "Cabo Negro, Tanger-Tétouan-Al Hoceïma, Maroc" },
  { setting_key: "logo_storage_path", setting_value: "brand/logo-ivory.png" },
  { setting_key: "default_language", setting_value: "fr" },
];

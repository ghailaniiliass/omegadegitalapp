"use client";

import { motion } from "framer-motion";
import { formatPrice, t } from "@/lib/i18n";
import { localizedIngredients, localizedName } from "@/lib/translate";
import type { Language, Product } from "@/lib/types";
import MenuImage from "../MenuImage";

interface Props {
  product: Product;
  lang: Language;
  onSelect: (p: Product) => void;
}

export default function ProductCard({ product, lang, onSelect }: Props) {
  const name = localizedName(product.product_translations, lang);
  const ingredients = localizedIngredients(product.product_translations, lang);
  const isKg = product.price_unit === "DH/kg";

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(product)}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group flex w-full flex-col overflow-hidden rounded-3xl bg-white text-start shadow-card ring-1 ring-ivory-border/60 transition-shadow hover:shadow-luxury focus:outline-none focus-visible:ring-2 focus-visible:ring-forest"
    >
      <div className="relative">
        <MenuImage
          path={product.image}
          slug={product.slug}
          alt={name}
          className="aspect-[4/3] w-full"
        />
        {product.image_source === "ai_generated" && (
          <span className="absolute bottom-3 start-3 rounded-full bg-ink/55 px-2.5 py-1 text-[10px] font-medium tracking-wide text-ivory backdrop-blur-sm">
            {t(lang, "product.illustrative")}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <h3 className="font-display text-lg font-semibold leading-snug text-ink">{name}</h3>
        {ingredients && (
          <p className="line-clamp-2 text-sm leading-relaxed text-ink-muted">{ingredients}</p>
        )}
        <div className="mt-auto flex items-end justify-between pt-3">
          {product.price !== null && product.price !== undefined ? (
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-forest">
                {formatPrice(product.price, product.price_unit, lang, { withUnit: false })}
                <span className="ms-1.5 text-sm font-semibold text-sage">
                  {t(lang, "common.currency")}
                  {isKg && <span className="text-xs font-medium text-ink-muted"> /kg</span>}
                </span>
              </span>
              {!product.price_verified && (
                <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-amber-700">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-500" />
                  {t(lang, "product.priceTbc")}
                </span>
              )}
            </div>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-700">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-500" />
              {t(lang, "product.priceTbc")}
            </span>
          )}
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ivory-warm text-forest transition-colors group-hover:bg-forest group-hover:text-ivory">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="rtl:-scale-x-100">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
    </motion.button>
  );
}

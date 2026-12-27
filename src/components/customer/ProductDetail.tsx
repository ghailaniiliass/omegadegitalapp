"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { formatPrice, t } from "@/lib/i18n";
import { localizedDescription, localizedIngredients, localizedName } from "@/lib/translate";
import type { Language, Product } from "@/lib/types";
import MenuImage from "../MenuImage";

interface Props {
  product: Product | null;
  lang: Language;
  onClose: () => void;
}

export default function ProductDetail({ product, lang, onClose }: Props) {
  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  const name = product ? localizedName(product.product_translations, lang) : "";
  const ingredients = product ? localizedIngredients(product.product_translations, lang) : null;
  const description = product ? localizedDescription(product.product_translations, lang) : null;

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={name}
        >
          <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="relative z-10 flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-ivory shadow-luxury sm:rounded-3xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t(lang, "common.close")}
              className="absolute end-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-ink/50 text-ivory backdrop-blur transition hover:bg-ink/70"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <div className="grid overflow-y-auto md:grid-cols-2">
              <div className="relative">
                <MenuImage path={product.image} slug={product.slug} alt={name} className="aspect-[4/3] w-full md:aspect-auto md:h-full md:min-h-[420px]" />
                {product.image_source === "ai_generated" && (
                  <span className="absolute bottom-4 start-4 rounded-full bg-ink/55 px-3 py-1.5 text-[11px] font-medium tracking-wide text-ivory backdrop-blur-sm">
                    {t(lang, "product.illustrative")}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-4 p-6 sm:p-8">
                <h2 className="font-display text-3xl font-semibold leading-tight text-ink">{name}</h2>

                {description && (
                  <div>
                    <h3 className="mb-1.5 text-xs font-bold uppercase tracking-[0.18em] text-sage">{t(lang, "product.description")}</h3>
                    <p className="leading-relaxed text-ink-soft">{description}</p>
                  </div>
                )}

                {ingredients && (
                  <div>
                    <h3 className="mb-1.5 text-xs font-bold uppercase tracking-[0.18em] text-sage">{t(lang, "product.ingredients")}</h3>
                    <p className="leading-relaxed text-ink-soft">{ingredients}</p>
                  </div>
                )}

                <div className="mt-auto border-t border-ivory-border pt-5">
                  {product.price !== null && product.price !== undefined ? (
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-3xl font-bold tracking-tight text-forest">
                        {formatPrice(product.price, product.price_unit, lang, { withUnit: false })}
                        <span className="ms-2 text-base font-semibold text-sage">
                          {t(lang, "common.currency")}
                          {product.price_unit === "DH/kg" && <span className="text-sm font-medium text-ink-muted"> /kg</span>}
                        </span>
                      </span>
                      {!product.price_verified && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-800">
                          <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-500" />
                          {t(lang, "product.priceTbc")}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1.5 text-sm font-medium text-amber-800">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-500" />
                      {t(lang, "product.priceTbc")}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 w-full rounded-full bg-forest py-4 text-base font-semibold text-ivory shadow-card transition hover:bg-forest-deep active:scale-[0.99]"
                  >
                    {t(lang, "product.backToMenu")}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

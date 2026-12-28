"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useAdmin } from "@/components/admin/admin-context";
import { ta } from "@/lib/i18n-admin";
import { fetchAdminMenu } from "@/lib/supabase";
import { localizedName } from "@/lib/translate";
import type { Category } from "@/lib/types";
import { LANGUAGES } from "@/lib/types";

function missingTranslation(p: NonNullable<Category["products"]>[number]): boolean {
  return LANGUAGES.some((l) => {
    const row = p.product_translations.find((t: { language_code: string }) => t.language_code === l);
    return !row || !row.name.trim();
  });
}

export default function AdminDashboardPage() {
  const { lang } = useAdmin();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchAdminMenu()
      .then(setCategories)
      .catch((e) => {
        console.error(e);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => {
    const products = categories.flatMap((c) => c.products ?? []);
    return {
      totalCategories: categories.length,
      totalProducts: products.length,
      available: products.filter((p) => p.is_available).length,
      hidden: products.filter((p) => !p.is_available).length,
      missingPhotos: products.filter((p) => !p.image),
      missingTranslations: products.filter(missingTranslation),
      unverifiedPrices: products.filter((p) => !p.price_verified),
    };
  }, [categories]);

  const cards = [
    { label: ta(lang, "stats.totalCategories"), value: stats.totalCategories, tint: "bg-forest" },
    { label: ta(lang, "stats.totalProducts"), value: stats.totalProducts, tint: "bg-forest-deep" },
    { label: ta(lang, "stats.available"), value: stats.available, tint: "bg-emerald-700" },
    { label: ta(lang, "stats.hidden"), value: stats.hidden, tint: "bg-ink-muted" },
    { label: ta(lang, "stats.missingPhotos"), value: stats.missingPhotos.length, tint: "bg-amber-600", href: "/admin/products" },
    { label: ta(lang, "stats.missingTranslations"), value: stats.missingTranslations.length, tint: "bg-amber-600", href: "/admin/products" },
    { label: ta(lang, "stats.unverifiedPrices"), value: stats.unverifiedPrices.length, tint: "bg-red-600", href: "/admin/products" },
  ];

  const attentionSections = [
    { title: ta(lang, "stats.unverifiedPrices"), items: stats.unverifiedPrices, tone: "text-red-700 bg-red-50 ring-red-100" },
    { title: ta(lang, "stats.missingPhotos"), items: stats.missingPhotos, tone: "text-amber-800 bg-amber-50 ring-amber-100" },
    { title: ta(lang, "stats.missingTranslations"), items: stats.missingTranslations, tone: "text-amber-800 bg-amber-50 ring-amber-100" },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="img-shimmer h-28 rounded-3xl" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-forest sm:text-4xl">{ta(lang, "stats.overview")}</h1>
        <p className="mt-2 text-ink-muted">{ta(lang, "stats.recentNote")}</p>
      </div>

      {error && (
        <p className="mb-6 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-100">
          {ta(lang, "common.error")}
        </p>
      )}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {cards.map((c) => {
          const inner = (
            <>
              <span className={`mb-3 inline-block h-2.5 w-10 rounded-full ${c.tint}`} />
              <p className="font-display text-4xl font-semibold text-ink">{c.value}</p>
              <p className="mt-1 text-sm font-medium text-ink-muted">{c.label}</p>
            </>
          );
          const cls = "rounded-3xl bg-white p-5 shadow-soft ring-1 ring-ivory-border/70 transition hover:shadow-card";
          return c.href ? (
            <Link key={c.label} href={c.href} className={cls}>
              {inner}
            </Link>
          ) : (
            <div key={c.label} className={cls}>
              {inner}
            </div>
          );
        })}
      </div>

      <section className="mt-10 rounded-3xl bg-white p-6 shadow-soft ring-1 ring-ivory-border/70 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-forest">{ta(lang, "stats.attention")}</h2>
        {stats.unverifiedPrices.length === 0 && stats.missingPhotos.length === 0 && stats.missingTranslations.length === 0 ? (
          <p className="mt-4 text-ink-muted">{ta(lang, "stats.allGood")}</p>
        ) : (
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {attentionSections.map((sec) => (
              <div key={sec.title}>
                <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-sage">
                  {sec.title} <span className="text-ink-muted">({sec.items.length})</span>
                </h3>
                {sec.items.length === 0 ? (
                  <p className="text-sm text-ink-muted">—</p>
                ) : (
                  <ul className="space-y-2">
                    {sec.items.slice(0, 8).map((p) => (
                      <li key={p.id}>
                        <Link
                          href={`/admin/products/${p.id}`}
                          className="block truncate rounded-xl px-4 py-3 text-sm font-medium ring-1 transition hover:brightness-95"
                          style={{}}
                        >
                          <span className={`rounded-xl px-3 py-2 ${sec.tone} block truncate`}>
                            {localizedName(p.product_translations, lang) || p.slug}
                          </span>
                        </Link>
                      </li>
                    ))}
                    {sec.items.length > 8 && <li className="px-3 text-xs text-ink-muted">+{sec.items.length - 8}</li>}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

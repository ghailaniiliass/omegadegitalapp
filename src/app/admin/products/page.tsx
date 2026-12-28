"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import Toggle from "@/components/admin/Toggle";
import { useAdmin } from "@/components/admin/admin-context";
import MenuImage from "@/components/MenuImage";
import { ta } from "@/lib/i18n-admin";
import { fetchAdminMenu, supabase } from "@/lib/supabase";
import { localizedName } from "@/lib/translate";
import { LANGUAGES, type Category, type Product } from "@/lib/types";

type StatusFilter = "all" | "available" | "unavailable" | "unverified" | "missing-photo" | "missing-translation";

function hasMissingTranslation(p: Product): boolean {
  return LANGUAGES.some((l) => {
    const row = p.product_translations.find((t) => t.language_code === l);
    return !row || !row.name.trim();
  });
}

interface Row {
  product: Product;
  category: Category;
}

export default function AdminProductsPage() {
  const { lang } = useAdmin();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [catFilter, setCatFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [toast, setToast] = useState<{ ok: boolean; msg: string } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Row | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      setCategories(await fetchAdminMenu());
    } catch (e) {
      console.error(e);
      setToast({ ok: false, msg: ta(lang, "common.error") });
    } finally {
      setLoading(false);
    }
  }, [lang]);

  useEffect(() => {
    void load();
  }, [load]);

  const flash = (ok: boolean, msg: string) => {
    setToast({ ok, msg });
    window.setTimeout(() => setToast(null), 4000);
  };

  const rows = useMemo<Row[]>(() => {
    const q = query.trim().toLowerCase();
    const out: Row[] = [];
    for (const cat of categories) {
      if (catFilter !== "all" && cat.id !== catFilter) continue;
      for (const product of cat.products ?? []) {
        if (statusFilter === "available" && !product.is_available) continue;
        if (statusFilter === "unavailable" && product.is_available) continue;
        if (statusFilter === "unverified" && product.price_verified) continue;
        if (statusFilter === "missing-photo" && product.image) continue;
        if (statusFilter === "missing-translation" && !hasMissingTranslation(product)) continue;
        if (q) {
          const names = LANGUAGES.map((l) => localizedName(product.product_translations, l));
          if (!names.some((n) => n.toLowerCase().includes(q))) continue;
        }
        out.push({ product, category: cat });
      }
    }
    return out;
  }, [categories, query, catFilter, statusFilter]);

  const patchProduct = (id: string, patch: Partial<Product>) => {
    setCategories((prev) =>
      prev.map((c) => ({ ...c, products: (c.products ?? []).map((p) => (p.id === id ? { ...p, ...patch } : p)) })),
    );
  };

  const toggleAvailable = async (p: Product, v: boolean) => {
    patchProduct(p.id, { is_available: v });
    const { error } = await supabase.from("products").update({ is_available: v }).eq("id", p.id);
    if (error) {
      patchProduct(p.id, { is_available: !v });
      flash(false, ta(lang, "common.error"));
    }
  };

  const move = async (p: Product, dir: -1 | 1) => {
    const cat = categories.find((c) => c.id === p.category_id);
    if (!cat) return;
    const sorted = [...(cat.products ?? [])].sort((a, b) => a.display_order - b.display_order);
    const idx = sorted.findIndex((x) => x.id === p.id);
    const neighbour = sorted[idx + dir];
    if (!neighbour) return;
    const a = p.display_order;
    const b = neighbour.display_order;
    patchProduct(p.id, { display_order: b });
    patchProduct(neighbour.id, { display_order: a });
    await supabase.from("products").update({ display_order: b }).eq("id", p.id);
    await supabase.from("products").update({ display_order: a }).eq("id", neighbour.id);
  };

  const doDelete = async () => {
    if (!confirmDelete) return;
    setBusy(true);
    const { error } = await supabase.from("products").delete().eq("id", confirmDelete.product.id);
    setBusy(false);
    if (error) {
      flash(false, ta(lang, "common.error"));
    } else {
      flash(true, ta(lang, "products.deleted"));
      setConfirmDelete(null);
      void load();
    }
  };

  const inputCls =
    "min-h-12 rounded-full border border-ivory-border bg-white px-4 py-3 text-base shadow-soft outline-none focus:border-sage focus:ring-2 focus:ring-sage/30";

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="font-display text-3xl font-semibold text-forest sm:text-4xl">{ta(lang, "products.title")}</h1>
        <Link
          href="/admin/products/new"
          className="ms-auto rounded-full bg-forest px-6 py-3 font-semibold text-ivory shadow-card transition hover:bg-forest-deep"
        >
          + {ta(lang, "products.add")}
        </Link>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mb-5 rounded-2xl px-4 py-3 text-sm font-medium ring-1 ${
              toast.ok ? "bg-emerald-50 text-emerald-800 ring-emerald-100" : "bg-red-50 text-red-700 ring-red-100"
            }`}
          >
            {toast.msg}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-52 flex-1">
          <svg className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-sage" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ta(lang, "common.search")}
            className={`${inputCls} w-full ps-10`}
          />
        </div>
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className={inputCls} aria-label={ta(lang, "products.category")}>
          <option value="all">{ta(lang, "common.all")}</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {localizedName(c.category_translations, lang) || c.slug}
            </option>
          ))}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as StatusFilter)} className={inputCls} aria-label={ta(lang, "common.actions")}>
          <option value="all">{ta(lang, "common.all")}</option>
          <option value="available">{ta(lang, "common.available")}</option>
          <option value="unavailable">{ta(lang, "common.unavailable")}</option>
          <option value="unverified">{ta(lang, "stats.unverifiedPrices")}</option>
          <option value="missing-photo">{ta(lang, "stats.missingPhotos")}</option>
          <option value="missing-translation">{ta(lang, "stats.missingTranslations")}</option>
        </select>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="img-shimmer h-20 rounded-3xl" />
          ))}
        </div>
      ) : rows.length === 0 ? (
        <p className="rounded-3xl bg-white p-8 text-center text-ink-muted ring-1 ring-ivory-border/70">{ta(lang, "products.empty")}</p>
      ) : (
        <ul className="space-y-3">
          {rows.map(({ product: p, category: cat }) => {
            const catSorted = [...(cat.products ?? [])].sort((a, b) => a.display_order - b.display_order);
            const idx = catSorted.findIndex((x) => x.id === p.id);
            const missing = hasMissingTranslation(p);
            return (
              <li
                key={p.id}
                className={`flex flex-wrap items-center gap-3 rounded-3xl bg-white p-3 shadow-soft ring-1 ring-ivory-border/70 sm:gap-4 sm:p-4 ${p.is_available ? "" : "opacity-60"}`}
              >
                <div className="h-14 w-20 shrink-0 overflow-hidden rounded-2xl">
                  <MenuImage path={p.image} slug={p.slug} alt={localizedName(p.product_translations, lang)} className="h-full w-full" />
                </div>
                <div className="min-w-40 flex-1">
                  <p className="truncate font-semibold text-ink">
                    {localizedName(p.product_translations, lang) || p.slug}
                  </p>
                  <p className="text-sm text-ink-muted">
                    {localizedName(cat.category_translations, lang) || cat.slug}
                    {p.price !== null
                      ? ` · ${p.price} ${p.price_unit === "DH/kg" ? "DH/kg" : "DH"}`
                      : ` · ${ta(lang, "products.priceToVerify")}`}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {!p.price_verified && (
                    <span className="rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-bold text-red-700 ring-1 ring-red-100">
                      {ta(lang, "products.priceToVerify")}
                    </span>
                  )}
                  {!p.image && (
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 ring-1 ring-amber-100">
                      {ta(lang, "products.missingPhoto")}
                    </span>
                  )}
                  {missing && (
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800 ring-1 ring-amber-100">
                      {ta(lang, "products.missingTranslation")}
                    </span>
                  )}
                  {p.image_source === "ai_generated" && (
                    <span className="rounded-full bg-sage-mist px-2.5 py-1 text-[11px] font-bold text-forest">
                      IA
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx <= 0}
                    onClick={() => void move(p, -1)}
                    aria-label={ta(lang, "common.moveUp")}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory-border bg-ivory text-forest transition hover:bg-ivory-warm disabled:opacity-30"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5m-6 6 6-6 6 6" /></svg>
                  </button>
                  <button
                    type="button"
                    disabled={idx < 0 || idx >= catSorted.length - 1}
                    onClick={() => void move(p, 1)}
                    aria-label={ta(lang, "common.moveDown")}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory-border bg-ivory text-forest transition hover:bg-ivory-warm disabled:opacity-30"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14m6-6-6 6-6-6" /></svg>
                  </button>
                </div>
                <Toggle checked={p.is_available} onChange={(v) => void toggleAvailable(p, v)} label={ta(lang, "products.isAvailable")} />
                <Link
                  href={`/admin/products/${p.id}`}
                  className="min-h-11 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-ivory transition hover:bg-forest-deep"
                >
                  {ta(lang, "common.edit")}
                </Link>
                <button
                  type="button"
                  onClick={() => setConfirmDelete({ product: p, category: cat })}
                  aria-label={ta(lang, "common.delete")}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-100"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m2 0v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6" />
                  </svg>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <ConfirmDialog
        open={!!confirmDelete}
        title={ta(lang, "common.confirmDelete")}
        message={ta(lang, "common.deleteWarningProduct")}
        confirmLabel={ta(lang, "common.delete")}
        cancelLabel={ta(lang, "common.cancel")}
        busy={busy}
        onConfirm={() => void doDelete()}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}

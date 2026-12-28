"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import Toggle from "@/components/admin/Toggle";
import { useAdmin } from "@/components/admin/admin-context";
import MenuImage from "@/components/MenuImage";
import { ta } from "@/lib/i18n-admin";
import { slugify, uploadMenuImage, validateImageFile } from "@/lib/image-upload";
import { fetchAdminMenu, supabase } from "@/lib/supabase";
import { localizedName } from "@/lib/translate";
import { LANGUAGES, LANGUAGE_META, type Category, type Language } from "@/lib/types";

type TransState = Record<Language, { name: string; description: string }>;

function blankTranslations(): TransState {
  return {
    fr: { name: "", description: "" },
    es: { name: "", description: "" },
    en: { name: "", description: "" },
    ar: { name: "", description: "" },
  };
}

export default function AdminCategoriesPage() {
  const { lang } = useAdmin();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ ok: boolean; msg: string } | null>(null);
  const [editing, setEditing] = useState<Category | "new" | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Category | null>(null);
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

  const move = async (cat: Category, dir: -1 | 1) => {
    const sorted = [...categories].sort((a, b) => a.display_order - b.display_order);
    const idx = sorted.findIndex((c) => c.id === cat.id);
    const neighbour = sorted[idx + dir];
    if (!neighbour) return;
    const a = cat.display_order;
    const b = neighbour.display_order;
    setCategories((prev) => prev.map((c) => (c.id === cat.id ? { ...c, display_order: b } : c.id === neighbour.id ? { ...c, display_order: a } : c)));
    await supabase.from("categories").update({ display_order: b }).eq("id", cat.id);
    await supabase.from("categories").update({ display_order: a }).eq("id", neighbour.id);
  };

  const toggleActive = async (cat: Category, v: boolean) => {
    setCategories((prev) => prev.map((c) => (c.id === cat.id ? { ...c, is_active: v } : c)));
    const { error } = await supabase.from("categories").update({ is_active: v }).eq("id", cat.id);
    if (error) void load();
  };

  const doDelete = async () => {
    if (!confirmDelete) return;
    setBusy(true);
    const { error } = await supabase.from("categories").delete().eq("id", confirmDelete.id);
    setBusy(false);
    if (error) {
      flash(false, ta(lang, "common.error"));
    } else {
      flash(true, ta(lang, "categories.deleted"));
      setConfirmDelete(null);
      void load();
    }
  };

  const sorted = useMemo(() => [...categories].sort((a, b) => a.display_order - b.display_order), [categories]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="font-display text-3xl font-semibold text-forest sm:text-4xl">{ta(lang, "categories.title")}</h1>
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="ms-auto rounded-full bg-forest px-6 py-3 font-semibold text-ivory shadow-card transition hover:bg-forest-deep"
        >
          + {ta(lang, "categories.add")}
        </button>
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

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="img-shimmer h-20 rounded-3xl" />
          ))}
        </div>
      ) : sorted.length === 0 ? (
        <p className="rounded-3xl bg-white p-8 text-center text-ink-muted ring-1 ring-ivory-border/70">{ta(lang, "categories.empty")}</p>
      ) : (
        <ul className="space-y-3">
          {sorted.map((cat, idx) => (
            <li
              key={cat.id}
              className={`flex items-center gap-4 rounded-3xl bg-white p-4 shadow-soft ring-1 ring-ivory-border/70 ${cat.is_active ? "" : "opacity-60"}`}
            >
              <div className="h-14 w-20 shrink-0 overflow-hidden rounded-2xl">
                <MenuImage path={cat.image} alt={localizedName(cat.category_translations, lang)} className="h-full w-full" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-lg font-semibold text-ink">
                  {localizedName(cat.category_translations, lang) || cat.slug}
                </p>
                <p className="text-sm text-ink-muted">
                  <span dir="ltr">{cat.slug}</span> · {cat.products?.length ?? 0} {ta(lang, "categories.productsCount")}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => void move(cat, -1)}
                  aria-label={ta(lang, "common.moveUp")}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory-border bg-ivory text-forest transition hover:bg-ivory-warm disabled:opacity-30"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5m-6 6 6-6 6 6" /></svg>
                </button>
                <button
                  type="button"
                  disabled={idx === sorted.length - 1}
                  onClick={() => void move(cat, 1)}
                  aria-label={ta(lang, "common.moveDown")}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory-border bg-ivory text-forest transition hover:bg-ivory-warm disabled:opacity-30"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14m6-6-6 6-6-6" /></svg>
                </button>
              </div>
              <Toggle checked={cat.is_active} onChange={(v) => void toggleActive(cat, v)} label={ta(lang, "categories.isActive")} />
              <button
                type="button"
                onClick={() => setEditing(cat)}
                className="min-h-11 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-ivory transition hover:bg-forest-deep"
              >
                {ta(lang, "common.edit")}
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(cat)}
                aria-label={ta(lang, "common.delete")}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-100"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m2 0v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <CategoryForm
          key={editing === "new" ? "new" : editing.id}
          category={editing === "new" ? null : editing}
          lang={lang}
          nextOrder={(Math.max(0, ...categories.map((c) => c.display_order)) + 1) * 10}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            flash(true, ta(lang, "categories.saved"));
            void load();
          }}
          onError={(msg) => flash(false, msg)}
        />
      )}

      <ConfirmDialog
        open={!!confirmDelete}
        title={ta(lang, "common.confirmDelete")}
        message={`${ta(lang, "categories.deleteWarning")} ${ta(lang, "common.deleteWarningCategory")}`}
        confirmLabel={ta(lang, "common.delete")}
        cancelLabel={ta(lang, "common.cancel")}
        busy={busy}
        onConfirm={() => void doDelete()}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}

function CategoryForm({
  category,
  lang,
  nextOrder,
  onClose,
  onSaved,
  onError,
}: {
  category: Category | null;
  lang: Language;
  nextOrder: number;
  onClose: () => void;
  onSaved: () => void;
  onError: (msg: string) => void;
}) {
  const [slug, setSlug] = useState(category?.slug ?? "");
  const [isActive, setIsActive] = useState(category?.is_active ?? true);
  const [order, setOrder] = useState(String(category?.display_order ?? nextOrder));
  const [imagePath, setImagePath] = useState<string | null>(category?.image ?? null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [trans, setTrans] = useState<TransState>(() => {
    const t = blankTranslations();
    for (const r of category?.category_translations ?? []) {
      t[r.language_code as Language] = { name: r.name, description: r.description ?? "" };
    }
    return t;
  });

  const pickFile = (f: File | null) => {
    if (!f) return;
    const err = validateImageFile(f);
    if (err) {
      onError(ta(lang, err));
      return;
    }
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const save = async () => {
    const finalSlug = slug.trim() || slugify(trans.fr.name || trans.es.name || trans.en.name);
    if (!finalSlug) {
      onError(ta(lang, "common.error"));
      return;
    }
    setBusy(true);
    try {
      let path = imagePath;
      if (file) path = await uploadMenuImage(file, "categories");
      else if (imagePath === null && category?.image) path = null;

      const payload = {
        slug: finalSlug,
        is_active: isActive,
        display_order: Number(order) || 0,
        image: path,
      };

      let catId = category?.id;
      if (category) {
        const { error } = await supabase.from("categories").update(payload).eq("id", category.id);
        if (error) throw error;
      } else {
        const { data, error } = await supabase.from("categories").insert(payload).select("id").single();
        if (error) throw error;
        catId = data.id;
      }

      for (const l of LANGUAGES) {
        const row = trans[l];
        if (row.name.trim()) {
          const { error } = await supabase
            .from("category_translations")
            .upsert({ category_id: catId, language_code: l, name: row.name.trim(), description: row.description.trim() || null }, { onConflict: "category_id,language_code" });
          if (error) throw error;
        } else {
          await supabase.from("category_translations").delete().eq("category_id", catId).eq("language_code", l);
        }
      }
      onSaved();
    } catch (e) {
      console.error(e);
      onError(ta(lang, "common.error"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <motion.div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 280, damping: 28 }}
        className="relative z-10 flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-luxury sm:rounded-3xl"
      >
        <div className="flex items-center justify-between border-b border-ivory-border px-6 py-4">
          <h2 className="font-display text-2xl font-semibold text-forest">
            {category ? ta(lang, "categories.edit") : ta(lang, "categories.new")}
          </h2>
          <button type="button" onClick={onClose} aria-label={ta(lang, "common.cancel")} className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory text-forest transition hover:bg-ivory-warm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <div className="space-y-6 overflow-y-auto px-6 py-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-forest">{ta(lang, "common.slug")}</span>
              <input value={slug} onChange={(e) => setSlug(e.target.value)} dir="ltr" placeholder={slugify(trans.fr.name) || "ma-categorie"} className="w-full min-h-[52px] rounded-2xl border border-ivory-border bg-ivory px-4 py-3 text-base outline-none focus:border-sage focus:ring-2 focus:ring-sage/30" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-forest">{ta(lang, "common.order")}</span>
              <input type="number" value={order} onChange={(e) => setOrder(e.target.value)} className="w-full min-h-[52px] rounded-2xl border border-ivory-border bg-ivory px-4 py-3 text-base outline-none focus:border-sage focus:ring-2 focus:ring-sage/30" />
            </label>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-ivory px-4 py-3">
            <span className="text-sm font-semibold text-forest">{ta(lang, "categories.isActive")}</span>
            <Toggle checked={isActive} onChange={setIsActive} label={ta(lang, "categories.isActive")} />
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold text-forest">{ta(lang, "categories.image")}</p>
            <div className="flex items-center gap-4">
              <div className="h-20 w-28 shrink-0 overflow-hidden rounded-2xl">
                {preview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={preview} alt="" className="h-full w-full object-cover" />
                ) : (
                  <MenuImage path={imagePath} alt="" className="h-full w-full" />
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <label className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-forest px-5 py-3 text-sm font-semibold text-ivory transition hover:bg-forest-deep">
                  {imagePath || file ? ta(lang, "products.replaceImage") : ta(lang, "products.uploadImage")}
                  <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => pickFile(e.target.files?.[0] ?? null)} />
                </label>
                {(imagePath || file) && (
                  <button
                    type="button"
                    onClick={() => {
                      setFile(null);
                      setPreview(null);
                      setImagePath(null);
                    }}
                    className="rounded-full border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                  >
                    {ta(lang, "products.removeImage")}
                  </button>
                )}
              </div>
            </div>
            <p className="mt-2 text-xs text-ink-muted">{ta(lang, "products.imageHelp")}</p>
          </div>

          <div className="space-y-5">
            {LANGUAGES.map((l) => (
              <fieldset key={l} className="rounded-3xl border border-ivory-border bg-ivory/60 p-4">
                <legend className="px-2 text-sm font-bold text-forest">{LANGUAGE_META[l].label}</legend>
                <div className="space-y-3">
                  <input
                    value={trans[l].name}
                    dir={l === "ar" ? "rtl" : "ltr"}
                    onChange={(e) => setTrans((t) => ({ ...t, [l]: { ...t[l], name: e.target.value } }))}
                    placeholder={ta(lang, "common.name")}
                    className="w-full min-h-[52px] rounded-2xl border border-ivory-border bg-white px-4 py-3 text-base outline-none focus:border-sage focus:ring-2 focus:ring-sage/30"
                  />
                  <textarea
                    value={trans[l].description}
                    dir={l === "ar" ? "rtl" : "ltr"}
                    rows={2}
                    onChange={(e) => setTrans((t) => ({ ...t, [l]: { ...t[l], description: e.target.value } }))}
                    placeholder={ta(lang, "products.descriptionPlaceholder")}
                    className="w-full min-h-[52px] rounded-2xl border border-ivory-border bg-white px-4 py-3 text-base outline-none focus:border-sage focus:ring-2 focus:ring-sage/30"
                  />
                </div>
              </fieldset>
            ))}
          </div>
        </div>

        <div className="flex gap-3 border-t border-ivory-border px-6 py-4">
          <button type="button" onClick={onClose} className="flex-1 rounded-full border border-ivory-border bg-ivory py-3 font-semibold text-forest transition hover:bg-ivory-warm">
            {ta(lang, "common.cancel")}
          </button>
          <button type="button" disabled={busy} onClick={() => void save()} className="flex-1 rounded-full bg-forest py-3 font-semibold text-ivory shadow-card transition hover:bg-forest-deep disabled:opacity-60">
            {busy ? ta(lang, "common.saving") : ta(lang, "common.save")}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

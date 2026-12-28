"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import Toggle from "@/components/admin/Toggle";
import { useAdmin } from "@/components/admin/admin-context";
import MenuImage from "@/components/MenuImage";
import { ta } from "@/lib/i18n-admin";
import { slugify, uploadMenuImage, validateImageFile } from "@/lib/image-upload";
import { fetchAdminMenu, supabase } from "@/lib/supabase";
import { localizedName } from "@/lib/translate";
import { LANGUAGES, LANGUAGE_META, type Category, type Language, type Product } from "@/lib/types";

type TransState = Record<Language, { name: string; ingredients: string; description: string }>;

function blankTranslations(): TransState {
  return {
    fr: { name: "", ingredients: "", description: "" },
    es: { name: "", ingredients: "", description: "" },
    en: { name: "", ingredients: "", description: "" },
    ar: { name: "", ingredients: "", description: "" },
  };
}

const inputCls =
  "w-full min-h-[52px] rounded-2xl border border-ivory-border bg-white px-4 py-3 text-base outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/30";

export default function ProductEditPage({ params }: { params: { id: string } }) {
  const { lang } = useAdmin();
  const router = useRouter();
  const isNew = params.id === "new";

  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<Category[]>([]);
  const [product, setProduct] = useState<Product | null>(null);

  const [slug, setSlug] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [price, setPrice] = useState("");
  const [priceUnit, setPriceUnit] = useState("DH");
  const [priceVerified, setPriceVerified] = useState(true);
  const [isAvailable, setIsAvailable] = useState(true);
  const [displayOrder, setDisplayOrder] = useState("0");
  const [imagePath, setImagePath] = useState<string | null>(null);
  const [imageSource, setImageSource] = useState<"ai_generated" | "restaurant" | "none">("none");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const [trans, setTrans] = useState<TransState>(blankTranslations());
  const [tab, setTab] = useState<Language>("fr");

  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<{ ok: boolean; msg: string } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const flash = (ok: boolean, msg: string) => {
    setToast({ ok, msg });
    window.setTimeout(() => setToast(null), 4500);
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const cats = await fetchAdminMenu();
        if (cancelled) return;
        setCategories(cats);
        if (isNew) {
          setCategoryId(cats[0]?.id ?? "");
          const maxOrder = Math.max(0, ...(cats[0]?.products ?? []).map((p) => p.display_order));
          setDisplayOrder(String(maxOrder + 10));
        } else {
          const { data: prod, error } = await supabase.from("products").select("*").eq("id", params.id).single();
          if (error || !prod) throw error ?? new Error("not found");
          const { data: trs } = await supabase
            .from("product_translations")
            .select("*")
            .eq("product_id", params.id);
          if (cancelled) return;
          setProduct(prod as Product);
          setSlug((prod as Product).slug ?? "");
          setCategoryId((prod as Product).category_id);
          setPrice((prod as Product).price != null ? String((prod as Product).price) : "");
          setPriceUnit((prod as Product).price_unit);
          setPriceVerified((prod as Product).price_verified);
          setIsAvailable((prod as Product).is_available);
          setDisplayOrder(String((prod as Product).display_order));
          setImagePath((prod as Product).image);
          setImageSource(((prod as Product).image_source as Product["image_source"]) ?? "none");
          const t = blankTranslations();
          for (const r of trs ?? []) {
            t[r.language_code as Language] = {
              name: r.name,
              ingredients: r.ingredients ?? "",
              description: r.description ?? "",
            };
          }
          setTrans(t);
        }
      } catch (e) {
        console.error(e);
        if (!cancelled) flash(false, ta(lang, "common.error"));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id, isNew]);

  const pickFile = (f: File | null) => {
    if (!f) return;
    const err = validateImageFile(f);
    if (err) {
      flash(false, ta(lang, err));
      return;
    }
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const save = async () => {
    const hasName = LANGUAGES.some((l) => trans[l].name.trim());
    if (!hasName || !categoryId) {
      flash(false, ta(lang, "common.error"));
      return;
    }
    setBusy(true);
    try {
      let path = imagePath;
      let source = imageSource;
      if (file) {
        path = await uploadMenuImage(file, "products");
        source = "restaurant";
      } else if (!imagePath) {
        source = "none";
      }

      let finalSlug = slug.trim() || slugify(trans.fr.name || trans.es.name || trans.en.name || trans.ar.name);
      const payload = {
        category_id: categoryId,
        slug: finalSlug,
        price: price.trim() === "" ? null : Number(price),
        price_unit: priceUnit,
        price_verified: priceVerified,
        image: path,
        image_source: source,
        display_order: Number(displayOrder) || 0,
        is_available: isAvailable,
      };

      let productId = product?.id;
      if (product) {
        const { error } = await supabase.from("products").update(payload).eq("id", product.id);
        if (error) throw error;
      } else {
        let created: { id: string } | null = null;
        let lastError: unknown = null;
        for (let attempt = 0; attempt < 3 && !created; attempt++) {
          const { data, error } = await supabase.from("products").insert(payload).select("id").single();
          if (!error) created = data;
          else {
            lastError = error;
            if ((error as { code?: string }).code === "23505") {
              finalSlug = `${finalSlug}-${Math.floor(Math.random() * 9000 + 1000)}`;
              payload.slug = finalSlug;
              setSlug(finalSlug);
            } else break;
          }
        }
        if (!created) throw lastError;
        productId = created.id;
      }

      for (const l of LANGUAGES) {
        const row = trans[l];
        if (row.name.trim()) {
          const { error } = await supabase.from("product_translations").upsert(
            {
              product_id: productId,
              language_code: l,
              name: row.name.trim(),
              ingredients: row.ingredients.trim() || null,
              description: row.description.trim() || null,
            },
            { onConflict: "product_id,language_code" },
          );
          if (error) throw error;
        } else {
          await supabase.from("product_translations").delete().eq("product_id", productId).eq("language_code", l);
        }
      }

      setImagePath(path);
      setImageSource(source);
      setFile(null);
      setPreview(null);

      if (isNew && productId) {
        flash(true, ta(lang, "products.created"));
        window.setTimeout(() => router.push("/admin/products"), 900);
      } else {
        flash(true, ta(lang, "products.saved"));
      }
    } catch (e) {
      console.error(e);
      flash(false, ta(lang, "common.error"));
    } finally {
      setBusy(false);
    }
  };

  const doDelete = async () => {
    if (!product) return;
    setBusy(true);
    const { error } = await supabase.from("products").delete().eq("id", product.id);
    setBusy(false);
    if (error) {
      flash(false, ta(lang, "common.error"));
      setConfirmDelete(false);
    } else {
      router.push("/admin/products");
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="img-shimmer h-10 w-64 rounded-full" />
        <div className="img-shimmer h-64 rounded-3xl" />
        <div className="img-shimmer h-64 rounded-3xl" />
      </div>
    );
  }

  const sourceLabel =
    imageSource === "ai_generated"
      ? ta(lang, "products.imageAi")
      : imageSource === "restaurant"
        ? ta(lang, "products.imageRestaurant")
        : ta(lang, "products.imageNone");

  return (
    <div className="pb-10">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Link href="/admin/products" className="inline-flex items-center gap-2 text-sm font-semibold text-sage transition hover:text-forest">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="rtl:-scale-x-100">
            <path d="M19 12H5m6-6-6 6 6 6" />
          </svg>
          {ta(lang, "common.back")}
        </Link>
        <h1 className="font-display text-3xl font-semibold text-forest">
          {isNew ? ta(lang, "products.new") : localizedName(product?.product_translations, lang) || ta(lang, "products.edit")}
        </h1>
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

      <div className="space-y-6">
        {/* ── Basics ─────────────────────────────────────────────────────── */}
        <section className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-ivory-border/70 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-forest">{ta(lang, "products.category")}</span>
              <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className={inputCls}>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {localizedName(c.category_translations, lang) || c.slug}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-forest">{ta(lang, "common.slug")}</span>
              <input value={slug} onChange={(e) => setSlug(e.target.value)} dir="ltr" placeholder="auto" className={inputCls} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-forest">{ta(lang, "products.price")}</span>
              <input type="number" inputMode="decimal" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} dir="ltr" className={inputCls} placeholder="—" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-forest">{ta(lang, "products.priceUnit")}</span>
              <select value={priceUnit} onChange={(e) => setPriceUnit(e.target.value)} className={inputCls}>
                <option value="DH">{ta(lang, "products.unitDh")}</option>
                <option value="DH/kg">{ta(lang, "products.unitKg")}</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-forest">{ta(lang, "common.order")}</span>
              <input type="number" value={displayOrder} onChange={(e) => setDisplayOrder(e.target.value)} dir="ltr" className={inputCls} />
            </label>
            <div className="flex items-end gap-6 pb-1">
              <label className="flex items-center gap-3">
                <Toggle checked={priceVerified} onChange={setPriceVerified} label={ta(lang, "products.priceVerified")} />
                <span className="text-sm font-medium text-ink-soft">
                  {priceVerified ? ta(lang, "products.priceVerified") : ta(lang, "products.priceToVerify")}
                </span>
              </label>
              <label className="flex items-center gap-3">
                <Toggle checked={isAvailable} onChange={setIsAvailable} label={ta(lang, "products.isAvailable")} />
                <span className="text-sm font-medium text-ink-soft">{ta(lang, "products.isAvailable")}</span>
              </label>
            </div>
          </div>
        </section>

        {/* ── Image ──────────────────────────────────────────────────────── */}
        <section className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-ivory-border/70 sm:p-8">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <h2 className="font-display text-xl font-semibold text-forest">{ta(lang, "products.image")}</h2>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${imageSource === "restaurant" ? "bg-emerald-50 text-emerald-800 ring-emerald-100" : imageSource === "ai_generated" ? "bg-sage-mist text-forest ring-sage-light" : "bg-amber-50 text-amber-800 ring-amber-100"}`}>
              {sourceLabel}
            </span>
          </div>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="w-full max-w-sm shrink-0 overflow-hidden rounded-3xl">
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={preview} alt="" className="aspect-[4/3] w-full object-cover" />
              ) : (
                <MenuImage path={imagePath} slug={product?.slug ?? slug} alt="" className="aspect-[4/3] w-full" />
              )}
            </div>
            <div>
              <div className="flex flex-wrap gap-2">
                <label className="cursor-pointer rounded-full bg-forest px-6 py-3 font-semibold text-ivory shadow-card transition hover:bg-forest-deep">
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
                      setImageSource("none");
                    }}
                    className="rounded-full border border-red-200 bg-red-50 px-6 py-3 font-semibold text-red-700 transition hover:bg-red-100"
                  >
                    {ta(lang, "products.removeImage")}
                  </button>
                )}
              </div>
              <p className="mt-3 max-w-md text-sm text-ink-muted">{ta(lang, "products.imageHelp")}</p>
            </div>
          </div>
        </section>

        {/* ── Translations ───────────────────────────────────────────────── */}
        <section className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-ivory-border/70 sm:p-8">
          <h2 className="mb-4 font-display text-xl font-semibold text-forest">{ta(lang, "products.translations")}</h2>
          <div className="mb-5 flex flex-wrap gap-2" role="tablist">
            {LANGUAGES.map((l) => (
              <button
                key={l}
                type="button"
                role="tab"
                aria-selected={tab === l}
                onClick={() => setTab(l)}
                className={
                  tab === l
                    ? "inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-ivory"
                    : "inline-flex min-h-12 items-center gap-2 rounded-full border border-ivory-border bg-ivory px-5 py-3 text-sm font-medium text-forest transition hover:bg-ivory-warm"
                }
              >
                {LANGUAGE_META[l].label}
                <span className={`h-2 w-2 rounded-full ${trans[l].name.trim() ? "bg-emerald-400" : "bg-amber-400"}`} />
              </button>
            ))}
          </div>

          <div className="space-y-4" dir={tab === "ar" ? "rtl" : "ltr"}>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-forest">{ta(lang, "products.tabName")}</span>
              <input
                value={trans[tab].name}
                onChange={(e) => setTrans((t) => ({ ...t, [tab]: { ...t[tab], name: e.target.value } }))}
                placeholder={ta(lang, "products.namePlaceholder")}
                className={inputCls}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-forest">{ta(lang, "products.tabIngredients")}</span>
              <textarea
                value={trans[tab].ingredients}
                rows={3}
                onChange={(e) => setTrans((t) => ({ ...t, [tab]: { ...t[tab], ingredients: e.target.value } }))}
                placeholder={ta(lang, "products.ingredientsPlaceholder")}
                className={inputCls}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-forest">{ta(lang, "products.tabDescription")}</span>
              <textarea
                value={trans[tab].description}
                rows={3}
                onChange={(e) => setTrans((t) => ({ ...t, [tab]: { ...t[tab], description: e.target.value } }))}
                placeholder={ta(lang, "products.descriptionPlaceholder")}
                className={inputCls}
              />
            </label>
          </div>
        </section>

        {/* ── Actions ────────────────────────────────────────────────────── */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={busy}
            onClick={() => void save()}
            className="flex-1 rounded-full bg-forest px-8 py-4 font-display text-lg font-semibold text-ivory shadow-card transition hover:bg-forest-deep disabled:opacity-60 sm:flex-none sm:px-12"
          >
            {busy ? ta(lang, "common.saving") : ta(lang, "common.save")}
          </button>
          {!isNew && (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="rounded-full border border-red-200 bg-red-50 px-8 py-4 font-semibold text-red-700 transition hover:bg-red-100"
            >
              {ta(lang, "common.delete")}
            </button>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title={ta(lang, "common.confirmDelete")}
        message={ta(lang, "common.deleteWarningProduct")}
        confirmLabel={ta(lang, "common.delete")}
        cancelLabel={ta(lang, "common.cancel")}
        busy={busy}
        onConfirm={() => void doDelete()}
        onCancel={() => setConfirmDelete(false)}
      />
    </div>
  );
}

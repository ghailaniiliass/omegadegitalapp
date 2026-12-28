"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "@/components/Logo";
import { useAdmin } from "@/components/admin/admin-context";
import { ta } from "@/lib/i18n-admin";
import { uploadMenuImageAtPath, validateImageFile } from "@/lib/image-upload";
import { fetchSettings, supabase } from "@/lib/supabase";
import { LANGUAGES, LANGUAGE_META, type Language } from "@/lib/types";

const inputCls =
  "w-full min-h-[52px] rounded-2xl border border-ivory-border bg-white px-4 py-3 text-base outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/30";

export default function AdminSettingsPage() {
  const { lang } = useAdmin();
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<{ ok: boolean; msg: string } | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const flash = (ok: boolean, msg: string) => {
    setToast({ ok, msg });
    window.setTimeout(() => setToast(null), 4500);
  };

  useEffect(() => {
    fetchSettings()
      .then((map) => {
        const v: Record<string, string> = {};
        for (const [k, val] of Object.entries(map)) v[k] = val ?? "";
        setValues(v);
      })
      .catch((e) => {
        console.error(e);
        flash(false, ta(lang, "common.error"));
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (key: string, val: string) => setValues((v) => ({ ...v, [key]: val }));

  const save = async () => {
    setBusy(true);
    try {
      const rows = Object.entries(values).map(([setting_key, setting_value]) => ({
        setting_key,
        setting_value: setting_value === "" ? null : setting_value,
      }));
      const { error } = await supabase.from("restaurant_settings").upsert(rows, { onConflict: "setting_key" });
      if (error) throw error;
      flash(true, ta(lang, "settings.saved"));
    } catch (e) {
      console.error(e);
      flash(false, ta(lang, "common.error"));
    } finally {
      setBusy(false);
    }
  };

  const pickLogo = async (f: File | null) => {
    if (!f) return;
    const err = validateImageFile(f);
    if (err) {
      flash(false, ta(lang, err));
      return;
    }
    setBusy(true);
    try {
      const path = await uploadMenuImageAtPath(f, "brand/logo-ivory.png");
      set("logo_storage_path", path);
      setLogoPreview(URL.createObjectURL(f));
      flash(true, ta(lang, "image.uploaded"));
    } catch (e) {
      console.error(e);
      flash(false, ta(lang, "image.uploadError"));
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="img-shimmer h-10 w-64 rounded-full" />
        <div className="img-shimmer h-72 rounded-3xl" />
        <div className="img-shimmer h-72 rounded-3xl" />
      </div>
    );
  }

  return (
    <div className="pb-10">
      <h1 className="font-display text-3xl font-semibold text-forest sm:text-4xl">{ta(lang, "settings.title")}</h1>
      <p className="mt-2 text-ink-muted">{ta(lang, "settings.subtitle")}</p>

      <AnimatePresence>
        {toast && (
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mt-5 rounded-2xl px-4 py-3 text-sm font-medium ring-1 ${
              toast.ok ? "bg-emerald-50 text-emerald-800 ring-emerald-100" : "bg-red-50 text-red-700 ring-red-100"
            }`}
          >
            {toast.msg}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="mt-8 space-y-6">
        <section className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-ivory-border/70 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-forest">{ta(lang, "settings.restaurantName")}</span>
              <input value={values.restaurant_name ?? ""} onChange={(e) => set("restaurant_name", e.target.value)} className={inputCls} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-forest">{ta(lang, "settings.tagline")}</span>
              <input value={values.restaurant_tagline ?? ""} onChange={(e) => set("restaurant_tagline", e.target.value)} className={inputCls} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-forest">{ta(lang, "settings.contactPhone")}</span>
              <input value={values.contact_phone ?? ""} onChange={(e) => set("contact_phone", e.target.value)} dir="ltr" className={inputCls} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-forest">{ta(lang, "settings.defaultLanguage")}</span>
              <select value={values.default_language || "fr"} onChange={(e) => set("default_language", e.target.value)} className={inputCls}>
                {LANGUAGES.map((l: Language) => (
                  <option key={l} value={l}>
                    {LANGUAGE_META[l].label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-semibold text-forest">{ta(lang, "settings.contactAddress")}</span>
              <input value={values.contact_address ?? ""} onChange={(e) => set("contact_address", e.target.value)} className={inputCls} />
            </label>
          </div>

          <div className="mt-8">
            <p className="mb-3 text-sm font-semibold text-forest">{ta(lang, "settings.logo")}</p>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <div className="flex h-28 w-44 items-center justify-center overflow-hidden rounded-3xl bg-forest-darker p-3">
                {logoPreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={logoPreview} alt="Omega 3 Cabo" className="max-h-full object-contain" />
                ) : (
                  <Logo variant="ivory" storagePath={values.logo_storage_path} className="max-h-full object-contain" />
                )}
              </div>
              <div>
                <label className="cursor-pointer rounded-full bg-forest px-6 py-3 font-semibold text-ivory shadow-card transition hover:bg-forest-deep">
                  {ta(lang, "settings.uploadLogo")}
                  <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => void pickLogo(e.target.files?.[0] ?? null)} />
                </label>
                <p className="mt-3 max-w-md text-sm text-ink-muted">{ta(lang, "settings.logoHelp")}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-ivory-border/70 sm:p-8">
          <h2 className="mb-4 font-display text-xl font-semibold text-forest">{ta(lang, "settings.welcomeMessages")}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {LANGUAGES.map((l) => (
              <label key={l} className="block">
                <span className="mb-1.5 block text-sm font-semibold text-forest">{LANGUAGE_META[l].label}</span>
                <input
                  value={values[`welcome_message_${l}`] ?? ""}
                  dir={l === "ar" ? "rtl" : "ltr"}
                  onChange={(e) => set(`welcome_message_${l}`, e.target.value)}
                  className={inputCls}
                />
              </label>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-ivory-border/70 sm:p-8">
          <h2 className="mb-4 font-display text-xl font-semibold text-forest">{ta(lang, "settings.descriptions")}</h2>
          <div className="space-y-4">
            {LANGUAGES.map((l) => (
              <label key={l} className="block">
                <span className="mb-1.5 block text-sm font-semibold text-forest">{LANGUAGE_META[l].label}</span>
                <textarea
                  value={values[`description_${l}`] ?? ""}
                  dir={l === "ar" ? "rtl" : "ltr"}
                  rows={3}
                  onChange={(e) => set(`description_${l}`, e.target.value)}
                  className={inputCls}
                />
              </label>
            ))}
          </div>
        </section>

        <button
          type="button"
          disabled={busy}
          onClick={() => void save()}
          className="rounded-full bg-forest px-12 py-4 font-display text-lg font-semibold text-ivory shadow-card transition hover:bg-forest-deep disabled:opacity-60"
        >
          {busy ? ta(lang, "common.saving") : ta(lang, "common.save")}
        </button>
      </div>
    </div>
  );
}

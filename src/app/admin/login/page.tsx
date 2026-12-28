"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import LanguageSelector from "@/components/LanguageSelector";
import Logo from "@/components/Logo";
import { ta } from "@/lib/i18n-admin";
import { ADMIN_LANG_KEY, getAdminLanguage, setStoredLanguage } from "@/lib/preferences";
import { supabase } from "@/lib/supabase";
import { isLanguage, type Language } from "@/lib/types";

export default function AdminLoginPage() {
  const router = useRouter();
  const [lang, setLang] = useState<Language>("fr");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLang(getAdminLanguage());
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang === "ar" ? "ar" : lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const changeLang = (l: Language) => {
    setLang(l);
    setStoredLanguage(ADMIN_LANG_KEY, l);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError || !data.user) {
      setError(ta(lang, "login.error"));
      setBusy(false);
      return;
    }
    const { data: profile } = await supabase
      .from("admin_profiles")
      .select("preferred_language")
      .eq("id", data.user.id)
      .maybeSingle();
    if (!profile) {
      await supabase.auth.signOut();
      setError(ta(lang, "login.error"));
      setBusy(false);
      return;
    }
    if (isLanguage(profile.preferred_language as string)) {
      setStoredLanguage(ADMIN_LANG_KEY, profile.preferred_language as Language);
    }
    router.replace("/admin");
    router.refresh();
  };

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-forest-darker px-4 py-10">
      <div className="pointer-events-none absolute -top-24 start-1/4 h-80 w-80 rounded-full bg-sage/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 end-1/4 h-96 w-96 rounded-full bg-forest-mist/25 blur-3xl" />

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-4 flex justify-end">
          <LanguageSelector value={lang} onChange={changeLang} variant="bar" />
        </div>

        <div className="rounded-[2rem] bg-ivory p-8 shadow-luxury sm:p-10">
          <div className="flex flex-col items-center text-center">
            <Logo variant="black" className="w-44 lg:w-52" />
            <h1 className="mt-6 font-display text-3xl font-semibold text-forest lg:text-4xl">{ta(lang, "login.title")}</h1>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.3em] text-sage">{ta(lang, "login.subtitle")}</p>
          </div>

          <form onSubmit={submit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-forest">
                {ta(lang, "login.email")}
              </label>
              <input
                id="email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={ta(lang, "login.placeholderEmail")}
                dir="ltr"
                className="min-h-[52px] w-full rounded-2xl border border-ivory-border bg-white px-4 py-3 text-base text-ink outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/30"
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-forest">
                {ta(lang, "login.password")}
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="min-h-[52px] w-full rounded-2xl border border-ivory-border bg-white px-4 py-3 text-base text-ink outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/30"
              />
            </div>

            {error && (
              <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-100">{error}</p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="min-h-[56px] w-full rounded-full bg-forest py-3.5 font-display text-lg font-semibold text-ivory shadow-card transition hover:bg-forest-deep disabled:opacity-60"
            >
              {busy ? ta(lang, "login.signingIn") : ta(lang, "login.submit")}
            </button>
          </form>

          <Link href="/menu" className="mt-4 block py-3 text-center text-sm font-medium text-sage underline-offset-4 transition hover:text-forest hover:underline">
            {ta(lang, "login.backToMenu")}
          </Link>
        </div>
      </div>
    </main>
  );
}

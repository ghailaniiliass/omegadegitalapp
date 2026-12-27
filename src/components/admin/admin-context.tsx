"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ADMIN_LANG_KEY, getAdminLanguage, setStoredLanguage } from "@/lib/preferences";
import { supabase } from "@/lib/supabase";
import { isLanguage, type Language } from "@/lib/types";
import Logo from "../Logo";

interface AdminProfile {
  id: string;
  name: string;
  preferred_language: string;
}

interface AdminContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  profile: AdminProfile;
  email: string;
  signOut: () => Promise<void>;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function useAdmin(): AdminContextValue {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [email, setEmail] = useState("");
  const [ready, setReady] = useState(false);
  const [lang, setLangState] = useState<Language>("fr");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session?.user) {
        router.replace("/admin/login");
        return;
      }
      const { data } = await supabase.from("admin_profiles").select("*").eq("id", session.user.id).maybeSingle();
      if (cancelled) return;
      if (!data) {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }
      setProfile(data as AdminProfile);
      setEmail(session.user.email ?? "");
      const preferred = isLanguage(data.preferred_language) ? data.preferred_language : getAdminLanguage();
      setLangState(preferred);
      setStoredLanguage(ADMIN_LANG_KEY, preferred);
      setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [router, pathname]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang === "ar" ? "ar" : lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback(
    (l: Language) => {
      setLangState(l);
      setStoredLanguage(ADMIN_LANG_KEY, l);
      if (profile) {
        void supabase.from("admin_profiles").update({ preferred_language: l }).eq("id", profile.id);
      }
    },
    [profile],
  );

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }, [router]);

  const value = useMemo<AdminContextValue | null>(() => {
    if (!profile) return null;
    return { lang, setLang, profile, email, signOut };
  }, [profile, lang, setLang, email, signOut]);

  if (!ready || !value) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-forest-darker">
        <Logo variant="fishbone-white" className="h-20 w-32 animate-pulse object-contain" />
        <div className="h-1.5 w-40 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-sage" />
        </div>
      </div>
    );
  }

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

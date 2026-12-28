"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { dirFor, t } from "@/lib/i18n";
import { getCustomerLanguage, setStoredLanguage } from "@/lib/preferences";
import { fetchSettings } from "@/lib/supabase";
import type { Language } from "@/lib/types";
import LanguageSelector from "../LanguageSelector";
import Logo from "../Logo";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function WelcomeScreen() {
  const router = useRouter();
  const [lang, setLang] = useState<Language>("fr");
  const [settings, setSettings] = useState<Record<string, string | null>>({});

  useEffect(() => {
    setLang(getCustomerLanguage());
    fetchSettings().then(setSettings).catch(() => undefined);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang === "ar" ? "ar" : lang;
    root.dir = dirFor(lang);
  }, [lang]);

  const changeLang = (l: Language) => {
    setLang(l);
    setStoredLanguage("omega3_customer_lang", l);
  };

  const welcome = settings[`welcome_message_${lang}`] || t(lang, "welcome.title");
  const tagline = settings.restaurant_tagline || t(lang, "welcome.tagline");
  const description = settings[`description_${lang}`] || t(lang, "welcome.subtitle");

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-forest-darker via-forest-dark to-forest px-6 py-10 sm:py-12 lg:py-14 short-land:py-6">
      {/* ambient decoration */}
      <div className="pointer-events-none absolute -top-32 start-1/4 h-96 w-96 rounded-full bg-sage/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 end-1/5 h-[28rem] w-[28rem] rounded-full bg-forest-mist/25 blur-3xl" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/brand/fishbone-white.png"
        alt=""
        aria-hidden
        draggable={false}
        className="pointer-events-none absolute -end-24 top-1/2 w-[520px] max-w-none -translate-y-1/2 opacity-[0.07] rtl:-scale-x-100"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/brand/fishbone-white.png"
        alt=""
        aria-hidden
        draggable={false}
        className="pointer-events-none absolute -start-32 bottom-8 w-[420px] max-w-none opacity-[0.05] rtl:-scale-x-100"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center"
      >
        <motion.div variants={item} className="animate-float-slow">
          <Logo
            variant="ivory"
            storagePath={settings.logo_storage_path}
            className="w-60 drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:w-72 lg:w-80 short-land:w-56"
          />
        </motion.div>

        <motion.h1 variants={item} className="mt-10 font-display text-4xl font-medium leading-tight text-ivory sm:text-5xl short-land:mt-5 short-land:text-4xl">
          {welcome}
        </motion.h1>

        <motion.p variants={item} className="mt-4 text-xs font-semibold uppercase tracking-[0.35em] text-sage-light sm:text-sm short-land:mt-2">
          {tagline}
        </motion.p>

        <motion.div variants={item} className="mt-6 h-px w-24 bg-gradient-to-r from-transparent via-sage to-transparent short-land:mt-3" />

        <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg lg:max-w-2xl short-land:mt-3">
          {description}
        </motion.p>

        <motion.div variants={item} className="mt-12 flex flex-col items-center gap-5 short-land:mt-6">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-sage-light lg:text-sm">{t(lang, "welcome.languages")}</p>
          <LanguageSelector value={lang} onChange={changeLang} variant="welcome" />
        </motion.div>

        <motion.button
          variants={item}
          type="button"
          onClick={() => router.push("/menu")}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="group mt-14 inline-flex min-h-[56px] items-center gap-3 rounded-full bg-ivory px-10 py-4 font-display text-lg font-semibold text-forest shadow-luxury transition-colors hover:bg-white short-land:mt-7 lg:text-xl"
        >
          {t(lang, "welcome.cta")}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </motion.button>
      </motion.div>
    </main>
  );
}

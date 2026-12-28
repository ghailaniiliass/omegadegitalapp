"use client";

import { LANGUAGE_META, LANGUAGES, type Language } from "@/lib/types";

interface Props {
  value: Language;
  onChange: (lang: Language) => void;
  variant?: "welcome" | "bar" | "admin";
}

export default function LanguageSelector({ value, onChange, variant = "bar" }: Props) {
  if (variant === "welcome") {
    return (
      <div className="flex flex-wrap items-center justify-center gap-3" role="tablist" aria-label="Language">
        {LANGUAGES.map((lang) => {
          const active = lang === value;
          return (
            <button
              key={lang}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(lang)}
              className={
                active
                  ? "flex min-h-[52px] min-w-[112px] items-center justify-center rounded-full bg-ivory px-6 py-3 text-sm font-semibold tracking-wide text-forest shadow-luxury transition-all lg:min-h-14 lg:text-base"
                  : "flex min-h-[52px] min-w-[112px] items-center justify-center rounded-full border border-ivory/40 bg-white/5 px-6 py-3 text-sm font-medium tracking-wide text-ivory backdrop-blur transition-all hover:border-ivory/80 hover:bg-white/10 lg:min-h-14 lg:text-base"
              }
            >
              {LANGUAGE_META[lang].label}
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === "admin") {
    return (
      <div className="inline-flex items-center gap-1 rounded-full bg-ivory-warm p-1" role="tablist" aria-label="Language">
        {LANGUAGES.map((lang) => {
          const active = lang === value;
          return (
            <button
              key={lang}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(lang)}
              className={
                active
                  ? "flex min-h-10 items-center rounded-full bg-forest px-3 py-2 text-xs font-semibold text-ivory shadow-soft transition-all lg:min-h-11"
                  : "flex min-h-10 items-center rounded-full px-3 py-2 text-xs font-medium text-ink-muted transition-all hover:text-forest lg:min-h-11"
              }
            >
              {LANGUAGE_META[lang].short}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-ivory-border bg-white/80 p-1 shadow-soft backdrop-blur" role="tablist" aria-label="Language">
      {LANGUAGES.map((lang) => {
        const active = lang === value;
        return (
          <button
            key={lang}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(lang)}
            className={
              active
                ? "flex min-h-11 min-w-11 items-center justify-center rounded-full bg-forest px-3.5 py-2 text-sm font-bold tracking-wider text-ivory shadow-soft transition-all"
                : "flex min-h-11 min-w-11 items-center justify-center rounded-full px-3.5 py-2 text-sm font-semibold tracking-wider text-forest transition-all hover:bg-sage-mist"
            }
          >
            {LANGUAGE_META[lang].short}
          </button>
        );
      })}
    </div>
  );
}

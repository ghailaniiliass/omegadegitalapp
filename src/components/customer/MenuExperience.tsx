"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { dirFor, t } from "@/lib/i18n";
import { getCustomerLanguage, setStoredLanguage } from "@/lib/preferences";
import { fetchMenu, fetchSettings, subscribeToMenuChanges } from "@/lib/supabase";
import { localizedName } from "@/lib/translate";
import type { Category, Language, Product } from "@/lib/types";
import LanguageSelector from "../LanguageSelector";
import Logo from "../Logo";
import ProductCard from "./ProductCard";
import ProductDetail from "./ProductDetail";

// Layout effects run after the DOM is updated but before the browser paints,
// so the scroll reset lands before the new category is ever shown (no flash
// of the previous category's scroll position). Falls back on the server.
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Reset the menu scroll position to the very top, immediately.
 *
 * The customer menu scrolls on the window / document element, so that is
 * the container being reset (with <html>/<body> fallbacks for browsers that
 * scroll those instead). The <main> content area is reset too, so the
 * behaviour stays correct if it ever becomes a nested scroll container.
 * The sticky header holding the category rail sits outside <main> and is
 * never scrolled here, so category navigation always stays visible.
 *
 * `scroll-behavior: smooth` is set globally on <html>; it is temporarily
 * switched to `auto` so the reset is an instant jump on every browser
 * (desktop, tablet and mobile) instead of a smooth glide to the top.
 */
function scrollMenuToTop(main: HTMLElement | null) {
  if (main) main.scrollTop = 0;
  if (typeof window === "undefined") return;
  const root = document.documentElement;
  const previousBehaviour = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  root.scrollTop = 0;
  if (document.body) document.body.scrollTop = 0;
  root.style.scrollBehavior = previousBehaviour;
}

/** Hide-on-scroll navbar tuning (in px). */
const NAV_SHADOW_SCROLL_Y = 50; // light shadow + translucent blurred bg beyond this
const NAV_TOP_VISIBLE_Y = 12; // always visible this close to the top of the page
const NAV_HIDE_AFTER_Y = 90; // don't hide until the user has scrolled a little
const NAV_DIRECTION_DELTA = 8; // deliberate scroll movement needed to hide/show (anti-jitter)

export default function MenuExperience() {
  const [lang, setLang] = useState<Language>("fr");
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<Record<string, string | null>>({});
  const [activeSlug, setActiveSlug] = useState<string>("");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const prevActiveSlugRef = useRef<string | null>(null);
  // Hide-on-scroll navbar state.
  const [navHidden, setNavHidden] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const navAnchorYRef = useRef(0);
  const navLockRef = useRef(false);
  const navReducedMotionRef = useRef(false);

  const load = useCallback(async () => {
    try {
      const [menu, rest] = await Promise.all([fetchMenu(), fetchSettings()]);
      setCategories(menu);
      setSettings(rest);
      setError(false);
      setActiveSlug((prev) => {
        if (prev && menu.some((c) => c.slug === prev)) return prev;
        return menu[0]?.slug ?? "";
      });
    } catch (e) {
      console.error(e);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setLang(getCustomerLanguage());
    void load();
    const unsub = subscribeToMenuChanges(() => void load());
    const interval = window.setInterval(() => void load(), 60000);
    const onFocus = () => void load();
    window.addEventListener("focus", onFocus);
    return () => {
      unsub();
      window.clearInterval(interval);
      window.removeEventListener("focus", onFocus);
    };
  }, [load]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang === "ar" ? "ar" : lang;
    root.dir = dirFor(lang);
  }, [lang]);

  // The navbar must never hide while something attached to it is in use:
  // the search field is focused (mobile keyboard open) or the product
  // sheet ("menu" overlay) is open. Releasing the lock re-anchors the
  // direction tracker at the current position so the next scroll resumes
  // from where the user actually is.
  const navLocked = searchFocused || selected !== null;
  useEffect(() => {
    navLockRef.current = navLocked;
    if (navLocked) {
      setNavHidden(false);
    } else if (typeof window !== "undefined") {
      navAnchorYRef.current = window.scrollY;
    }
  }, [navLocked]);

  // Hide-on-scroll-down / show-on-scroll-up navbar:
  // - slides away with transform: translateY(-100%) when scrolling down,
  //   slides back on scroll up, and is always visible at the top of the page;
  // - past 50px of scroll the header gains its light shadow + translucent,
  //   blurred background (see the header classes below);
  // - direction changes must exceed NAV_DIRECTION_DELTA from the anchor so
  //   tiny jitters never toggle it (no flicker), updates are rAF-throttled
  //   with a passive listener, and the sticky header keeps its layout space
  //   so the content never jumps;
  // - prefers-reduced-motion: the navbar simply stays visible (and the
  //   motion-reduce:transition-none class kills the transition).
  useEffect(() => {
    navReducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    navAnchorYRef.current = window.scrollY;
    let rafId = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setNavScrolled((prev) => {
        const next = y > NAV_SHADOW_SCROLL_Y;
        return prev === next ? prev : next;
      });
      if (y <= NAV_TOP_VISIBLE_Y || navLockRef.current || navReducedMotionRef.current) {
        setNavHidden((prev) => (prev ? false : prev));
        navAnchorYRef.current = y;
        return;
      }
      const anchor = navAnchorYRef.current;
      if (y > anchor + NAV_DIRECTION_DELTA) {
        if (y > NAV_HIDE_AFTER_Y) setNavHidden((prev) => (prev ? prev : true));
        navAnchorYRef.current = y;
      } else if (y < anchor - NAV_DIRECTION_DELTA) {
        setNavHidden((prev) => (prev ? false : prev));
        navAnchorYRef.current = y;
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      rafId = window.requestAnimationFrame(update);
    };

    update(); // sync with any browser-restored scroll position
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Category-change scroll reset: whenever the selected category actually
  // changes, the new category starts at the top of its product list. This
  // runs after the new category has rendered (layout effect = before paint)
  // and only on a real change — scrolling within the same category,
  // language switches and background menu reloads (which keep the same
  // slug) never move the scroll position. The first category shown on load
  // is left alone so the page simply opens where the browser puts it.
  useIsomorphicLayoutEffect(() => {
    if (!activeSlug) return;
    if (prevActiveSlugRef.current === null) {
      prevActiveSlugRef.current = activeSlug;
      return;
    }
    if (prevActiveSlugRef.current === activeSlug) return;
    prevActiveSlugRef.current = activeSlug;
    scrollMenuToTop(mainRef.current);
    // Repeat on the next frame in case scroll anchoring or the exit/entry
    // animations adjust the position while the new list is laid out.
    const raf = window.requestAnimationFrame(() => scrollMenuToTop(mainRef.current));
    return () => window.cancelAnimationFrame(raf);
  }, [activeSlug]);

  const changeLang = (l: Language) => {
    setLang(l);
    setStoredLanguage("omega3_customer_lang", l);
  };

  const activeCategory = useMemo(
    () => categories.find((c) => c.slug === activeSlug) ?? categories[0],
    [categories, activeSlug],
  );

  const searching = query.trim().length > 0;

  // Switch category (or leave search via a category chip) and jump straight
  // to the top. Tapping the already-active category while browsing it does
  // not move the scroll. The layout effect above repeats the reset once the
  // new category has rendered, guaranteeing the first product is shown
  // regardless of the previous category's scroll position — on every
  // device and screen size, since the window scroller is reset directly.
  const selectCategory = (slug: string) => {
    const switchingView = slug !== activeSlug || searching;
    setActiveSlug(slug);
    setQuery("");
    if (switchingView) scrollMenuToTop(mainRef.current);
  };

  const searchResults = useMemo(() => {
    if (!searching) return [];
    const q = query.trim().toLowerCase();
    const out: Array<{ category: Category; product: Product }> = [];
    for (const cat of categories) {
      for (const p of cat.products ?? []) {
        const names = [
          localizedName(p.product_translations, lang),
          localizedName(p.product_translations, "es"),
          localizedName(p.product_translations, "fr"),
        ];
        if (names.some((n) => n.toLowerCase().includes(q))) out.push({ category: cat, product: p });
      }
    }
    return out;
  }, [categories, query, lang, searching]);

  const restaurantName = settings.restaurant_name || "Omega 3 Cabo";
  const showNav = !navHidden || navLocked;

  return (
    <div className="paper-texture min-h-dvh bg-ivory">
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header
        className={`sticky top-0 z-40 border-b border-ivory-border transition-[transform,box-shadow,background-color] duration-300 ease-in-out will-change-transform motion-reduce:transition-none ${
          navScrolled ? "bg-ivory/85 shadow-soft backdrop-blur-md" : "bg-ivory shadow-none"
        } ${showNav ? "" : "pointer-events-none"}`}
        style={{ transform: showNav ? "translateY(0)" : "translateY(-100%)" }}
      >
        <div className="mx-auto flex max-w-[1440px] 2xl:max-w-[1680px] items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:gap-6 lg:px-8 short-land:py-2">
          <a href="/" className="flex shrink-0 items-center gap-3" aria-label={restaurantName}>
            <Logo variant="fishbone-black" className="h-11 w-16 object-contain sm:h-12 sm:w-20 lg:h-14 lg:w-24" />
            <span className="hidden font-display text-xl font-semibold tracking-wide text-forest md:block lg:text-[26px]">
              {restaurantName}
            </span>
          </a>

          <div className="relative mx-auto hidden w-full max-w-md sm:block">
            <svg className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-sage" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              placeholder={t(lang, "menu.search")}
              className="w-full min-h-12 rounded-full border border-ivory-border bg-white py-3 ps-11 pe-4 text-base text-ink shadow-soft outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/30"
            />
          </div>

          <div className="ms-auto shrink-0 sm:ms-0">
            <LanguageSelector value={lang} onChange={changeLang} variant="bar" />
          </div>
        </div>

        <div className="px-4 pb-3 sm:hidden">
          <div className="relative">
            <svg className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-sage" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              placeholder={t(lang, "menu.search")}
              className="w-full min-h-12 rounded-full border border-ivory-border bg-white py-3 ps-11 pe-4 text-base text-ink shadow-soft outline-none transition focus:border-sage focus:ring-2 focus:ring-sage/30"
            />
          </div>
        </div>

        {/* ── Category rail ────────────────────────────────────────────────── */}
        <nav ref={railRef} className="no-scrollbar touch-pan-x mx-auto flex max-w-[1440px] 2xl:max-w-[1680px] items-center gap-2.5 overflow-x-auto px-4 pb-3 sm:px-6 lg:px-8" aria-label={t(lang, "menu.title")}>
          {categories.map((cat) => {
            const active = !searching && cat.slug === activeCategory?.slug;
            const label = localizedName(cat.category_translations, lang) || cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => selectCategory(cat.slug)}
                className={
                  active
                    ? "flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-ivory shadow-card transition-all sm:px-6 lg:text-base"
                    : "flex min-h-12 shrink-0 items-center gap-2 rounded-full border border-ivory-border bg-white px-5 py-3 text-sm font-medium text-forest transition-all hover:border-sage hover:bg-sage-mist/50 sm:px-6 lg:text-base"
                }
              >
                {label}
                <span className={active ? "rounded-full bg-ivory/20 px-2 text-[11px] font-bold lg:text-xs" : "rounded-full bg-ivory-warm px-2 text-[11px] font-bold text-sage lg:text-xs"}>
                  {cat.products?.length ?? 0}
                </span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* ── Content ────────────────────────────────────────────────────────── */}
      <main ref={mainRef} className="mx-auto w-full max-w-[1440px] 2xl:max-w-[1680px] px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-20 short-land:pt-5">
        {loading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:gap-7 xl:grid-cols-4 2xl:grid-cols-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-ivory-border/60">
                <div className="img-shimmer aspect-[4/3] w-full" />
                <div className="space-y-3 p-5">
                  <div className="img-shimmer h-5 w-3/4 rounded-full" />
                  <div className="img-shimmer h-4 w-1/2 rounded-full" />
                  <div className="img-shimmer h-4 w-1/3 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-24 text-center">
            <Logo variant="fishbone-black" className="h-16 w-24 opacity-60" />
            <p className="text-ink-muted">{t(lang, "common.error")}</p>
            <button
              type="button"
              onClick={() => void load()}
              className="min-h-[52px] rounded-full bg-forest px-8 py-3 font-semibold text-ivory shadow-card transition hover:bg-forest-deep"
            >
              {t(lang, "menu.back")}
            </button>
          </div>
        ) : searching ? (
          searchResults.length === 0 ? (
            <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-24 text-center">
              <Logo variant="fishbone-black" className="h-16 w-24 opacity-60" />
              <p className="font-display text-2xl text-forest">{t(lang, "menu.noResults")}</p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="min-h-[52px] rounded-full bg-forest px-8 py-3 font-semibold text-ivory shadow-card transition hover:bg-forest-deep"
              >
                {t(lang, "menu.back")}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:gap-7 xl:grid-cols-4 2xl:grid-cols-5">
              <AnimatePresence mode="popLayout">
                {searchResults.map(({ product }) => (
                  <motion.div key={product.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
                    <ProductCard product={product} lang={lang} onSelect={setSelected} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )
        ) : activeCategory ? (
          <>
            <div className="mb-8 text-center short-land:mb-5">
              <h1 className="hairline inline-block pb-4 font-display text-3xl font-semibold text-forest sm:text-4xl lg:text-5xl short-land:text-4xl">
                {localizedName(activeCategory.category_translations, lang)}
              </h1>
              {(() => {
                const desc = activeCategory.category_translations.find((r) => r.language_code === lang)?.description
                  ?? activeCategory.category_translations.find((r) => r.language_code === "fr")?.description;
                return desc ? <p className="mt-6 text-base text-ink-muted lg:text-lg">{desc}</p> : null;
              })()}
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:gap-7 xl:grid-cols-4 2xl:grid-cols-5">
              <AnimatePresence mode="popLayout">
                {(activeCategory.products ?? []).map((p) => (
                  <motion.div key={p.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
                    <ProductCard product={p} lang={lang} onSelect={setSelected} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        ) : null}
      </main>

      <footer className="border-t border-ivory-border bg-ivory-warm/60">
        <div className="mx-auto flex max-w-[1440px] 2xl:max-w-[1680px] flex-col items-center gap-3 px-6 py-10 text-center lg:py-8">
          <Logo variant="fishbone-black" className="h-10 w-16 opacity-70" />
          <p className="max-w-xl text-xs leading-relaxed text-ink-muted">{t(lang, "footer.aiNote")}</p>
          <p className="font-display text-sm font-medium text-forest">
            {t(lang, "footer.copyright")}
            {settings.contact_address ? <span className="text-ink-muted"> · {settings.contact_address}</span> : null}
            {settings.contact_phone ? <span className="text-ink-muted"> · {settings.contact_phone}</span> : null}
          </p>
        </div>
      </footer>

      <ProductDetail product={selected} lang={lang} onClose={() => setSelected(null)} />
    </div>
  );
}

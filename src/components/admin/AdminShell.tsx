"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ta } from "@/lib/i18n-admin";
import LanguageSelector from "../LanguageSelector";
import Logo from "../Logo";
import { useAdmin } from "./admin-context";

const NAV = [
  {
    href: "/admin",
    key: "nav.dashboard",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="9" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="16" width="7" height="5" rx="1" />
      </svg>
    ),
  },
  {
    href: "/admin/categories",
    key: "nav.categories",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16M4 12h16M4 18h10" />
      </svg>
    ),
  },
  {
    href: "/admin/products",
    key: "nav.products",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18M3 12h18" opacity="0" />
        <path d="M3 17c3-3.5 6-5 9-5s6 1.5 9 5c-1.5 2-4 3-9 3s-7.5-1-9-3Z" />
        <path d="M12 3-1.5 6M12 3l1.5 3M12 3 7 9" />
      </svg>
    ),
  },
  {
    href: "/admin/settings",
    key: "nav.settings",
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
      </svg>
    ),
  },
] as const;

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { lang, setLang, email, signOut } = useAdmin();

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname?.startsWith(href);

  return (
    <div className="min-h-dvh bg-ivory lg:flex">
      {/* ── Sidebar (desktop) ─────────────────────────────────────────────── */}
      <aside className="sticky top-0 hidden h-dvh w-72 shrink-0 flex-col bg-forest-darker text-ivory lg:flex">
        <div className="flex flex-col items-center gap-3 border-b border-white/10 px-6 py-8">
          <Logo variant="fishbone-white" className="h-16 w-28 object-contain" />
          <p className="font-display text-lg font-semibold tracking-wide">Omega 3 Cabo</p>
          <p className="text-[11px] uppercase tracking-[0.3em] text-sage-light">{ta(lang, "login.subtitle")}</p>
        </div>

        <nav className="flex flex-1 flex-col gap-1.5 px-4 py-6" aria-label="Admin">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                isActive(item.href)
                  ? "flex min-h-12 items-center gap-3 rounded-2xl bg-ivory px-4 py-3 font-semibold text-forest shadow-card"
                  : "flex min-h-12 items-center gap-3 rounded-2xl px-4 py-3 text-ivory/80 transition hover:bg-white/5 hover:text-ivory"
              }
            >
              {item.icon}
              {ta(lang, item.key)}
            </Link>
          ))}
        </nav>

        <div className="space-y-4 border-t border-white/10 px-6 py-6">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-sage-light">{ta(lang, "common.language")}</span>
            <LanguageSelector value={lang} onChange={setLang} variant="admin" />
          </div>
          <Link href="/menu" className="block text-center text-sm text-sage-light underline-offset-4 transition hover:text-ivory hover:underline">
            {ta(lang, "nav.viewMenu")}
          </Link>
          <div className="rounded-2xl bg-white/5 px-4 py-3">
            <p className="truncate text-sm font-medium">{email}</p>
            <p className="text-xs text-sage-light">{ta(lang, "nav.admin")}</p>
          </div>
          <button
            type="button"
            onClick={() => void signOut()}
            className="min-h-12 w-full rounded-full border border-white/20 py-3 text-sm font-semibold transition hover:bg-white/10"
          >
            {ta(lang, "nav.logout")}
          </button>
        </div>
      </aside>

      {/* ── Main column ───────────────────────────────────────────────────── */}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 border-b border-ivory-border bg-ivory/95 backdrop-blur lg:hidden">
          <div className="flex items-center gap-3 px-4 py-3">
            <Logo variant="fishbone-black" className="h-9 w-16 object-contain" />
            <span className="font-display text-lg font-semibold text-forest">Omega 3 Cabo</span>
            <div className="ms-auto flex items-center gap-2">
              <LanguageSelector value={lang} onChange={setLang} variant="admin" />
              <button
                type="button"
                onClick={() => void signOut()}
                aria-label={ta(lang, "nav.logout")}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory-border bg-white text-forest"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <path d="m16 17 5-5-5-5M21 12H9" />
                </svg>
              </button>
            </div>
          </div>
          <nav className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pb-3" aria-label="Admin">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  isActive(item.href)
                    ? "flex min-h-11 shrink-0 items-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ivory"
                    : "flex min-h-11 shrink-0 items-center rounded-full border border-ivory-border bg-white px-5 py-2.5 text-sm font-medium text-forest"
                }
              >
                {ta(lang, item.key)}
              </Link>
            ))}
          </nav>
        </header>
        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">{children}</main>
      </div>
    </div>
  );
}

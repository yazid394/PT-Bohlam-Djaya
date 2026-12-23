"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { Dictionary, Locale } from "@/types";
import { LanguageSwitcher } from "./LanguageSwitcher";

type NavbarProps = {
  dict: Dictionary;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
};

export function Navbar({ dict, locale, onLocaleChange }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = [
    { label: dict.nav.home, href: "#home" },
    { label: dict.nav.about, href: "#about" },
    { label: dict.nav.founder, href: "#founder" },
    { label: dict.nav.work, href: "#work" },
    { label: dict.nav.contact, href: "#contact" },
  ];

  const go = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-[60] px-4 pt-4 sm:px-6">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border px-4 py-3 backdrop-blur-xl transition-all duration-300 sm:px-6",
          scrolled
            ? "border-white/10 bg-midnight/78 shadow-[0_10px_40px_rgba(0,0,0,0.22)]"
            : "border-white/8 bg-midnight/45"
        )}
      >
        <a href="#home" onClick={(e) => { e.preventDefault(); go("#home"); }} className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-teal/15 font-display text-sm font-semibold text-sky-glow ring-1 ring-white/10">
            BD
          </span>
          <div className="leading-none">
            <p className="font-display text-[15px] font-semibold tracking-[0.01em] text-text-light">Bohlam Djaya</p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-text-light-muted">PT BOHLAM DJAYA</p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => { e.preventDefault(); go(item.href); }}
              className="text-sm text-text-light-muted transition-colors hover:text-text-light"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <LanguageSwitcher locale={locale} onChange={onLocaleChange} tone="dark" />
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); go("#contact"); }}
            className="inline-flex items-center rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-midnight transition hover:bg-teal-hover"
          >
            {dict.nav.cta}
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center rounded-full border border-white/12 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-text-light md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? dict.nav.closeMenu : dict.nav.openMenu}
        </button>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "mx-auto mt-3 max-w-7xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-midnight/92 backdrop-blur-xl transition-all duration-300 md:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 border-transparent opacity-0"
        )}
      >
        <div className="space-y-1 px-5 py-5">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => { e.preventDefault(); go(item.href); }}
              className="block rounded-xl px-2 py-3 text-sm text-text-light-muted transition hover:bg-white/5 hover:text-text-light"
            >
              {item.label}
            </a>
          ))}
          <div className="hairline-on-dark my-3" />
          <div className="flex items-center justify-between gap-4 px-2 pt-1">
            <LanguageSwitcher locale={locale} onChange={onLocaleChange} tone="dark" />
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); go("#contact"); }}
              className="inline-flex items-center rounded-full bg-teal px-4 py-2 text-sm font-semibold text-midnight"
            >
              {dict.nav.cta}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

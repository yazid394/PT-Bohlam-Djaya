"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { Dictionary, Locale, NavTheme } from "@/types";
import { LanguageSwitcher } from "./LanguageSwitcher";

type NavbarProps = {
  dict: Dictionary;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
};

const icons: Record<string, React.ReactNode> = {
  about: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11v12h-11A2.5 2.5 0 0 1 4 14.5v-7Z" stroke="currentColor" strokeWidth="1.6"/><path d="M8 8h5M8 11h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
  ),
  pillars: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 20V9m6 11V4m6 16v-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><path d="M4 20h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
  ),
  ecosystem: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6"/><circle cx="5" cy="7" r="1.5" fill="currentColor"/><circle cx="19" cy="7" r="1.5" fill="currentColor"/><circle cx="12" cy="20" r="1.5" fill="currentColor"/><path d="M7 8.2 9.8 10.3m4.4 0L17 8.2M12 14.5V18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
  ),
  segments: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M16 11a3 3 0 1 0-2.2-5M10.2 6A3 3 0 1 0 8 11m-3 8a4 4 0 0 1 7.7-1.5M12.3 17.5A4 4 0 0 1 20 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><circle cx="10" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.6"/></svg>
  ),
  founder: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" stroke="currentColor" strokeWidth="1.6"/><path d="M5 19.5c0-3 2.8-5 7-5s7 2 7 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
  ),
  work: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16v11H4V7Z" stroke="currentColor" strokeWidth="1.6"/><path d="M9 7V5h6v2M8 12h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
  ),
  faq: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 18h.01M9.5 9a2.7 2.7 0 1 1 4.3 2.2c-.9.7-1.3 1.1-1.3 2.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6"/></svg>
  ),
};

function iconFor(href: string) {
  if (href.includes("about")) return icons.about;
  if (href.includes("pillars")) return icons.pillars;
  if (href.includes("ecosystem")) return icons.ecosystem;
  if (href.includes("segments")) return icons.segments;
  if (href.includes("founder")) return icons.founder;
  if (href.includes("work")) return icons.work;
  if (href.includes("faq")) return icons.faq;
  return icons.about;
}

export function Navbar({ dict, locale, onLocaleChange }: NavbarProps) {
  const [theme, setTheme] = useState<NavTheme>("dark");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"company" | "leadership" | null>(null);
  const [activeHash, setActiveHash] = useState("#home");
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-theme]"));
    if (sections.length === 0) return;

    const pickTheme = () => {
      const y = 90; // just below navbar
      let current: NavTheme = "dark";
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) {
          current = (s.dataset.navTheme as NavTheme) || "dark";
          break;
        }
      }
      setTheme(current);
    };

    pickTheme();
    const obs = new IntersectionObserver(() => pickTheme(), {
      root: null,
      rootMargin: "-10% 0px -80% 0px",
      threshold: 0,
    });
    sections.forEach((s) => obs.observe(s));
    window.addEventListener("scroll", pickTheme, { passive: true });
    window.addEventListener("resize", pickTheme);
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", pickTheme);
      window.removeEventListener("resize", pickTheme);
    };
  }, []);

  useEffect(() => {
    const ids = ["home", "ecosystem", "about", "pillars", "segments", "founder", "work", "estimator", "faq", "contact"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveHash(`#${e.target.id}`);
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const isDark = theme === "dark";

  const go = (href: string) => {
    setMobileOpen(false);
    setOpenMenu(null);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveHash(href);
    }
  };

  const navShell = isDark
    ? "bg-[#0A192F]/80 border-white/15 shadow-[0_10px_30px_rgba(2,6,23,0.35)]"
    : "bg-white/92 border-[#0F172A]/10 shadow-[0_10px_30px_rgba(10,25,47,0.10)]";

  const brandMain = isDark ? "text-[#F8FAFC]" : "text-[#0F172A]";
  const brandSub = isDark ? "text-[#CBD5E1]" : "text-[#475569]";
  const linkBase = isDark
    ? "text-[#F8FAFC] hover:text-[#7DD3FC] hover:bg-[#38BDF8]/15"
    : "text-[#0F172A] hover:text-[#0F766E] hover:bg-[#0EA5A4]/12";
  const linkActive = isDark
    ? "bg-white/10 text-[#7DD3FC]"
    : "bg-[#0EA5A4]/10 text-[#0F766E]";
  const ctaClass = isDark
    ? "bg-[#0EA5A4] text-[#042F2E] hover:bg-[#2DD4BF] shadow-[0_8px_24px_rgba(14,165,164,0.25)]"
    : "bg-[#0A192F] text-[#F8FAFC] hover:bg-[#0EA5A4] hover:text-white shadow-[0_8px_24px_rgba(10,25,47,0.18)]";

  const panelClass = isDark
    ? "bg-[#0F213B] text-[#F8FAFC] border-white/15 shadow-[0_20px_60px_rgba(2,6,23,0.45)]"
    : "bg-white text-[#0F172A] border-slate-200/80 shadow-[0_20px_60px_rgba(10,25,47,0.14)]";
  const panelDesc = isDark ? "text-[#CBD5E1]" : "text-[#475569]";
  const panelIcon = isDark ? "bg-[#38BDF8]/12 text-[#7DD3FC] ring-white/10" : "bg-[#0EA5A4]/10 text-[#0F766E] ring-[#0EA5A4]/15";
  const panelItemHover = isDark ? "hover:bg-white/[0.06]" : "hover:bg-[#F4F8FB]";

  const groups = useMemo(
    () => [
      { id: "company" as const, label: dict.nav.company, items: dict.nav.companyMenu },
      { id: "leadership" as const, label: dict.nav.leadership, items: dict.nav.leadershipMenu },
    ],
    [dict],
  );

  const openWithDelayClear = (id: "company" | "leadership") => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenMenu(id);
  };
  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-[80] px-4 pt-4 sm:px-6">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border px-4 py-3 backdrop-blur-xl transition-all duration-300 ease-out sm:px-6",
          navShell,
          scrolled ? "py-2.5" : "py-3",
        )}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            go("#home");
          }}
          className="group flex items-center gap-3"
        >
          <span className="relative inline-flex h-10 w-10 flex-none items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/brand/bohlam-djaya-logo.png"
              alt="Logo PT BOHLAM DJAYA"
              fill
              sizes="40px"
              className="object-contain"
              priority
            />
          </span>
          <div className="leading-none">
            <p className={cn("font-display text-[17px] font-semibold tracking-[-0.01em] transition-colors duration-300", brandMain)}>
              Bohlam Djaya
            </p>
            <p className={cn("mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300", brandSub)}>
              PT BOHLAM DJAYA
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); go("#home"); }}
            className={cn("rounded-full px-4 py-2.5 text-[15px] font-semibold transition-all duration-300 ease-out", activeHash === "#home" ? linkActive : linkBase)}
          >
            {dict.nav.home}
          </a>
          {groups.map((group) => (
            <div
              key={group.id}
              className="relative"
              onMouseEnter={() => openWithDelayClear(group.id)}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() => setOpenMenu((v) => (v === group.id ? null : group.id))}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[15px] font-semibold transition-all duration-300 ease-out",
                  openMenu === group.id || group.items.some((i) => i.href === activeHash) ? linkActive : linkBase,
                )}
                aria-expanded={openMenu === group.id}
                aria-haspopup="true"
              >
                {group.label}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={cn("transition-transform duration-300", openMenu === group.id && "rotate-180")}>
                  <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
              <div
                className={cn(
                  "absolute left-1/2 top-[calc(100%+14px)] w-[360px] -translate-x-1/2 rounded-[1.5rem] border p-3 backdrop-blur-xl transition-all duration-300 ease-out",
                  panelClass,
                  openMenu === group.id ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
                )}
              >
                <div className="space-y-1">
                  {group.items.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => { e.preventDefault(); go(item.href); }}
                      className={cn("flex items-start gap-3 rounded-[1rem] px-3 py-3 transition-colors duration-200", panelItemHover)}
                    >
                      <span className={cn("mt-0.5 inline-flex h-9 w-9 flex-none items-center justify-center rounded-full ring-1", panelIcon)}>
                        {iconFor(item.href)}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[15px] font-semibold leading-6">{item.label}</span>
                        <span className={cn("mt-0.5 block text-[13px] leading-6", panelDesc)}>{item.description}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <a
            href="#work"
            onClick={(e) => { e.preventDefault(); go("#work"); }}
            className={cn("rounded-full px-4 py-2.5 text-[15px] font-semibold transition-all duration-300 ease-out", activeHash === "#work" ? linkActive : linkBase)}
          >
            {dict.nav.work}
          </a>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); go("#contact"); }}
            className={cn("rounded-full px-4 py-2.5 text-[15px] font-semibold transition-all duration-300 ease-out", activeHash === "#contact" ? linkActive : linkBase)}
          >
            {dict.nav.contact}
          </a>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher locale={locale} onChange={onLocaleChange} tone={theme} />
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); go("#contact"); }}
            className={cn("inline-flex items-center rounded-full px-5 py-3 text-[15px] font-semibold transition-all duration-300 ease-out", ctaClass)}
          >
            {dict.nav.cta}
          </a>
        </div>

        <button
          type="button"
          className={cn(
            "inline-flex items-center rounded-full border px-4 py-2.5 font-mono text-[12px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 lg:hidden",
            isDark ? "border-white/15 text-[#F8FAFC] hover:bg-white/10" : "border-[#0F172A]/15 text-[#0F172A] hover:bg-[#0F172A]/5",
          )}
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          {mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={cn(
          "mx-auto mt-3 max-w-7xl overflow-hidden rounded-[1.75rem] border backdrop-blur-xl transition-all duration-300 ease-out lg:hidden",
          isDark ? "border-white/12 bg-[#0A192F]/95" : "border-[#0F172A]/10 bg-white/96",
          mobileOpen ? "max-h-[80vh] opacity-100" : "max-h-0 border-transparent opacity-0",
        )}
      >
        <div className="max-h-[80vh] overflow-y-auto px-5 py-5">
          <div className="space-y-1">
            <a href="#home" onClick={(e) => { e.preventDefault(); go("#home"); }} className={cn("block rounded-2xl px-3 py-3 text-[15px] font-semibold transition-colors", isDark ? "text-[#F8FAFC] hover:bg-white/5" : "text-[#0F172A] hover:bg-[#F4F8FB]")}>{dict.nav.home}</a>
            {groups.map((group) => (
              <div key={group.id} className="pt-2">
                <p className={cn("px-3 pb-2 font-mono text-[12px] font-semibold uppercase tracking-[0.14em]", isDark ? "text-[#7DD3FC]" : "text-[#0F766E]")}>{group.label}</p>
                <div className="space-y-1">
                  {group.items.map((item) => (
                    <a key={item.href} href={item.href} onClick={(e) => { e.preventDefault(); go(item.href); }} className={cn("block rounded-2xl px-3 py-3 transition-colors", isDark ? "hover:bg-white/5" : "hover:bg-[#F4F8FB]")}>
                      <span className={cn("block text-[15px] font-semibold", isDark ? "text-[#F8FAFC]" : "text-[#0F172A]")}>{item.label}</span>
                      <span className={cn("mt-0.5 block text-[13px] leading-6", isDark ? "text-[#CBD5E1]" : "text-[#475569]")}>{item.description}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
            <a href="#work" onClick={(e) => { e.preventDefault(); go("#work"); }} className={cn("mt-2 block rounded-2xl px-3 py-3 text-[15px] font-semibold transition-colors", isDark ? "text-[#F8FAFC] hover:bg-white/5" : "text-[#0F172A] hover:bg-[#F4F8FB]")}>{dict.nav.work}</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); go("#contact"); }} className={cn("block rounded-2xl px-3 py-3 text-[15px] font-semibold transition-colors", isDark ? "text-[#F8FAFC] hover:bg-white/5" : "text-[#0F172A] hover:bg-[#F4F8FB]")}>{dict.nav.contact}</a>
          </div>
          <div className={cn("my-4 h-px w-full", isDark ? "bg-white/10" : "bg-[#0F172A]/10")} />
          <div className="flex flex-wrap items-center justify-between gap-4 px-1">
            <LanguageSwitcher locale={locale} onChange={onLocaleChange} tone={theme} />
            <a href="#contact" onClick={(e) => { e.preventDefault(); go("#contact"); }} className={cn("inline-flex items-center rounded-full px-5 py-3 text-[15px] font-semibold transition-all duration-300", ctaClass)}>
              {dict.nav.cta}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLenisInstance } from "@/components/SmoothScrollProvider";
import { SITE_CONTACT } from "@/data/site";

const NAV_LINKS = [
  { label: "Layanan", href: "#layanan" },
  { label: "Estimasi", href: "#estimasi" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Hasil Karya", href: "#hasil-karya" },
  { label: "Pendiri", href: "#pendiri" },
  { label: "Kontak", href: "#kontak" },
] as const;

export function Navbar() {
  const { lenis } = useLenisInstance();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const setProgress = (p: number) => {
      const clamped = Math.min(1, Math.max(0, p));
      bar.style.transform = `scaleX(${clamped})`;
    };

    const updateFromWindow = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      setProgress(p);
    };

    if (lenis) {
      setProgress(0);
      const onLenisScroll = ({ progress }: { progress: number }) => {
        setProgress(progress);
      };
      lenis.on("scroll", onLenisScroll);
      return () => {
        lenis.off("scroll", onLenisScroll);
      };
    }

    updateFromWindow();
    window.addEventListener("scroll", updateFromWindow, { passive: true });
    window.addEventListener("resize", updateFromWindow);
    return () => {
      window.removeEventListener("scroll", updateFromWindow);
      window.removeEventListener("resize", updateFromWindow);
    };
  }, [lenis]);

  const goTo = (target: string) => {
    setMobileOpen(false);
    if (lenis) {
      lenis.scrollTo(target, { offset: -84, duration: 1.1 });
      return;
    }
    const el = document.querySelector(target);
    if (el instanceof HTMLElement) {
      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[90] h-[3px] bg-transparent" aria-hidden="true">
        <div
          ref={barRef}
          className="h-full w-full origin-left rounded-r-full will-change-transform"
          style={{
            transform: "scaleX(0)",
            background: "linear-gradient(90deg, #2563EB 0%, #FACC15 100%)",
          }}
        />
      </div>

      <header className="fixed inset-x-0 top-0 z-[80] px-4 pt-4 sm:px-6">
        <div
          className={[
            "mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border-[1.5px] border-[#0F172A]/15 bg-white/90 backdrop-blur-md transition-all duration-300 ease-out sm:gap-4",
            scrolled
              ? "px-3 py-2.5 shadow-[0_8px_24px_rgba(15,23,42,0.08)] sm:px-5"
              : "px-4 py-3 shadow-[0_10px_30px_rgba(15,23,42,0.06)] sm:px-6 sm:py-3.5",
          ].join(" ")}
        >
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              goTo("#beranda");
            }}
            className="group inline-flex items-center gap-3 text-[#0F172A]"
            aria-label="PT Bohlam Djaya - ke beranda"
          >
            <span className="relative inline-flex h-10 w-10 flex-none items-center justify-center transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
              <Image
                src="/images/brand/bohlam-djaya-logo.png"
                alt="Logo PT Bohlam Djaya"
                fill
                sizes="44px"
                className="object-contain"
                priority
              />
            </span>
            <span className="min-w-0 leading-none">
              <span className="block truncate font-display text-[15px] font-bold tracking-[-0.02em] text-[#0F172A] sm:text-[18px]">
                PT Bohlam Djaya
              </span>
              <span className="mt-1 hidden font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#64748B] sm:block">
                Web & Maintenance Studio
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(link.href);
                }}
                className="rounded-full px-4 py-2 text-[14px] font-semibold text-[#334155] transition-all duration-200 hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center md:flex">
            <a
              href="#kontak"
              onClick={(e) => {
                e.preventDefault();
                goTo("#kontak");
              }}
              className="inline-flex items-center justify-center rounded-full bg-[#2563EB] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
            >
              Konsultasi Gratis
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0F172A]/15 bg-white text-[#0F172A] transition-colors hover:bg-[#F1F5F9] md:hidden"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        <div
          id="mobile-nav"
          className={[
            "mx-auto mt-3 max-w-6xl overflow-hidden rounded-[1.5rem] border-[1.5px] border-[#0F172A]/10 bg-white/95 shadow-[0_16px_40px_rgba(15,23,42,0.08)] backdrop-blur-md transition-all duration-300 md:hidden",
            mobileOpen ? "max-h-[80vh] opacity-100" : "pointer-events-none max-h-0 border-transparent opacity-0",
          ].join(" ")}
        >
          <div className="p-4">
            <nav className="flex flex-col gap-1" aria-label="Navigasi mobile">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(link.href);
                  }}
                  className="rounded-2xl px-4 py-3 text-[15px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 border-t border-[#E2E8F0] pt-3">
              <a
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  goTo("#kontak");
                }}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#2563EB] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Konsultasi Gratis
              </a>
              <p className="mt-3 px-1 text-center text-[12px] leading-5 text-[#64748B]">
                {SITE_CONTACT.responseSla}
              </p>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

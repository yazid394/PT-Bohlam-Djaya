"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLenisInstance } from "@/components/SmoothScrollProvider";
import { SITE_CONTACT } from "@/data/site";

const LINKS = [
  { label: "Layanan", href: "#layanan" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Pendiri", href: "#pendiri" },
  { label: "Mulai Diskusi", href: "#kontak" },
] as const;

export function Footer() {
  const { lenis } = useLenisInstance();
  const router = useRouter();
  const [lit, setLit] = useState(false);
  const bulbClickRef = useRef<{ count: number; lastAt: number }>({ count: 0, lastAt: 0 });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        Boolean(target?.isContentEditable);
      if (isTyping) return;

      if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === "a") {
        event.preventDefault();
        router.push("/admin");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  const handleBulbSecretClick = () => {
    const now = Date.now();
    const prev = bulbClickRef.current;
    const count = now - prev.lastAt < 1500 ? prev.count + 1 : 1;
    bulbClickRef.current = { count, lastAt: now };
    if (count >= 3) {
      bulbClickRef.current = { count: 0, lastAt: 0 };
      router.push("/admin");
    }
  };

  const goTo = (target: string) => {
    if (lenis) {
      lenis.scrollTo(target, { offset: -84, duration: 1.1 });
      return;
    }
    const el = document.querySelector(target);
    if (el instanceof HTMLElement) {
      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    } else {
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="border-t-[1.5px] border-[#0F172A]/15 bg-white px-5 py-12 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Nyalakan ikon bohlam"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FEF9E7] ring-1 ring-[#FACC15]/50 transition-transform duration-200 hover:scale-105"
                onMouseEnter={() => setLit(true)}
                onMouseLeave={() => setLit(false)}
                onFocus={() => setLit(true)}
                onBlur={() => setLit(false)}
                onPointerDown={() => setLit((v) => !v)}
                onClick={handleBulbSecretClick}
              >
                <span
                  className="absolute inset-0 rounded-full transition-opacity duration-300"
                  style={{
                    background: "radial-gradient(circle, rgba(250,204,21,0.55) 0%, rgba(250,204,21,0.0) 70%)",
                    opacity: lit ? 1 : 0.25,
                  }}
                />
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="relative z-10">
                  <path
                    d="M9 18h6M10 21h4M8.5 14.5c-1.8-1.2-3-3.2-3-5.5a6.5 6.5 0 1 1 13 0c0 2.3-1.2 4.3-3 5.5-.7.5-1 1.1-1 1.8V17H9.5v-.7c0-.7-.3-1.3-1-1.8Z"
                    stroke={lit ? "#D97706" : "#92400E"}
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path d="M9.5 10.5 12 13l2.5-2.5" stroke={lit ? "#D97706" : "#92400E"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="9.5" r="5.5" fill={lit ? "#FACC15" : "transparent"} fillOpacity={lit ? 0.28 : 0} />
                </svg>
              </button>
              <div>
                <p className="font-display text-[1.35rem] font-extrabold tracking-[-0.02em] text-[#0F172A]">PT Bohlam Djaya</p>
                <p className="mt-1 text-[13px] leading-6 text-[#64748B]">Studio pembuatan website & maintenance.</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[14px] leading-7 text-[#475569]">
              Tim rintisan yang membangun website cepat, rapi, dan terawat—langsung bersama pendirinya.
            </p>
          </div>

          {/* Links */}
          <div className="md:justify-self-center">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">Navigasi</p>
            <ul className="mt-4 space-y-3">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(link.href);
                    }}
                    className="text-[14px] font-medium text-[#334155] transition-colors duration-200 hover:text-[#2563EB]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:justify-self-end">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">Kontak</p>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={`mailto:${SITE_CONTACT.email}`} className="text-[14px] font-medium text-[#334155] transition-colors duration-200 hover:text-[#2563EB] break-all">
                  {SITE_CONTACT.email}
                </a>
              </li>
              <li>
                <a href={SITE_CONTACT.whatsappBaseUrl} target="_blank" rel="noopener noreferrer" className="text-[14px] font-medium text-[#334155] transition-colors duration-200 hover:text-[#0F766E]">
                  {SITE_CONTACT.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] leading-6 text-[#64748B]">© 2026 PT Bohlam Djaya. Dirancang dan dirawat secara independen.</p>
          <div className="flex items-center gap-3">
            <p className="font-mono text-[11px] tracking-[0.04em] text-[#94A3B8]">Remote-first studio</p>
            <Link
              href="/admin"
              aria-label="Akses internal admin"
              title="Akses Internal"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#94A3B8] opacity-15 transition-opacity duration-200 hover:bg-[#F1F5F9] hover:text-[#0F172A] hover:opacity-100 focus-visible:opacity-100"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="11" width="18" height="10" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

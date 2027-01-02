"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useLenisInstance } from "@/components/SmoothScrollProvider";
import { CreativeRushStage } from "@/components/CreativeRushStage";
import { SITE_CONTACT } from "@/data/site";

function FilamentBulb() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-30, 30], [8, -8]), { stiffness: 160, damping: 14, mass: 0.5 });
  const rotateY = useSpring(useTransform(mx, [-30, 30], [-10, 10]), { stiffness: 160, damping: 14, mass: 0.5 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    mx.set(Math.max(-30, Math.min(30, x / 1.8)));
    my.set(Math.max(-30, Math.min(30, y / 1.8)));
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={wrapRef}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 700 }}
      className="relative mx-auto h-[120px] w-[96px] select-none"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 rounded-full blur-[2px] transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(250,204,21,0.45), rgba(250,204,21,0.08) 45%, transparent 72%)",
          opacity: hovered ? 1 : 0.55,
        }}
      />
      <svg viewBox="0 0 180 220" className="relative z-10 h-full w-full drop-shadow-[0_10px_18px_rgba(15,23,42,0.12)]">
        <defs>
          <radialGradient id="bulbGlassHero" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#FFFBEA" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#FEF3C7" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.18" />
          </radialGradient>
          <radialGradient id="filamentGlowHero" cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor={hovered ? "#FDE047" : "#FACC15"} stopOpacity={hovered ? "1" : "0.85"} />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
          <filter id="glowFilterHero">
            <feGaussianBlur stdDeviation={hovered ? "4" : "2.2"} result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="90" cy="78" r={hovered ? "52" : "44"} fill="url(#filamentGlowHero)" style={{ transition: "all 280ms ease" }} />
        <path d="M90 18C58 18 34 42 34 74c0 20 10 34 24 44 8 6 12 12 13 20l1 8h36l1-8c1-8 5-14 13-20 14-10 24-24 24-44 0-32-24-56-56-56Z" fill="url(#bulbGlassHero)" stroke="#0F172A" strokeWidth="2.4" />
        <path d="M56 52c6-12 18-20 32-22" stroke="rgba(255,255,255,0.9)" strokeWidth="3" strokeLinecap="round" />
        <path d="M52 74c1-6 3-11 6-16" stroke="rgba(255,255,255,0.65)" strokeWidth="2.2" strokeLinecap="round" />
        <g filter="url(#glowFilterHero)">
          <path d="M74 118c0-10 4-16 8-24 2-4 4-8 4-12 0-6-4-10-4-10M106 118c0-10-4-16-8-24-2-4-4-8-4-12 0-6 4-10 4-10M82 72h16" stroke={hovered ? "#F59E0B" : "#D97706"} strokeWidth="2.4" strokeLinecap="round" fill="none" style={{ transition: "stroke 220ms ease" }} />
          <path d="M78 118h24" stroke={hovered ? "#F59E0B" : "#D97706"} strokeWidth="2.1" strokeLinecap="round" />
        </g>
        <circle cx="90" cy="84" r={hovered ? "5.2" : "3.5"} fill={hovered ? "#FDE047" : "#FACC15"} style={{ transition: "all 220ms ease" }} />
        <path d="M72 146h36v8c0 3-2 6-6 8l-3 2H81l-3-2c-4-2-6-5-6-8v-8Z" fill="#E2E8F0" stroke="#0F172A" strokeWidth="2" />
        <path d="M74 152h32M74 158h32" stroke="#94A3B8" strokeWidth="1.4" />
        <rect x="76" y="164" width="28" height="10" rx="4" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1.8" />
        <rect x="80" y="174" width="20" height="8" rx="3" fill="#94A3B8" stroke="#0F172A" strokeWidth="1.5" />
        <path d="M84 182h12" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

export function HeroSection() {
  const { lenis } = useLenisInstance();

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

  const waText = encodeURIComponent(
    "Halo PT Bohlam Djaya, saya ingin diskusi kebutuhan website/maintenance untuk bisnis saya."
  );
  const waHref = `${SITE_CONTACT.whatsappBaseUrl}?text=${waText}`;

  const highlights = [
    "Akses langsung ke 3 pendiri",
    "Desain adaptif di semua layar",
    "Maintenance & perbaikan tanpa ribet",
  ];

  return (
    <section id="beranda" className="relative overflow-hidden bg-[#FAF9F5] bg-dot-grid">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-24 lg:pt-36">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="min-w-0 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#0F172A]/15 bg-white px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#334155] sm:text-xs"
            >
              <span className="relative inline-flex h-2 w-2 flex-none">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FACC15] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FACC15]" />
              </span>
              <span className="min-w-0">Studio Web &amp; Maintenance — Menerima Proyek Baru</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-[620px] font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-5xl lg:max-w-none lg:text-[3.35rem]"
            >
              Website yang cepat, <span className="marker-highlight">hidup</span>, dan terawat—dibangun langsung bersama tim intinya.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg"
            >
              PT Bohlam Djaya adalah tim rintisan spesialis pembuatan website dan maintenance harian. Kami merancang tampilan modern yang relevan bagi audiens masa kini, dengan harga transparan dan dukungan teknis yang tidak menghilang setelah situs online.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#layanan"
                onClick={(e) => {
                  e.preventDefault();
                  goTo("#layanan");
                }}
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#2563EB] px-5 py-3.5 text-[14px] font-semibold text-white shadow-[0_6px_20px_-6px_rgba(37,99,235,0.45)] transition-transform duration-200 hover:bg-[#1D4ED8] active:translate-y-[1px] sm:px-6 sm:text-[15px]"
              >
                Lihat Paket Mulai Rp799rb
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full border-[1.5px] border-[#0F766E] bg-white px-5 py-3.5 text-[14px] font-semibold text-[#0F766E] transition-colors duration-200 hover:bg-[#F0FDFA] sm:px-6 sm:text-[15px]"
              >
                Diskusi via WhatsApp
              </a>
              <button
                type="button"
                onClick={() => goTo("#estimasi")}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-[1.5px] border-[#0F172A]/20 bg-[#FEF9E7] px-5 py-3.5 text-[14px] font-semibold text-[#0F172A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F172A]/40 sm:px-6 sm:text-[15px]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M7 7h10v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M7 17 17 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                Hitung Estimasi
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-[#0F172A]/10 pt-6"
            >
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-[#334155]">
                  <span className="inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#FEF9E7] text-[#D97706] ring-1 ring-[#FACC15]/50">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="m5 12 4 4 10-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right column */}
          <div className="min-w-0 lg:col-span-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4 px-1">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B] sm:text-[11px]">
                  Creative Rush <span className="text-[#CBD5E1]">•</span> Studio Daylight
                </p>
                <p className="hidden font-mono text-[10px] font-medium text-[#64748B] sm:block sm:text-[11px]">
                  Karakter bergerak • energi tim rintisan
                </p>
              </div>

              <CreativeRushStage />

              <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-12">
                <div className="flex flex-col justify-between rounded-2xl border-[1.5px] border-[#0F172A]/15 bg-white p-4 shadow-sm sm:col-span-8 sm:p-5">
                  <p className="text-[15px] leading-7 text-[#334155]">
                    <span className="font-semibold text-[#0F172A]">Tiga pendiri, satu studio.</span>{" "}
                    Kami bangun, rilis, dan rawat website Anda dengan komunikasi yang langsung dan jelas.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {["Design", "Code", "Care"].map((label, i) => (
                      <span key={label} className="inline-flex items-center gap-2">
                        <span className="inline-flex rounded-full border border-[#0F172A]/10 bg-[#FAF9F5] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#334155]">
                          {label}
                        </span>
                        {i < 2 ? <span className="h-1 w-1 rounded-full bg-[#CBD5E1]" aria-hidden="true" /> : null}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-[1.5px] border-[#0F172A] bg-[#FEF9E7] p-4 text-center sm:col-span-4">
                  <FilamentBulb />
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-[#0F172A]">IDE NYALA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

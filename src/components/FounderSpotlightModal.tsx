"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLenisInstance } from "@/components/SmoothScrollProvider";
import type { FounderProfile } from "@/data/founders";

type Props = {
  founders: FounderProfile[];
  index: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

function FounderPhoto({
  name,
  initials,
  photo,
  accent,
  chip,
  className,
  sizes,
  priority = false,
}: {
  name: string;
  initials: string;
  photo: string;
  accent: string;
  chip: string;
  className: string;
  sizes: string;
  priority?: boolean;
}) {
  const [brokenSrc, setBrokenSrc] = useState<string | null>(null);
  const broken = brokenSrc === photo;
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        backgroundColor: chip,
        color: accent,
        border: `2px solid ${accent}`,
      }}
    >
      {!broken ? (
        <Image
          src={photo}
          alt={`Foto ${name}`}
          fill
          sizes={sizes}
          className="object-cover object-top"
          loading={priority ? "eager" : "lazy"}
          priority={priority}
          onError={() => setBrokenSrc(photo)}
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center font-display font-extrabold">
          {initials}
        </span>
      )}
    </div>
  );
}

export function FounderSpotlightModal({ founders, index, onClose, onPrev, onNext }: Props) {
  const { lenis } = useLenisInstance();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const open = index !== null;
  const founder = index !== null ? founders[index] : null;

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // focus close button for accessibility
    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [open, lenis, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {open && founder ? (
        <motion.div
          className="fixed inset-0 z-[120] flex items-end justify-center bg-[#FAF9F5]/80 p-3 backdrop-blur-md sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-hidden={!open}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Spotlight ${founder.name}`}
            data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[28px] border-2 border-[#0F172A] bg-[#FAF9F5] shadow-[0_24px_80px_rgba(15,23,42,0.18)]"
          >
            {/* top bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#0F172A]/10 bg-[#FAF9F5]/92 px-5 py-4 backdrop-blur sm:px-7">
              <div className="flex items-center gap-3">
                <FounderPhoto
                  name={founder.name}
                  initials={founder.initials}
                  photo={founder.photo}
                  accent={founder.accent}
                  chip={founder.chip}
                  className="h-9 w-9 flex-none rounded-full text-[13px]"
                  sizes="36px"
                  priority
                />
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">Founder Spotlight</p>
                  <p className="text-[14px] font-semibold text-[#0F172A]">{founder.name}</p>
                </div>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0F172A]/15 bg-white text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
                aria-label="Tutup spotlight"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="grid gap-0 md:grid-cols-[0.95fr_1.05fr]">
              {/* Left */}
              <div className="border-b border-[#0F172A]/10 p-5 sm:p-8 md:border-b-0 md:border-r">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-5">
                  <FounderPhoto
                    name={founder.name}
                    initials={founder.initials}
                    photo={founder.photo}
                    accent={founder.accent}
                    chip={founder.chip}
                    className="h-20 w-20 flex-none rounded-[24px] text-[28px] sm:h-24 sm:w-24 sm:text-[32px]"
                    sizes="(max-width: 640px) 80px, 96px"
                    priority
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: founder.accent }}>
                      {founder.focus}
                    </p>
                    <h3 className="mt-2 font-display text-[1.65rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-[2.1rem]">
                      {founder.name}
                    </h3>
                    <p className="mt-2 text-[14px] leading-7 text-[#475569]">{founder.role}</p>
                  </div>
                </div>

                <div className="mt-8 rounded-2xl border border-[#FACC15] bg-[#FEF9E7] p-5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#92400E]">Quote</p>
                  <p className="mt-3 text-[16px] leading-[1.85] text-[#0F172A] sm:text-[17px]">
                    “{founder.quote}”
                  </p>
                </div>

                <div className="mt-8">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">Fokus proyek</p>
                  <p className="mt-3 text-[15px] leading-[1.85] text-[#334155]">{founder.tagline}</p>
                </div>
              </div>

              {/* Right */}
              <div className="p-5 sm:p-8">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">Narasi</p>
                <p className="mt-4 text-[15px] leading-[1.95] text-[#334155] sm:text-[16px]">{founder.spotlightBio}</p>

                <div className="mt-8">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">Gaya kerja</p>
                  <ul className="mt-4 space-y-3">
                    {founder.workStyle.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-[14px] leading-7 text-[#334155]">
                        <span className="mt-2 inline-block h-1.5 w-1.5 flex-none rounded-full" style={{ backgroundColor: founder.accent }} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">Keahlian</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {founder.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex rounded-full border px-3 py-1.5 text-[12px] font-semibold text-[#0F172A]"
                        style={{ backgroundColor: founder.chip, borderColor: `${founder.accent}55` }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-10 flex flex-col gap-3 border-t border-[#0F172A]/10 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={onPrev}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0F172A]/15 bg-white px-4 py-2.5 text-[13px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9] sm:w-auto"
                  >
                    <span aria-hidden="true">←</span> Pendiri Sebelumnya
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0F172A]/15 bg-white px-4 py-2.5 text-[13px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9] sm:w-auto"
                  >
                    Pendiri Berikutnya <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

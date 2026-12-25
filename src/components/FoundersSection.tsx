"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FOUNDERS } from "@/data/founders";
import { FounderSpotlightModal } from "@/components/FounderSpotlightModal";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

function FounderAvatar({
  name,
  initials,
  photo,
  accent,
  chip,
}: {
  name: string;
  initials: string;
  photo: string;
  accent: string;
  chip: string;
}) {
  const [broken, setBroken] = useState(false);
  return (
    <div
      className="relative flex h-16 w-16 flex-none items-center justify-center overflow-hidden rounded-[20px] font-display text-[22px] font-extrabold"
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
          sizes="64px"
          className="object-cover object-top"
          loading="lazy"
          onError={() => setBroken(true)}
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}

export function FoundersSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const open = (index: number) => setActiveIndex(index);
  const close = () => setActiveIndex(null);
  const prev = () =>
    setActiveIndex((i) => {
      if (i === null) return i;
      return (i - 1 + FOUNDERS.length) % FOUNDERS.length;
    });
  const next = () =>
    setActiveIndex((i) => {
      if (i === null) return i;
      return (i + 1) % FOUNDERS.length;
    });

  return (
    <section id="pendiri" className="bg-[#FAF9F5] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-3 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
            <motion.span
              className="inline-block h-[2px] w-8 rounded-full bg-[#2563EB]"
              animate={{ scaleX: [1, 1.6, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ originX: 0 }}
            />
            Di Balik PT Bohlam Djaya
          </p>
          <h2 className="mt-5 font-display text-[2rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-[3rem]">
            Tiga kepala, <span className="marker-highlight">satu standar kerja</span>.
          </h2>
          <p className="mt-5 max-w-2xl text-[16px] leading-[1.9] text-[#475569] sm:text-[18px]">
            Kami membagi peran secara tajam di desain, rekayasa kode, dan operasional agar setiap detail website Anda ditangani langsung oleh penanggung jawabnya. Klik profil masing-masing pendiri untuk melihat fokus kerja dan cerita mereka.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {FOUNDERS.map((founder, index) => (
            <motion.button
              key={founder.name}
              variants={item}
              type="button"
              onClick={() => open(index)}
              className="group relative flex h-full flex-col rounded-[24px] border-[1.5px] border-[#E2E8F0] bg-white p-7 text-left transition-all duration-250 hover:-translate-y-1.5"
              style={{ boxShadow: "0 0 0 rgba(0,0,0,0)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = founder.accent;
                e.currentTarget.style.boxShadow = `6px 6px 0px ${founder.accent}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#E2E8F0";
                e.currentTarget.style.boxShadow = "0 0 0 rgba(0,0,0,0)";
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = founder.accent;
                e.currentTarget.style.boxShadow = `6px 6px 0px ${founder.accent}`;
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "#E2E8F0";
                e.currentTarget.style.boxShadow = "0 0 0 rgba(0,0,0,0)";
              }}
              aria-label={`Buka spotlight ${founder.name}`}
            >
              <div className="flex items-start justify-between gap-4">
                <FounderAvatar
                  name={founder.name}
                  initials={founder.initials}
                  photo={founder.photo}
                  accent={founder.accent}
                  chip={founder.chip}
                />
                <span
                  className="inline-flex rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]"
                  style={{ backgroundColor: founder.chip, color: founder.accent }}
                >
                  {founder.focus.split(" & ")[0]}
                </span>
              </div>

              <div className="mt-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                  {founder.role}
                </p>
                <h3 className="mt-2 font-display text-[1.7rem] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#0F172A]">
                  {founder.name}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.8] text-[#475569]">{founder.tagline}</p>
              </div>

              <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#0F172A]/8 pt-5 sm:flex-row sm:items-center sm:gap-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                  {founder.focus}
                </span>
                <span
                  className="inline-flex items-center gap-2 text-[14px] font-semibold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  style={{ color: founder.accent }}
                >
                  Buka Spotlight
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>

        <p className="mt-8 font-mono text-[12px] leading-6 text-[#64748B]">
          Tip: gunakan tombol panah kiri/kanan di dalam spotlight untuk berpindah pendiri.
        </p>
      </div>

      <FounderSpotlightModal
        founders={FOUNDERS}
        index={activeIndex}
        onClose={close}
        onPrev={prev}
        onNext={next}
      />
    </section>
  );
}

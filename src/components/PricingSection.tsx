"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLenisInstance } from "@/components/SmoothScrollProvider";
import { SERVICE_PACKAGES } from "@/data/packages";

type Props = {
  onSelectPackage: (packageId: string) => void;
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

function CheckIcon() {
  return (
    <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#ECFDF5] text-[#0F766E] ring-1 ring-[#99F6E4]/70">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m5 12 4 4 10-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function PricingSection({ onSelectPackage }: Props) {
  const { lenis } = useLenisInstance();
  const [picked, setPicked] = useState<string | null>(null);

  useEffect(() => {
    if (!picked) return;
    const t = window.setTimeout(() => setPicked(null), 1400);
    return () => window.clearTimeout(t);
  }, [picked]);

  const handlePick = (packageId: string) => {
    setPicked(packageId);
    onSelectPackage(packageId);

    const scroll = () => {
      if (lenis) {
        lenis.scrollTo("#kontak", { offset: -84, duration: 1.1 });
        return;
      }
      const el = document.querySelector("#kontak");
      if (el instanceof HTMLElement) {
        const top = el.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      } else {
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    window.setTimeout(scroll, 180);
  };

  return (
    <section id="layanan" className="bg-[#F1F5F9]/60 px-5 py-20 sm:px-8 sm:py-28">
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
            Layanan &amp; Investasi
          </p>
          <h2 className="mt-5 font-display text-[2rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-[3rem]">
            Paket jelas dari awal, <span className="marker-highlight">tanpa biaya kejutan</span>.
          </h2>
          <p className="mt-5 max-w-2xl text-[16px] leading-[1.9] text-[#475569] sm:text-[18px]">
            Pilih paket yang paling pas dengan tahap bisnis Anda saat ini—mulai dari halaman pengenalan ringkas hingga website kustom dan perawatan bulanan.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
        >
          {SERVICE_PACKAGES.map((pkg) => {
            const isFeatured = Boolean(pkg.featured);
            const isPicked = picked === pkg.id;
            return (
              <motion.article
                key={pkg.id}
                variants={item}
                className={[
                  "relative flex h-full flex-col p-6 sm:p-7",
                  isFeatured
                    ? "rounded-[24px] border-2 border-[#0F172A] bg-white shadow-[4px_4px_0px_#2563EB] sm:shadow-[6px_6px_0px_#2563EB]"
                    : "tactile-card",
                ].join(" ")}
              >
                {isFeatured ? (
                  <motion.span
                    className="absolute -top-3 left-6 inline-flex rounded-full bg-[#FACC15] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#0F172A] ring-1 ring-[#0F172A]/10 shadow-sm"
                    animate={{ y: [0, -3, 0], rotate: [0, -1.5, 1.5, 0] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    Paling Direkomendasikan
                  </motion.span>
                ) : (
                  <span className="inline-flex w-fit rounded-full bg-[#F1F5F9] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#475569] ring-1 ring-[#0F172A]/8">
                    {pkg.badge}
                  </span>
                )}

                <div className={isFeatured ? "mt-4" : "mt-5"}>
                  <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                    {pkg.name}
                  </p>
                  <div className="mt-3 flex items-end gap-2">
                    <p className="font-mono text-[2rem] font-bold leading-none tracking-[-0.03em] text-[#0F172A]">
                      {pkg.price}
                    </p>
                  </div>
                  <p className="mt-2 text-[13px] font-medium text-[#475569]">
                    {pkg.billing} <span className="text-[#94A3B8]">•</span> {pkg.estimate}
                  </p>
                </div>

                <p className="mt-5 text-[15px] leading-[1.8] text-[#475569]">{pkg.description}</p>

                <ul className="mt-6 flex-1 space-y-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-[14px] leading-7 text-[#334155]">
                      <CheckIcon />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handlePick(pkg.id)}
                  className={[
                    "mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3.5 text-[14px] font-semibold transition-all duration-200",
                    isFeatured
                      ? "bg-[#2563EB] text-white shadow-[0_10px_20px_rgba(37,99,235,0.22)] hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                      : "border-[1.5px] border-[#0F172A] bg-white text-[#0F172A] hover:-translate-y-0.5 hover:bg-[#FAF9F5]",
                    isPicked ? "scale-[0.98]" : "",
                  ].join(" ")}
                  aria-label={`Pilih ${pkg.name}`}
                >
                  {isPicked ? "Dipilih ✓" : `Pilih ${pkg.name}`}
                </button>
              </motion.article>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 rounded-2xl border border-[#0F172A]/15 bg-[#FEF9E7] p-5 sm:p-6"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#FACC15] text-[#0F172A]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 8v5l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </span>
            <p className="text-[14px] leading-[1.85] text-[#475569] sm:text-[15px]">
              <span className="font-semibold text-[#0F172A]">Catatan transparansi: </span>
              Biaya pendaftaran domain (.com / .id) dan hosting dapat menggunakan akun milik Anda sendiri atau kami bantu siapkan sesuai tarif penyedia resmi tanpa mark-up. Butuh kombinasi khusus? Sebutkan di kolom pesan.
            </p>
          </div>
        </motion.div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#2563EB]/15 bg-[#EFF6FF] p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <p className="text-[15px] font-semibold text-[#0F172A]">Mau rakit fitur sendiri?</p>
            <p className="mt-1 text-[14px] leading-7 text-[#475569]">Gunakan kalkulator estimasi untuk pilih komponen yang kamu butuhkan dan lihat perkiraan biayanya langsung.</p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (lenis) { lenis.scrollTo("#estimasi", { offset: -84, duration: 1.1 }); return; }
              const el = document.querySelector("#estimasi");
              if (el instanceof HTMLElement) {
                const top = el.getBoundingClientRect().top + window.scrollY - 84;
                window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
              } else {
                el?.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#0F172A] px-5 py-3 text-[14px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E293B]"
          >
            Buka Kalkulator Estimasi
          </button>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Product = {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  deliverables: string[];
  accent: string;
  accentSoft: string;
};

const PRODUCTS: Product[] = [
  {
    id: "umkm-kuliner",
    title: "Rasa Lokal",
    category: "Landing Page UMKM",
    tagline: "Halaman promosi yang bikin menu terasa menggoda sejak layar pertama.",
    description:
      "Website satu halaman untuk bisnis kuliner UMKM yang fokus pada cerita brand, foto produk, dan ajakan order yang jelas. Dibuat ringan agar cepat dibuka di HP pelanggan.",
    highlights: ["Hero menu dengan CTA WhatsApp", "Galeri produk responsif", "Struktur copy yang mudah di-scan"],
    deliverables: ["1 halaman landing", "Tombol order WhatsApp", "Optimasi mobile"],
    accent: "#D97706",
    accentSoft: "#FEF3C7",
  },
  {
    id: "company-profile",
    title: "Bumi Struktur",
    category: "Company Profile",
    tagline: "Profil perusahaan yang tampil kredibel untuk klien dan mitra baru.",
    description:
      "Website company profile untuk jasa konstruksi dengan struktur informasi yang rapi: layanan, portofolio proyek, dan kontak. Desainnya tegas tapi tetap hangat dan mudah dipercaya.",
    highlights: ["Halaman layanan & proyek", "Alur kontak yang jelas", "Tampilan profesional di desktop & mobile"],
    deliverables: ["Multi-section profile", "Showcase proyek", "Form & CTA kontak"],
    accent: "#2563EB",
    accentSoft: "#DBEAFE",
  },
  {
    id: "booking-layanan",
    title: "Sehat Terjadwal",
    category: "Website Booking Layanan",
    tagline: "Alur booking sederhana yang membantu pelanggan ambil jadwal tanpa bingung.",
    description:
      "Website layanan dengan fokus pada alur pemesanan yang mudah dipahami. Informasi layanan, jadwal, dan tombol aksi disusun supaya pengunjung langsung tahu langkah berikutnya.",
    highlights: ["Alur booking step-by-step", "Daftar layanan yang jelas", "Pengingat CTA di tiap bagian"],
    deliverables: ["Halaman layanan", "Integrasi WhatsApp booking", "Layout ramah mobile"],
    accent: "#0F766E",
    accentSoft: "#CCFBF1",
  },
  {
    id: "katalog-produk",
    title: "Katalog Niaga",
    category: "Katalog Produk",
    tagline: "Katalog online rapi untuk menampilkan produk tanpa bikin pengunjung pusing.",
    description:
      "Website katalog untuk menampilkan koleksi produk dengan kategori yang rapi dan detail singkat. Cocok untuk bisnis yang ingin tampil online dulu sebelum masuk ke sistem toko yang lebih kompleks.",
    highlights: ["Kategori produk terstruktur", "Kartu produk yang konsisten", "CTA tanya stok cepat"],
    deliverables: ["Halaman katalog", "Detail produk ringkas", "Akses cepat ke kontak"],
    accent: "#7C3AED",
    accentSoft: "#EDE9FE",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

function MiniPreview({ product, active }: { product: Product; active: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#0F172A]/10 bg-[#FAF9F5] p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="h-[3px] w-5 rounded-full" style={{ backgroundColor: product.accent }} />
          <span className="h-[3px] w-3 rounded-full bg-[#CBD5E1]" />
          <span className="h-[3px] w-2 rounded-full bg-[#E2E8F0]" />
        </div>
        <motion.span
          className="rounded-full px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.08em] text-[#0F172A]"
          style={{ backgroundColor: product.accentSoft }}
          animate={active ? { y: [0, -2, 0] } : { y: 0 }}
          transition={{ duration: 1.8, repeat: active ? Infinity : 0, ease: "easeInOut" }}
        >
          preview
        </motion.span>
      </div>

      <div className="mt-4 space-y-3">
        <div className="rounded-xl border border-[#0F172A]/10 bg-white p-3">
          <motion.div
            className="h-2.5 rounded-full"
            style={{ backgroundColor: product.accent, width: "58%" }}
            animate={active ? { width: ["40%", "62%", "58%"] } : { width: "58%" }}
            transition={{ duration: 2.2, repeat: active ? Infinity : 0, ease: "easeInOut" }}
          />
          <div className="mt-3 space-y-2">
            <div className="h-2 w-full rounded-full bg-[#E2E8F0]" />
            <div className="h-2 w-[82%] rounded-full bg-[#E2E8F0]" />
          </div>
          <motion.div
            className="mt-3 inline-flex h-7 items-center rounded-full px-3 font-mono text-[9px] font-bold uppercase tracking-[0.06em] text-white"
            style={{ backgroundColor: product.accent }}
            animate={active ? { scale: [1, 1.04, 1] } : { scale: 1 }}
            transition={{ duration: 1.6, repeat: active ? Infinity : 0, ease: "easeInOut" }}
          >
            aksi utama
          </motion.div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="rounded-lg border border-[#0F172A]/8 bg-white p-2"
              animate={active ? { y: [0, -4, 0] } : { y: 0 }}
              transition={{ duration: 1.8, delay: i * 0.18, repeat: active ? Infinity : 0, ease: "easeInOut" }}
            >
              <div className="h-8 rounded-md" style={{ backgroundColor: i === 0 ? product.accentSoft : "#F1F5F9" }} />
              <div className="mt-2 h-1.5 w-full rounded-full bg-[#E2E8F0]" />
              <div className="mt-1 h-1.5 w-2/3 rounded-full bg-[#E2E8F0]" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProductsShowcase() {
  const [activeId, setActiveId] = useState<string>(PRODUCTS[0].id);
  const active = PRODUCTS.find((p) => p.id === activeId) ?? PRODUCTS[0];

  return (
    <section id="hasil-karya" className="relative overflow-hidden bg-[#FAF9F5] px-5 py-20 sm:px-8 sm:py-28">
      {/* animated background accents */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.div
          className="absolute -left-10 top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.14)_0%,transparent_70%)] blur-xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[8%] top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.20)_0%,transparent_70%)] blur-xl"
          animate={{ x: [0, -24, 0], y: [0, 24, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 left-1/3 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(15,118,110,0.12)_0%,transparent_72%)] blur-xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl">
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
              animate={{ scaleX: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ originX: 0 }}
            />
            Hasil Karya
          </p>
          <h2 className="mt-5 font-display text-[2rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-[3rem]">
            Produk yang kami bangun, <span className="marker-highlight">nyata</span> dan bisa dipakai.
          </h2>
          <p className="mt-5 max-w-2xl text-[16px] leading-[1.9] text-[#475569] sm:text-[18px]">
            Beberapa contoh arah produk yang kami kerjakan. Klik judulnya untuk melihat detail, fokus fitur, dan hasil yang ingin dicapai.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
          {/* Left: clickable titles */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-4"
          >
            {PRODUCTS.map((product, index) => {
              const isActive = product.id === activeId;
              return (
                <motion.button
                  key={product.id}
                  variants={item}
                  type="button"
                  onClick={() => setActiveId(product.id)}
                  className={[
                    "group relative w-full overflow-hidden rounded-[22px] border-[1.5px] p-5 text-left transition-all duration-300 sm:p-6",
                    isActive
                      ? "border-[#0F172A] bg-white shadow-[5px_5px_0px_#0F172A]"
                      : "border-[#E2E8F0] bg-white/80 hover:-translate-y-1 hover:border-[#0F172A]/50 hover:shadow-[0_10px_24px_rgba(15,23,42,0.06)]",
                  ].join(" ")}
                  aria-pressed={isActive}
                  aria-controls={`product-detail-${product.id}`}
                >
                  <motion.span
                    className="absolute left-0 top-0 h-full w-1.5 rounded-r-full"
                    style={{ backgroundColor: product.accent }}
                    initial={false}
                    animate={{ opacity: isActive ? 1 : 0, scaleY: isActive ? 1 : 0.4 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                  />
                  <div className="flex items-start justify-between gap-4 pl-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="inline-flex rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]"
                          style={{ backgroundColor: product.accentSoft, color: "#0F172A" }}
                        >
                          {product.category}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-[#94A3B8]">0{index + 1}</span>
                      </div>
                      <h3 className="mt-3 font-display text-[1.25rem] font-bold leading-[1.2] tracking-[-0.02em] text-[#0F172A] sm:text-[1.45rem]">
                        {product.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-7 text-[#475569]">{product.tagline}</p>
                    </div>

                    <motion.span
                      className="mt-1 inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-[#0F172A]/10 bg-[#FAF9F5] text-[#0F172A]"
                      animate={isActive ? { rotate: 45, backgroundColor: product.accentSoft } : { rotate: 0, backgroundColor: "#FAF9F5" }}
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </motion.span>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Right: detail panel */}
          <div className="lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                id={`product-detail-${active.id}`}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[28px] border-[1.5px] border-[#0F172A] bg-white p-6 shadow-[6px_6px_0px_#0F172A] sm:p-7"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                      Detail Produk
                    </p>
                    <h3 className="mt-3 font-display text-[1.7rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0F172A] sm:text-[2rem]">
                      {active.title}
                    </h3>
                  </div>
                  <motion.div
                    className="self-start rounded-full px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#0F172A]"
                    style={{ backgroundColor: active.accentSoft }}
                    animate={{ rotate: [0, -2, 2, 0] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  >
                    {active.category}
                  </motion.div>
                </div>

                <p className="mt-5 text-[15px] leading-[1.9] text-[#475569] sm:text-[16px]">
                  {active.description}
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F172A]">
                      Fokus Fitur
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {active.highlights.map((point, i) => (
                        <motion.li
                          key={point}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.28, delay: i * 0.08 }}
                          className="flex items-start gap-3 text-[14px] leading-7 text-[#334155]"
                        >
                          <motion.span
                            className="mt-[10px] inline-block h-[2px] w-4 flex-none rounded-full"
                            style={{ backgroundColor: active.accent }}
                            animate={{ scaleX: [1, 1.5, 1] }}
                            transition={{ duration: 1.6, delay: i * 0.15, repeat: Infinity, ease: "easeInOut" }}
                          />
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <MiniPreview product={active} active={true} />
                </div>

                <div className="mt-6 border-t border-[#E2E8F0] pt-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F172A]">
                    Yang Dikerjakan
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {active.deliverables.map((d, i) => (
                      <motion.span
                        key={d}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: 0.1 + i * 0.07 }}
                        className="inline-flex rounded-full border border-[#0F172A]/10 bg-[#FAF9F5] px-3 py-1.5 text-[12px] font-medium text-[#334155]"
                      >
                        {d}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

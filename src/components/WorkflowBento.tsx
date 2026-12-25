"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const STEPS = [
  {
    no: "01",
    title: "Obrolan Singkat & Ruang Lingkup",
    desc: "Kami dengarkan tujuan bisnis Anda, lalu merapikan kebutuhan jadi ruang lingkup yang jelas dan realistis.",
  },
  {
    no: "02",
    title: "Eksplorasi Visual & Prototipe",
    desc: "Arah visual dan struktur halaman dirancang lebih dulu agar keputusan lebih cepat sebelum masuk pengembangan.",
  },
  {
    no: "03",
    title: "Pengembangan Bersih & Responsif",
    desc: "Website dibangun dengan kode rapi, performa cepat, dan tampilan adaptif di semua ukuran layar.",
  },
  {
    no: "04",
    title: "Peluncuran & Perawatan Berkelanjutan",
    desc: "Setelah live, kami tetap siap bantu update, perbaikan, dan perawatan rutin agar website tetap aman.",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function DaylightStudioFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#FAF9F5]">
      {/* morning window light */}
      <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.45)_0%,rgba(250,204,21,0.12)_35%,transparent_70%)]" />
      <div className="absolute left-10 top-8 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.10)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(15,23,42,0.05)_1px,transparent_0)] [background-size:22px_22px]" />

      <svg viewBox="0 0 920 420" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="sunBeam" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="screenGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* room frame */}
        <rect x="0" y="320" width="920" height="100" fill="#F1F5F9" />
        <line x1="0" y1="320" x2="920" y2="320" stroke="#CBD5E1" strokeWidth="2" />

        {/* window */}
        <g transform="translate(640,40)">
          <rect x="0" y="0" width="210" height="170" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <line x1="105" y1="0" x2="105" y2="170" stroke="#0F172A" strokeWidth="2" />
          <line x1="0" y1="85" x2="210" y2="85" stroke="#0F172A" strokeWidth="2" />
          <rect x="10" y="10" width="85" height="65" rx="4" fill="#FEF9E7" />
          <rect x="115" y="10" width="85" height="65" rx="4" fill="#EFF6FF" />
          <rect x="10" y="95" width="85" height="65" rx="4" fill="#F8FAFC" />
          <rect x="115" y="95" width="85" height="65" rx="4" fill="#F0FDFA" />
          <circle cx="52" cy="42" r="14" fill="#FACC15" opacity="0.8" />
          <path d="M115 150 L210 95 L210 170 L145 170 Z" fill="url(#sunBeam)" />
        </g>
        {/* sun beam on floor */}
        <path d="M640 210 L850 210 L920 360 L700 360 Z" fill="url(#sunBeam)" opacity="0.7" />

        {/* desk */}
        <rect x="90" y="250" width="500" height="18" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="130" y="268" width="14" height="70" rx="4" fill="#94A3B8" />
        <rect x="536" y="268" width="14" height="70" rx="4" fill="#94A3B8" />

        {/* monitor left */}
        <g transform="translate(150,150)">
          <rect x="0" y="0" width="150" height="95" rx="8" fill="url(#screenGlow)" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="62" y="95" width="26" height="16" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2" />
          <rect x="45" y="111" width="60" height="6" rx="3" fill="#94A3B8" />
          {/* code lines */}
          <rect x="14" y="16" width="52" height="5" rx="2.5" fill="#2563EB" opacity="0.7" />
          <rect x="14" y="28" width="86" height="5" rx="2.5" fill="#CBD5E1" />
          <rect x="22" y="40" width="70" height="5" rx="2.5" fill="#0F766E" opacity="0.6" />
          <rect x="22" y="52" width="54" height="5" rx="2.5" fill="#CBD5E1" />
          <rect x="14" y="64" width="40" height="5" rx="2.5" fill="#FACC15" opacity="0.9" />
          <rect x="14" y="78" width="96" height="4" rx="2" fill="#E2E8F0" />
        </g>

        {/* monitor right */}
        <g transform="translate(350,140)">
          <rect x="0" y="0" width="170" height="105" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          <rect x="72" y="105" width="26" height="16" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2" />
          <rect x="55" y="121" width="60" height="6" rx="3" fill="#94A3B8" />
          {/* UI blocks */}
          <rect x="12" y="12" width="146" height="20" rx="4" fill="#F1F5F9" />
          <circle cx="24" cy="22" r="4" fill="#2563EB" />
          <rect x="34" y="19" width="28" height="6" rx="3" fill="#CBD5E1" />
          <rect x="12" y="40" width="68" height="50" rx="6" fill="#FEF9E7" stroke="#FDE68A" />
          <rect x="20" y="48" width="28" height="4" rx="2" fill="#D97706" opacity="0.7" />
          <rect x="20" y="58" width="50" height="4" rx="2" fill="#E2E8F0" />
          <rect x="20" y="66" width="42" height="4" rx="2" fill="#E2E8F0" />
          <rect x="20" y="78" width="26" height="8" rx="4" fill="#2563EB" />
          <rect x="88" y="40" width="70" height="22" rx="5" fill="#F0FDFA" stroke="#99F6E4" />
          <rect x="88" y="68" width="70" height="22" rx="5" fill="#EFF6FF" stroke="#BFDBFE" />
          <rect x="96" y="48" width="34" height="4" rx="2" fill="#0F766E" opacity="0.7" />
          <rect x="96" y="76" width="30" height="4" rx="2" fill="#2563EB" opacity="0.7" />
        </g>

        {/* silhouette team */}
        <g transform="translate(220,190)" opacity="0.9">
          {/* person 1 */}
          <circle cx="0" cy="0" r="16" fill="#0EA5E9" opacity="0.18" stroke="#0EA5E9" strokeWidth="2" />
          <path d="M-18 58c0-16 8-26 18-26s18 10 18 26" fill="#0EA5E9" opacity="0.18" stroke="#0EA5E9" strokeWidth="2" />
          <rect x="-26" y="58" width="52" height="10" rx="4" fill="#0F172A" opacity="0.08" />
        </g>
        <g transform="translate(430,182)" opacity="0.9">
          {/* person 2 */}
          <circle cx="0" cy="0" r="16" fill="#14B8A6" opacity="0.18" stroke="#14B8A6" strokeWidth="2" />
          <path d="M-18 58c0-16 8-26 18-26s18 10 18 26" fill="#14B8A6" opacity="0.18" stroke="#14B8A6" strokeWidth="2" />
        </g>
        <g transform="translate(560,210)" opacity="0.9">
          {/* person 3 */}
          <circle cx="0" cy="0" r="15" fill="#6366F1" opacity="0.18" stroke="#6366F1" strokeWidth="2" />
          <path d="M-17 54c0-15 8-24 17-24s17 9 17 24" fill="#6366F1" opacity="0.18" stroke="#6366F1" strokeWidth="2" />
        </g>

        {/* sticky notes */}
        <g transform="translate(120,90)">
          <rect x="0" y="0" width="54" height="54" rx="3" fill="#FEF08A" stroke="#EAB308" strokeWidth="1.5" />
          <path d="M10 18h28M10 28h20" stroke="#A16207" strokeWidth="2" strokeLinecap="round" />
        </g>
        <g transform="translate(184,105) rotate(6)">
          <rect x="0" y="0" width="50" height="50" rx="3" fill="#BFDBFE" stroke="#60A5FA" strokeWidth="1.5" />
          <path d="M10 16h24M10 26h16" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* floating progress UI */}
        <g>
          <rect x="640" y="250" width="180" height="86" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <text x="658" y="275" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill="#0F172A">Sprint Minggu Ini</text>
          <rect x="658" y="286" width="144" height="8" rx="4" fill="#E2E8F0" />
          <rect x="658" y="286" width="96" height="8" rx="4" fill="#2563EB">
            <animate attributeName="width" values="72;110;96" dur="4s" repeatCount="indefinite" />
          </rect>
          <rect x="658" y="304" width="144" height="8" rx="4" fill="#E2E8F0" />
          <rect x="658" y="304" width="124" height="8" rx="4" fill="#0F766E">
            <animate attributeName="width" values="90;128;124" dur="5s" repeatCount="indefinite" />
          </rect>
          <circle cx="802" cy="272" r="4" fill="#22C55E">
            <animate attributeName="opacity" values="1;0.3;1" dur="1.8s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* small spark */}
        <g transform="translate(560,120)">
          <circle cx="0" cy="0" r="10" fill="#FACC15" opacity="0.25">
            <animate attributeName="r" values="8;14;8" dur="2.6s" repeatCount="indefinite" />
          </circle>
          <path d="M0-10 L2-3 L9-2 L3 2 L5 9 L0 4 L-5 9 L-3 2 L-9-2 L-2-3 Z" fill="#FACC15" stroke="#D97706" strokeWidth="1">
            <animateTransform attributeName="transform" type="rotate" values="0 0 0;12 0 0;0 0 0" dur="3s" repeatCount="indefinite" />
          </path>
        </g>
      </svg>

      {/* subtle caption */}
      <div className="absolute right-4 top-4 hidden rounded-full bg-white/80 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#64748B] ring-1 ring-[#0F172A]/10 backdrop-blur lg:inline-flex">
        Daylight studio snapshot
      </div>
    </div>
  );
}

export function WorkflowBento() {
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const el = mediaRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        setInView(visible);
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (inView && !videoFailed) {
      // set sources only when in view
      if (!video.dataset.loaded) {
        video.dataset.loaded = "true";
        // sources are in DOM; calling load() picks them up
        video.load();
      }
      void video.play().catch(() => {
        // autoplay might be blocked or file missing; fallback remains visible
      });
    } else {
      video.pause();
    }
  }, [inView, videoFailed]);

  return (
    <section id="cara-kerja" className="bg-[#FAF9F5] px-5 py-20 sm:px-8 sm:py-28">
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
            Kenapa Merintis Bersama Kami
          </p>
          <h2 className="mt-5 font-display text-[2rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-[3rem]">
            Kecil secara struktur, <span className="marker-highlight">total</span> dalam pengerjaan.
          </h2>
          <p className="mt-5 max-w-2xl text-[16px] leading-[1.9] text-[#475569] sm:text-[18px]">
            Sebagai perusahaan yang sedang bertumbuh, setiap website yang kami bangun adalah reputasi kami. Tidak ada birokrasi berlapis—ide Anda langsung diterjemahkan oleh orang yang menulis kode dan merancang tampilannya.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {STEPS.map((step) => (
            <motion.article
              key={step.no}
              variants={item}
              className="tactile-card group relative min-h-[210px] p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <motion.span
                  className="inline-flex rounded-full bg-[#FEF9E7] px-3 py-1 font-mono text-[12px] font-semibold tracking-[0.08em] text-[#92400E] ring-1 ring-[#FACC15]/40"
                  whileHover={{ scale: 1.08, rotate: -2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                >
                  {step.no}
                </motion.span>
                <motion.span
                  className="inline-block h-[2px] w-8 rounded-full bg-[#0F172A]/15"
                  animate={{ scaleX: [1, 1.5, 1], backgroundColor: ["rgba(15,23,42,0.15)", "rgba(250,204,21,0.9)", "rgba(15,23,42,0.15)"] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  style={{ originX: 1 }}
                />
              </div>
              <h3 className="mt-6 font-display text-[1.35rem] font-bold leading-[1.2] tracking-[-0.02em] text-[#0F172A]">
                {step.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#475569]">{step.desc}</p>
            </motion.article>
          ))}

          {/* Wide media card */}
          <motion.article
            variants={item}
            className="relative min-h-[360px] overflow-hidden rounded-3xl border-2 border-[#0F172A] bg-[#FAF9F5] sm:min-h-[340px] md:col-span-2 lg:col-span-2"
          >
            <div ref={mediaRef} className="absolute inset-0">
              <DaylightStudioFallback />
              <video
                ref={videoRef}
                className={[
                  "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
                  videoReady && !videoFailed ? "opacity-100" : "opacity-0",
                ].join(" ")}
                autoPlay
                loop
                muted
                playsInline
                preload="none"
                poster=""
                onCanPlay={() => setVideoReady(true)}
                onLoadedData={() => setVideoReady(true)}
                onError={() => {
                  setVideoFailed(true);
                  setVideoReady(false);
                }}
              >
                {/* Sources only meaningful when files exist; fallback stays visible otherwise */}
                <source src="/videos/studio-loop.webm" type="video/webm" />
                <source src="/videos/studio-loop.mp4" type="video/mp4" />
              </video>
              {/* soft overlay for legibility */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#FAF9F5]/35 via-transparent to-[#FAF9F5]/10" />
            </div>

            <div className="pointer-events-none absolute left-4 top-4 z-10 sm:left-5 sm:top-5">
              <motion.span
                className="inline-flex items-center gap-2 rounded-full border border-[#0F172A] bg-white/95 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0F172A] shadow-sm sm:text-[11px]"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <motion.span
                  className="inline-block h-[2px] w-4 rounded-full bg-[#0F766E]"
                  animate={{ scaleX: [1, 1.8, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  style={{ originX: 0 }}
                />
                Suasana Kerja Transparan • Remote-First
              </motion.span>
            </div>

            <div className="pointer-events-none absolute bottom-4 left-4 z-10 right-4 sm:bottom-5 sm:left-5 sm:right-5">
              <motion.div
                className="max-w-sm rounded-2xl border border-[#0F172A]/10 bg-white/88 p-4 backdrop-blur"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-display text-[1.05rem] font-bold text-[#0F172A]">Ritme kerja yang bisa kamu rasakan.</p>
                <p className="mt-1 text-[13px] leading-6 text-[#475569]">
                  Tim kecil, komunikasi langsung, progres nyata—tanpa lapisan birokrasi.
                </p>
              </motion.div>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}

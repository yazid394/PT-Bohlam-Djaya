"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ESTIMATOR_STORAGE_KEY, INITIAL_ESTIMATOR_CONFIG } from "@/data/estimator";
import type { EstimatorComponent, EstimatorConfig } from "@/types/admin";
import { SITE_CONTACT } from "@/data/site";

export type BudgetEstimatePrefill = {
  service: string;
  message: string;
};

type Props = {
  onApply: (prefill: BudgetEstimatePrefill) => void;
};

function formatRupiah(value: number) {
  return "Rp" + (Number.isFinite(value) ? value : 0).toLocaleString("id-ID");
}

function loadConfig(): EstimatorConfig {
  if (typeof window === "undefined") return INITIAL_ESTIMATOR_CONFIG;
  try {
    const raw = window.localStorage.getItem(ESTIMATOR_STORAGE_KEY);
    if (!raw) return INITIAL_ESTIMATOR_CONFIG;
    const parsed = JSON.parse(raw) as EstimatorConfig;
    if (parsed && Array.isArray(parsed.bases) && Array.isArray(parsed.components)) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return INITIAL_ESTIMATOR_CONFIG;
}

function compKey(id: string) {
  return `comp:${id}`;
}

type BasePlainDetail = {
  bestFor: string;
  includes: string[];
};

const BASE_PLAIN_DETAILS: Record<string, BasePlainDetail> = {
  "landing-page": {
    bestFor: "UMKM, promo produk baru, event, atau profil usaha singkat.",
    includes: [
      "1 halaman panjang yang fokus jualan / ajak chat WA",
      "Tampil rapi di HP, tablet, & laptop",
      "Desain sesuai warna & logo brand",
      "Tombol WhatsApp & bantuan rilis online",
    ],
  },
  "company-profile": {
    bestFor: "Perusahaan, studio, klinik, atau bisnis yang butuh tampil lebih meyakinkan.",
    includes: [
      "Hingga 5 halaman (Beranda, Tentang, Layanan, Portofolio, Kontak)",
      "Formulir kontak & tombol WhatsApp terstruktur",
      "Struktur rapi untuk pencarian Google (SEO dasar)",
      "Gratis perawatan ringan 30 hari pertama",
    ],
  },
  "toko-katalog": {
    bestFor: "Brand fashion, kuliner, atau toko yang punya banyak produk untuk dipajang.",
    includes: [
      "Halaman daftar produk + kategori & filter",
      "Halaman detail produk lengkap (foto, harga, varian)",
      "Alur pesan praktis langsung ke WhatsApp",
      "Struktur mudah ditambah produk baru",
    ],
  },
  custom: {
    bestFor: "Bisnis dengan alur kerja khusus, integrasi API, atau fitur unik.",
    includes: [
      "Jumlah halaman & alur fleksibel sesuai kebutuhan",
      "Diskusi langsung dengan 3 pendiri studio",
      "Integrasi sistem/API atau dashboard khusus",
      "Pendampingan & prioritas perawatan lebih lama",
    ],
  },
};

const COMPONENT_PLAIN_DETAILS: Record<string, string> = {
  "extra-page":
    "Menambah jumlah halaman di luar paket awal, misalnya halaman FAQ, Harga, Galeri, atau Testimoni. Atur angkanya sesuai jumlah halaman yang ingin ditambah.",
  blog:
    "Dapat halaman daftar & baca artikel sehingga bisnis bisa berbagi tips, berita, atau edukasi agar lebih dipercaya dan mudah ditemukan lewat Google.",
  copywriting:
    "Kalau bingung merangkai kata-kata di website, tim kami bantu tuliskan judul, penjelasan layanan, dan ajakan klik yang jelas serta enak dibaca.",
  "wa-cta":
    "Tombol WhatsApp melayang di pojok layar dengan pesan otomatis berbeda untuk tiap produk/paket, jadi calon pembeli tidak perlu mengetik dari nol.",
  "form-rfq":
    "Formulir pemesanan atau permintaan penawaran (nama, kontak, pilihan layanan, pesan) lengkap dengan validasi dan notifikasi masuk ke email/admin.",
  booking:
    "Pengunjung bisa memilih tanggal/jam layanan (konsultasi, reservasi tempat, atau jadwal servis) langsung dari website tanpa bolak-balik chat.",
  cms:
    "Dapat halaman admin khusus untuk mengganti teks, foto, harga, atau artikel sendiri secara mudah seperti mengedit dokumen — tanpa perlu ngoding.",
  analytics:
    "Kami pasang alat pantau pengunjung (Google Analytics / Meta Pixel) supaya Anda tahu berapa orang yang datang dan tombol mana yang paling sering diklik.",
  seo:
    "Pengaturan teknis awal agar website lebih ramah Google: judul & deskripsi halaman, sitemap otomatis, dan struktur teks yang rapi.",
  maintenance:
    "Website dirawat rutin setiap bulan: backup data, cek error/kecepatan, perbaikan bug kecil, dan bantuan update konten ringan agar selalu aman.",
};

export function BudgetEstimator({ onApply }: Props) {
  const [config, setConfig] = useState<EstimatorConfig>(INITIAL_ESTIMATOR_CONFIG);
  const [baseId, setBaseId] = useState<string>(INITIAL_ESTIMATOR_CONFIG.bases[0]?.id ?? "");
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [qty, setQty] = useState<Record<string, number>>({});
  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [inspectedCompId, setInspectedCompId] = useState<string | null>(null);
  const [appliedPulse, setAppliedPulse] = useState(false);

  useEffect(() => {
    const cfg = loadConfig();
    setConfig(cfg);
    const firstBase = cfg.bases.find((b) => b.active) ?? cfg.bases[0];
    setBaseId((prev) => (cfg.bases.some((b) => b.id === prev) ? prev : firstBase?.id ?? ""));
    setQty((prev) => {
      const next = { ...prev };
      for (const c of cfg.components) {
        if (next[c.id] === undefined) next[c.id] = c.defaultQty ?? c.minQty ?? 1;
      }
      return next;
    });
  }, []);

  const activeBases = useMemo(() => config.bases.filter((b) => b.active), [config.bases]);
  const activeComponents = useMemo(() => config.components.filter((c) => c.active), [config.components]);

  const base = useMemo(
    () => activeBases.find((b) => b.id === baseId) ?? activeBases[0] ?? null,
    [activeBases, baseId]
  );

  const categories = useMemo(() => {
    const seen = new Set<string>();
    for (const c of activeComponents) {
      seen.add(c.category || "Lainnya");
    }
    return ["Semua", ...Array.from(seen)];
  }, [activeComponents]);

  const visibleComponents = useMemo(() => {
    if (activeCategory === "Semua") return activeComponents;
    return activeComponents.filter((c) => (c.category || "Lainnya") === activeCategory);
  }, [activeComponents, activeCategory]);

  const selectedCount = useMemo(
    () => activeComponents.filter((c) => Boolean(selected[compKey(c.id)])).length,
    [activeComponents, selected]
  );

  const breakdown = useMemo(() => {
    const items: { id?: string; name: string; amount: number; kind: "once" | "monthly"; meta?: string }[] = [];
    if (base) {
      items.push({ name: `Basis: ${base.name}`, amount: base.basePrice, kind: "once" });
    }
    for (const c of activeComponents) {
      const isOn = Boolean(selected[compKey(c.id)]);
      if (!isOn) continue;
      if (c.pricingType === "per_unit") {
        const q = Math.min(c.maxQty ?? 99, Math.max(c.minQty ?? 1, qty[c.id] ?? c.defaultQty ?? 1));
        const amount = c.price * q;
        items.push({
          id: c.id,
          name: c.name,
          amount,
          kind: "once",
          meta: `${q} ${c.unitLabel || "unit"} x ${formatRupiah(c.price)}`,
        });
      } else if (c.pricingType === "monthly") {
        items.push({ id: c.id, name: c.name, amount: c.price, kind: "monthly", meta: "per bulan" });
      } else {
        items.push({ id: c.id, name: c.name, amount: c.price, kind: "once" });
      }
    }
    const totalOnce = items.filter((i) => i.kind === "once").reduce((s, i) => s + i.amount, 0);
    const totalMonthly = items.filter((i) => i.kind === "monthly").reduce((s, i) => s + i.amount, 0);
    return { items, totalOnce, totalMonthly };
  }, [base, activeComponents, selected, qty]);

  const toggle = (id: string) => {
    setInspectedCompId(id);
    setSelected((prev) => ({ ...prev, [compKey(id)]: !prev[compKey(id)] }));
  };

  const baseDetail = base ? BASE_PLAIN_DETAILS[base.id] : undefined;
  const inspectedComp = useMemo(() => {
    if (inspectedCompId) {
      return activeComponents.find((c) => c.id === inspectedCompId) ?? null;
    }
    return null;
  }, [activeComponents, inspectedCompId]);

  const resetComponents = () => {
    setSelected({});
  };

  const setCompQty = (id: string, next: number, comp: EstimatorComponent) => {
    const min = comp.minQty ?? 1;
    const max = comp.maxQty ?? 99;
    const clamped = Math.min(max, Math.max(min, next));
    setInspectedCompId(id);
    setQty((prev) => ({ ...prev, [id]: clamped }));
  };

  const buildMessage = () => {
    const lines: string[] = [];
    lines.push("Halo PT Bohlam Djaya, saya ingin konsultasi berdasarkan estimasi kalkulator:");
    lines.push("");
    lines.push(`Basis: ${base?.name ?? "-"}`);
    lines.push("Komponen dipilih:");
    const selectedItems = breakdown.items.filter((i) => !i.name.startsWith("Basis:"));
    if (selectedItems.length === 0) {
      lines.push("- (belum ada komponen tambahan)");
    } else {
      for (const item of selectedItems) {
        const meta = item.meta ? ` (${item.meta})` : "";
        const suffix = item.kind === "monthly" ? "/bulan" : "";
        lines.push(`- ${item.name}${meta}: ${formatRupiah(item.amount)}${suffix}`);
      }
    }
    lines.push("");
    lines.push(`Estimasi sekali bayar: ${formatRupiah(breakdown.totalOnce)}`);
    if (breakdown.totalMonthly > 0) {
      lines.push(`Estimasi bulanan: ${formatRupiah(breakdown.totalMonthly)}/bulan`);
    }
    lines.push("");
    lines.push("Mohon info rekomendasi & harga finalnya. Terima kasih.");
    return lines.join("\n");
  };

  const handleApply = () => {
    const service = `Estimasi Custom: ${base?.name ?? "Custom"} (${formatRupiah(breakdown.totalOnce)})`;
    onApply({ service, message: buildMessage() });
    setAppliedPulse(true);
    window.setTimeout(() => setAppliedPulse(false), 1200);
  };

  const waHref = `${SITE_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(buildMessage())}`;

  return (
    <section id="estimasi" className="bg-[#FAF9F5] px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
              <span className="inline-block h-[2px] w-6 rounded-full bg-[#2563EB]" aria-hidden="true" />
              Kalkulator Estimasi
            </p>
            <h2 className="mt-2.5 font-display text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0F172A] sm:text-[2.35rem]">
              Rakit kebutuhanmu, <span className="marker-highlight">lihat estimasi budget</span>.
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-6 text-[#475569]">
            Pilih basis proyek lalu ceklis komponen yang dibutuhkan. Semua tampil ringkas dalam satu layar.
          </p>
        </motion.div>

        <div className="mt-7 grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.75fr)] lg:items-start">
          {/* Left: single compact control card */}
          <div className="rounded-[22px] border-[1.5px] border-[#E2E8F0] bg-white p-4 sm:p-5">
            {/* Step 1: Compact 4-column base selector */}
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                1. Pilih Basis Proyek
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {activeBases.map((b) => {
                  const active = b.id === base?.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBaseId(b.id)}
                      title={b.description}
                      aria-pressed={active}
                      className={[
                        "cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-all duration-150",
                        active
                          ? "border-[#0F172A] bg-[#0F172A] text-white shadow-[3px_3px_0px_#2563EB]"
                          : "border-[#E2E8F0] bg-[#FAF9F5] text-[#0F172A] hover:border-[#0F172A]/40 hover:bg-white",
                      ].join(" ")}
                    >
                      <span className="block truncate text-[13px] font-semibold">{b.name}</span>
                      <span
                        className={`mt-1 block font-mono text-[12px] font-bold ${
                          active ? "text-[#FACC15]" : "text-[#2563EB]"
                        }`}
                      >
                        {formatRupiah(b.basePrice)}
                      </span>
                    </button>
                  );
                })}
              </div>
              {base ? (
                <div className="mt-3 rounded-xl border border-[#2563EB]/20 bg-[#EFF6FF]/65 px-3.5 py-2.5">
                  <p className="text-[12px] leading-5 text-[#0F172A]">
                    <span className="font-semibold">{base.name}:</span>{" "}
                    <span className="text-[#334155]">
                      {baseDetail?.bestFor ?? base.description}
                    </span>
                  </p>
                  {baseDetail?.includes?.length ? (
                    <ul className="mt-1.5 grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
                      {baseDetail.includes.map((point) => (
                        <li key={point} className="flex items-start gap-1.5 text-[11.5px] leading-4 text-[#334155]">
                          <span className="mt-[1px] font-bold text-[#0F766E]" aria-hidden="true">✓</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ) : null}
            </div>

            {/* Divider */}
            <div className="my-4 border-t border-[#E2E8F0]" />

            {/* Step 2: Compact 2-column component checklist */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                    2. Tambah Komponen
                  </p>
                  {selectedCount > 0 ? (
                    <span className="rounded-full bg-[#EFF6FF] px-2 py-0.5 font-mono text-[10px] font-bold text-[#2563EB]">
                      {selectedCount} dipilih
                    </span>
                  ) : null}
                </div>

                {selectedCount > 0 ? (
                  <button
                    type="button"
                    onClick={resetComponents}
                    className="cursor-pointer text-[11px] font-semibold text-[#64748B] underline underline-offset-2 hover:text-[#0F172A]"
                  >
                    Reset ceklis
                  </button>
                ) : null}
              </div>

              {/* Compact category pills */}
              {categories.length > 2 ? (
                <div className="mt-2.5 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter kategori komponen">
                  {categories.map((cat) => {
                    const isActive = cat === activeCategory;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(cat)}
                        className={[
                          "cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
                          isActive
                            ? "border-[#0F172A] bg-[#0F172A] text-white"
                            : "border-[#E2E8F0] bg-[#FAF9F5] text-[#475569] hover:border-[#0F172A]/30 hover:text-[#0F172A]",
                        ].join(" ")}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {/* Tight 2-column checklist grid */}
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {visibleComponents.map((c) => {
                  const isOn = Boolean(selected[compKey(c.id)]);
                  const q = qty[c.id] ?? c.defaultQty ?? c.minQty ?? 1;
                  return (
                    <div
                      key={c.id}
                      title={c.description || undefined}
                      className={[
                        "flex min-h-[46px] items-center justify-between gap-2 rounded-xl border px-3 py-2 transition-colors",
                        isOn
                          ? "border-[#2563EB]/45 bg-[#EFF6FF]"
                          : "border-[#E2E8F0] bg-[#FAF9F5] hover:border-[#CBD5E1] hover:bg-white",
                      ].join(" ")}
                    >
                      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={isOn}
                          onChange={() => toggle(c.id)}
                          className="h-4 w-4 shrink-0 cursor-pointer accent-[#2563EB]"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-semibold leading-tight text-[#0F172A]">
                            {c.name}
                          </span>
                          <span className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#2563EB]">
                            {formatRupiah(c.price)}
                            {c.pricingType === "per_unit" ? (
                              <span className="font-sans text-[10px] font-medium text-[#64748B]">
                                /{c.unitLabel || "unit"}
                              </span>
                            ) : null}
                            {c.pricingType === "monthly" ? (
                              <span className="rounded bg-amber-100 px-1.5 py-0 font-sans text-[10px] font-semibold text-amber-800">
                                bln
                              </span>
                            ) : null}
                          </span>
                        </span>
                      </label>

                      {c.pricingType === "per_unit" ? (
                        <div className="inline-flex shrink-0 items-center rounded-full border border-[#CBD5E1] bg-white p-0.5">
                          <button
                            type="button"
                            onClick={() => setCompQty(c.id, q - 1, c)}
                            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[13px] font-semibold text-[#0F172A] hover:bg-[#F1F5F9]"
                            aria-label={`Kurangi ${c.name}`}
                          >
                            −
                          </button>
                          <span className="min-w-[22px] text-center font-mono text-[11px] font-bold text-[#0F172A]">
                            {q}
                          </span>
                          <button
                            type="button"
                            onClick={() => setCompQty(c.id, q + 1, c)}
                            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[13px] font-semibold text-[#0F172A] hover:bg-[#F1F5F9]"
                            aria-label={`Tambah ${c.name}`}
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setInspectedCompId(c.id)}
                          aria-label={`Penjelasan ${c.name}`}
                          title="Lihat penjelasan"
                          className={[
                            "inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border text-[11px] font-bold transition-colors",
                            inspectedCompId === c.id
                              ? "border-[#2563EB] bg-[#2563EB] text-white"
                              : "border-[#CBD5E1] bg-white text-[#64748B] hover:border-[#0F172A] hover:text-[#0F172A]",
                          ].join(" ")}
                        >
                          ?
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {visibleComponents.length === 0 ? (
                <p className="mt-3 text-[13px] text-[#64748B]">
                  Belum ada komponen aktif di kategori ini.
                </p>
              ) : (
                <div
                  aria-live="polite"
                  className="mt-3 rounded-xl border border-[#E2E8F0] bg-[#FAF9F5] px-3.5 py-2.5 text-[12px] leading-5 text-[#334155]"
                >
                  {inspectedComp ? (
                    <p>
                      <span className="font-semibold text-[#0F172A]">{inspectedComp.name}: </span>
                      {COMPONENT_PLAIN_DETAILS[inspectedComp.id] || inspectedComp.description || "Komponen tambahan sesuai kebutuhan proyek."}
                    </p>
                  ) : (
                    <p className="text-[#64748B]">
                      Klik salah satu komponen atau ikon <span className="font-semibold text-[#0F172A]">?</span> untuk melihat penjelasan singkatnya di sini.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: compact summary card */}
          <div className="lg:sticky lg:top-24">
            <div className="rounded-[22px] border-[1.5px] border-[#0F172A] bg-white p-5 shadow-[5px_5px_0px_#0F172A]">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                    Ringkasan Estimasi
                  </p>
                  <h3 className="mt-1 font-display text-[1.35rem] font-extrabold leading-tight tracking-[-0.02em] text-[#0F172A]">
                    {base?.name ?? "Pilih basis"}
                  </h3>
                </div>
                <span className="rounded-full bg-[#F1F5F9] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#475569]">
                  {breakdown.items.length} item
                </span>
              </div>

              <div className="mt-4 max-h-[190px] space-y-2 overflow-y-auto border-t border-[#E2E8F0] pr-1 pt-3">
                {breakdown.items.map((item, idx) => (
                  <div key={`${item.name}-${idx}`} className="flex items-start justify-between gap-3 text-[12.5px]">
                    <span className="min-w-0 text-[#334155]">
                      <span className="block truncate">{item.name}</span>
                      {item.meta ? (
                        <span className="block text-[11px] text-[#64748B]">{item.meta}</span>
                      ) : null}
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5">
                      <span className="font-mono font-semibold text-[#0F172A]">
                        {formatRupiah(item.amount)}
                        {item.kind === "monthly" ? (
                          <span className="font-sans text-[10px] text-[#64748B]">/bln</span>
                        ) : null}
                      </span>
                      {item.id ? (
                        <button
                          type="button"
                          onClick={() => toggle(item.id!)}
                          aria-label={`Hapus ${item.name}`}
                          className="inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-full text-[11px] text-[#94A3B8] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                        >
                          ×
                        </button>
                      ) : null}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 border-t border-[#E2E8F0] pt-3.5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[13px] font-semibold text-[#0F172A]">Sekali bayar</span>
                  <span className="font-mono text-[1.45rem] font-bold tracking-tight text-[#0F172A]">
                    {formatRupiah(breakdown.totalOnce)}
                  </span>
                </div>
                {breakdown.totalMonthly > 0 ? (
                  <div className="mt-1 flex items-baseline justify-between gap-3">
                    <span className="text-[12px] font-medium text-[#475569]">+ Bulanan</span>
                    <span className="font-mono text-[0.95rem] font-bold text-[#2563EB]">
                      {formatRupiah(breakdown.totalMonthly)}/bln
                    </span>
                  </div>
                ) : null}
              </div>

              <p className="mt-3 text-[11.5px] leading-5 text-[#64748B]">
                {config.disclaimer || "Estimasi awal. Harga final ditentukan setelah diskusi kebutuhan."}
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleApply}
                  className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center rounded-full bg-[#2563EB] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.22)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                >
                  {appliedPulse ? "Estimasi diterapkan ✓" : "Terapkan ke Formulir"}
                </button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[#0F766E] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0F766E] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#F0FDFA]"
                >
                  Konsultasi via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

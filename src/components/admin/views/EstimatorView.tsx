"use client";

import { useState } from "react";
import { Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import type { EstimatorBase, EstimatorComponent, EstimatorConfig, EstimatorPricingType } from "@/types/admin";

type Props = {
  isDark: boolean;
  config: EstimatorConfig;
  onUpdateConfig: (config: EstimatorConfig) => void;
  onResetConfig: () => void;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || `item-${Date.now()}`;
}

function formatRp(n: number) {
  return "Rp" + (Number.isFinite(n) ? n : 0).toLocaleString("id-ID");
}

const PRICING_LABEL: Record<EstimatorPricingType, string> = {
  fixed: "Sekali bayar",
  per_unit: "Per unit",
  monthly: "Bulanan",
};

export function EstimatorView({ isDark, config, onUpdateConfig, onResetConfig }: Props) {
  const [draft, setDraft] = useState<EstimatorConfig>(config);
  const [dirty, setDirty] = useState(false);

  // sync when config changes from outside (reset)
  const [lastConfigRef, setLastConfigRef] = useState(config);
  if (config !== lastConfigRef) {
    setLastConfigRef(config);
    setDraft(config);
    setDirty(false);
  }

  const cardClass = isDark ? "border-[#232936] bg-[#11141B]" : "border-[#E2E8F0] bg-white";
  const mutedClass = isDark ? "text-[#94A3B8]" : "text-[#475569]";
  const inputClass = isDark
    ? "border-[#2B3344] bg-[#0B0D12] text-[#F8FAFC] focus:border-[#2563EB]"
    : "border-[#CBD5E1] bg-[#FAF9F5] text-[#0F172A] focus:border-[#2563EB]";
  const labelClass = "block text-xs font-medium";
  const btnSecondary = `inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium ${isDark ? "border-[#2B3344] text-[#CBD5E1] hover:bg-[#1A202C]" : "border-[#CBD5E1] text-[#334155] hover:bg-[#F1F5F9]"}`;

  const commit = (next: EstimatorConfig) => {
    setDraft(next);
    setDirty(true);
  };

  const save = () => {
    // normalize: ensure ids
    const bases = draft.bases.map((b) => ({ ...b, id: b.id || slugify(b.name), basePrice: Number(b.basePrice) || 0 }));
    const components = draft.components.map((c) => ({
      ...c,
      id: c.id || slugify(c.name),
      price: Number(c.price) || 0,
      minQty: c.minQty ?? 1,
      maxQty: c.maxQty ?? 99,
      defaultQty: c.defaultQty ?? 1,
    }));
    const next = { ...draft, bases, components };
    setDraft(next);
    onUpdateConfig(next);
    setDirty(false);
  };

  const updateBase = (id: string, patch: Partial<EstimatorBase>) => {
    commit({ ...draft, bases: draft.bases.map((b) => (b.id === id ? { ...b, ...patch } : b)) });
  };
  const removeBase = (id: string) => {
    commit({ ...draft, bases: draft.bases.filter((b) => b.id !== id) });
  };
  const addBase = () => {
    const id = `base-${Date.now()}`;
    commit({
      ...draft,
      bases: [...draft.bases, { id, name: "Basis Baru", description: "", basePrice: 0, active: true }],
    });
  };

  const updateComp = (id: string, patch: Partial<EstimatorComponent>) => {
    commit({ ...draft, components: draft.components.map((c) => (c.id === id ? { ...c, ...patch } : c)) });
  };
  const removeComp = (id: string) => {
    commit({ ...draft, components: draft.components.filter((c) => c.id !== id) });
  };
  const addComp = () => {
    const id = `comp-${Date.now()}`;
    commit({
      ...draft,
      components: [
        ...draft.components,
        {
          id,
          name: "Komponen Baru",
          category: "Umum",
          description: "",
          pricingType: "fixed",
          price: 0,
          active: true,
          minQty: 1,
          maxQty: 20,
          defaultQty: 1,
          unitLabel: "unit",
        },
      ],
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">Kalkulator Estimasi</h1>
          <p className={`mt-1 text-sm ${mutedClass}`}>
            Kelola basis proyek, komponen/fitur, dan harga untuk kalkulator estimasi budget di website. (Mode demo: tersimpan di sesi lokal.)
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={onResetConfig} className={btnSecondary}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset ke Bawaan
          </button>
          <button
            type="button"
            onClick={save}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            {dirty ? "Simpan Perubahan" : "Tersimpan"}
          </button>
        </div>
      </div>

      {/* Disclaimer */}
      <div className={`rounded-2xl border p-5 ${cardClass}`}>
        <label htmlFor="est-disclaimer" className={labelClass}>Catatan / Disclaimer (tampil di kalkulator)</label>
        <textarea
          id="est-disclaimer"
          value={draft.disclaimer ?? ""}
          onChange={(e) => commit({ ...draft, disclaimer: e.target.value })}
          rows={2}
          className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
        />
      </div>

      {/* Bases */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold">Basis Proyek</h2>
          <button type="button" onClick={addBase} className={btnSecondary}>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Tambah Basis
          </button>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {draft.bases.map((base) => (
            <div key={base.id} className={`rounded-2xl border p-5 ${cardClass}`}>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Nama Basis</label>
                  <input
                    type="text"
                    value={base.name}
                    onChange={(e) => updateBase(base.id, { name: e.target.value })}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
                  />
                </div>
                <div>
                  <label className={labelClass}>Harga Dasar (Rp)</label>
                  <input
                    type="number"
                    min={0}
                    value={base.basePrice}
                    onChange={(e) => updateBase(base.id, { basePrice: Number(e.target.value) || 0 })}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
                  />
                  <p className={`mt-1 text-[11px] ${mutedClass}`}>{formatRp(base.basePrice)}</p>
                </div>
              </div>
              <div className="mt-3">
                <label className={labelClass}>Deskripsi</label>
                <input
                  type="text"
                  value={base.description}
                  onChange={(e) => updateBase(base.id, { description: e.target.value })}
                  className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={base.active}
                    onChange={(e) => updateBase(base.id, { active: e.target.checked })}
                    className="h-4 w-4 accent-[#2563EB]"
                  />
                  Aktif
                </label>
                <button type="button" onClick={() => removeBase(base.id)} className={`inline-flex cursor-pointer items-center gap-1 text-xs ${isDark ? "text-red-400" : "text-red-600"}`}>
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Components */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold">Komponen / Fitur</h2>
            <p className={`mt-0.5 text-xs ${mutedClass}`}>Komponen yang bisa ditambah/kurangi user di kalkulator. Atur harga, tipe (sekali/per unit/bulanan), dan kategori.</p>
          </div>
          <button type="button" onClick={addComp} className={btnSecondary}>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Tambah Komponen
          </button>
        </div>

        <div className="space-y-3">
          {draft.components.map((comp) => (
            <div key={comp.id} className={`rounded-2xl border p-5 ${cardClass}`}>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="lg:col-span-1">
                  <label className={labelClass}>Nama Komponen</label>
                  <input
                    type="text"
                    value={comp.name}
                    onChange={(e) => updateComp(comp.id, { name: e.target.value })}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
                  />
                </div>
                <div>
                  <label className={labelClass}>Kategori</label>
                  <input
                    type="text"
                    value={comp.category}
                    onChange={(e) => updateComp(comp.id, { category: e.target.value })}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
                    placeholder="Contoh: Halaman & Konten"
                  />
                </div>
                <div>
                  <label className={labelClass}>Tipe Harga</label>
                  <select
                    value={comp.pricingType}
                    onChange={(e) => updateComp(comp.id, { pricingType: e.target.value as EstimatorPricingType })}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
                  >
                    <option value="fixed">Sekali bayar</option>
                    <option value="per_unit">Per unit (qty)</option>
                    <option value="monthly">Bulanan</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Harga (Rp){comp.pricingType === "per_unit" ? " / unit" : comp.pricingType === "monthly" ? " / bulan" : ""}</label>
                  <input
                    type="number"
                    min={0}
                    value={comp.price}
                    onChange={(e) => updateComp(comp.id, { price: Number(e.target.value) || 0 })}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
                  />
                  <p className={`mt-1 text-[11px] ${mutedClass}`}>{formatRp(comp.price)} {comp.pricingType === "monthly" ? "/bln" : comp.pricingType === "per_unit" ? `/${comp.unitLabel || "unit"}` : ""}</p>
                </div>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="lg:col-span-2">
                  <label className={labelClass}>Deskripsi (opsional)</label>
                  <input
                    type="text"
                    value={comp.description ?? ""}
                    onChange={(e) => updateComp(comp.id, { description: e.target.value })}
                    className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
                  />
                </div>
                {comp.pricingType === "per_unit" ? (
                  <>
                    <div>
                      <label className={labelClass}>Label Unit</label>
                      <input
                        type="text"
                        value={comp.unitLabel ?? ""}
                        onChange={(e) => updateComp(comp.id, { unitLabel: e.target.value })}
                        className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
                        placeholder="halaman / item"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className={labelClass}>Min</label>
                        <input type="number" min={0} value={comp.minQty ?? 1} onChange={(e) => updateComp(comp.id, { minQty: Number(e.target.value) || 0 })} className={`mt-1 w-full rounded-lg border px-2 py-2 text-sm outline-none ${inputClass}`} />
                      </div>
                      <div>
                        <label className={labelClass}>Max</label>
                        <input type="number" min={1} value={comp.maxQty ?? 20} onChange={(e) => updateComp(comp.id, { maxQty: Number(e.target.value) || 1 })} className={`mt-1 w-full rounded-lg border px-2 py-2 text-sm outline-none ${inputClass}`} />
                      </div>
                      <div>
                        <label className={labelClass}>Default</label>
                        <input type="number" min={0} value={comp.defaultQty ?? 1} onChange={(e) => updateComp(comp.id, { defaultQty: Number(e.target.value) || 0 })} className={`mt-1 w-full rounded-lg border px-2 py-2 text-sm outline-none ${inputClass}`} />
                      </div>
                    </div>
                  </>
                ) : (
                  <div className={`lg:col-span-2 flex items-end pb-2 text-[11px] ${mutedClass}`}>
                    Tipe: {PRICING_LABEL[comp.pricingType]} {comp.pricingType === "monthly" ? "(ditampilkan sebagai biaya bulanan, tidak dijumlah ke total sekali bayar)" : ""}
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={comp.active}
                    onChange={(e) => updateComp(comp.id, { active: e.target.checked })}
                    className="h-4 w-4 accent-[#2563EB]"
                  />
                  Aktif di kalkulator
                </label>
                <button type="button" onClick={() => removeComp(comp.id)} className={`inline-flex cursor-pointer items-center gap-1 text-xs ${isDark ? "text-red-400" : "text-red-600"}`}>
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

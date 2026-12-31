"use client";

import { useState } from "react";
import { RotateCcw, Save } from "lucide-react";
import type { EditablePackage } from "@/types/admin";

type PackagesViewProps = {
  isDark: boolean;
  packages: EditablePackage[];
  onUpdatePackage: (pkg: EditablePackage) => void;
  onResetPackages: () => void;
};

export function PackagesView({
  isDark,
  packages,
  onUpdatePackage,
  onResetPackages,
}: PackagesViewProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<EditablePackage | null>(null);

  const startEdit = (pkg: EditablePackage) => {
    setEditingId(pkg.id);
    setDraft({ ...pkg, features: [...pkg.features] });
  };

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft) return;
    onUpdatePackage(draft);
    setEditingId(null);
    setDraft(null);
  };

  const cardClass = isDark
    ? "border-[#232936] bg-[#11141B]"
    : "border-[#E2E8F0] bg-white";
  const mutedClass = isDark ? "text-[#94A3B8]" : "text-[#475569]";
  const inputClass = isDark
    ? "border-[#2B3344] bg-[#0B0D12] text-[#F8FAFC] focus:border-[#2563EB]"
    : "border-[#CBD5E1] bg-[#FAF9F5] text-[#0F172A] focus:border-[#2563EB]";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">Paket Layanan</h1>
          <p className={`mt-1 text-sm ${mutedClass}`}>
            Kelola daftar paket PT Bohlam Djaya. Perubahan di sini disimpan di workspace lokal.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetPackages}
          className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border px-3.5 text-xs font-medium ${
            isDark ? "border-[#2B3344] text-[#CBD5E1] hover:bg-[#171B24]" : "border-[#CBD5E1] text-[#334155] hover:bg-[#F1F5F9]"
          }`}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset ke Bawaan
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {packages.map((pkg) => {
          const isEditing = editingId === pkg.id && draft;
          return (
            <article key={pkg.id} className={`rounded-2xl border p-5 ${cardClass}`}>
              {isEditing ? (
                <form onSubmit={handleSave} className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`pkg-name-${pkg.id}`} className="block text-xs font-medium">Nama Paket</label>
                      <input
                        id={`pkg-name-${pkg.id}`}
                        type="text"
                        value={draft.name}
                        onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                        className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
                      />
                    </div>
                    <div>
                      <label htmlFor={`pkg-price-${pkg.id}`} className="block text-xs font-medium">Label Harga</label>
                      <input
                        id={`pkg-price-${pkg.id}`}
                        type="text"
                        value={draft.priceLabel}
                        onChange={(e) => {
                          const numeric = Number(e.target.value.replace(/[^\d]/g, "")) || 0;
                          setDraft({ ...draft, priceLabel: e.target.value, priceValue: numeric });
                        }}
                        className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
                      />
                    </div>
                    <div>
                      <label htmlFor={`pkg-billing-${pkg.id}`} className="block text-xs font-medium">Skema Bayar</label>
                      <input
                        id={`pkg-billing-${pkg.id}`}
                        type="text"
                        value={draft.billing}
                        onChange={(e) => setDraft({ ...draft, billing: e.target.value })}
                        className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
                      />
                    </div>
                    <div>
                      <label htmlFor={`pkg-est-${pkg.id}`} className="block text-xs font-medium">Estimasi Pengerjaan</label>
                      <input
                        id={`pkg-est-${pkg.id}`}
                        type="text"
                        value={draft.estimate}
                        onChange={(e) => setDraft({ ...draft, estimate: e.target.value })}
                        className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
                      />
                    </div>
                  </div>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium">
                    <input
                      type="checkbox"
                      checked={draft.active}
                      onChange={(e) => setDraft({ ...draft, active: e.target.checked })}
                      className="h-4 w-4 accent-[#2563EB]"
                    />
                    Aktif ditampilkan di daftar penawaran
                  </label>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setDraft(null);
                      }}
                      className={`min-h-[38px] cursor-pointer rounded-lg border px-3 text-xs font-medium ${
                        isDark ? "border-[#2B3344]" : "border-[#CBD5E1]"
                      }`}
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                    >
                      <Save className="h-3.5 w-3.5" aria-hidden="true" />
                      Simpan
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-display text-lg font-bold">{pkg.name}</h2>
                      <p className={`mt-0.5 text-xs ${mutedClass}`}>
                        {pkg.billing} · Estimasi {pkg.estimate}
                      </p>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        pkg.active
                          ? isDark
                            ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                            : "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : isDark
                            ? "border-[#334155] bg-[#232936] text-[#94A3B8]"
                            : "border-[#CBD5E1] bg-[#F1F5F9] text-[#475569]"
                      }`}
                    >
                      {pkg.active ? "Aktif" : "Nonaktif"}
                    </span>
                  </div>
                  <p className="mt-3 font-mono text-2xl font-bold">{pkg.priceLabel}</p>
                  <ul className={`mt-4 space-y-1.5 text-xs ${mutedClass}`}>
                    {pkg.features.slice(0, 5).map((feature) => (
                      <li key={feature}>• {feature}</li>
                    ))}
                  </ul>
                  <div className={`mt-5 flex justify-end border-t pt-3 ${isDark ? "border-[#232936]" : "border-[#E2E8F0]"}`}>
                    <button
                      type="button"
                      onClick={() => startEdit(pkg)}
                      className={`min-h-[38px] cursor-pointer rounded-lg border px-3.5 text-xs font-medium ${
                        isDark ? "border-[#2B3344] hover:bg-[#1A202C]" : "border-[#CBD5E1] hover:bg-[#F1F5F9]"
                      }`}
                    >
                      Ubah Detail
                    </button>
                  </div>
                </>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

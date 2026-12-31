"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Layers,
  ShieldCheck,
  ShoppingBag,
  Wallet,
} from "lucide-react";
import { formatRupiah } from "@/data/admin-seed";
import type { AdminSectionId, AdminState, PaymentStatus } from "@/types/admin";

type OverviewViewProps = {
  isDark: boolean;
  state: AdminState;
  onNavigate: (section: AdminSectionId) => void;
  onUnlockUser: (username: string) => void;
};

function getPaymentBadgeClass(status: PaymentStatus, isDark: boolean) {
  if (status === "Lunas" || status === "Selesai") {
    return isDark
      ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
      : "bg-emerald-50 text-emerald-700 border-emerald-200";
  }
  if (status === "DP") {
    return isDark
      ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
      : "bg-amber-50 text-amber-700 border-amber-200";
  }
  return isDark
    ? "bg-[#232936] text-[#CBD5E1] border-[#334155]"
    : "bg-[#F1F5F9] text-[#334155] border-[#CBD5E1]";
}

export function OverviewView({
  isDark,
  state,
  onNavigate,
  onUnlockUser,
}: OverviewViewProps) {
  const [unlockInput, setUnlockInput] = useState("");
  const [unlockFeedback, setUnlockFeedback] = useState<string | null>(null);

  const paidOrders = state.orders.filter(
    (order) => order.paymentStatus === "Lunas" || order.paymentStatus === "Selesai"
  );
  const totalPaidRevenue = paidOrders.reduce((sum, order) => sum + order.amount, 0);
  const pendingVerificationCount = state.orders.filter(
    (order) => order.paymentStatus === "Belum Bayar"
  ).length;
  const publishedArticlesCount = state.articles.filter(
    (article) => article.status === "Tayang"
  ).length;
  const draftArticlesCount = state.articles.filter(
    (article) => article.status === "Draft"
  ).length;
  const activeEventsCount = state.events.filter(
    (event) => event.status === "Terjadwal"
  ).length;
  const totalCatalogCount =
    state.packages.length + state.templates.length + state.portfolio.length;

  const blockedUsers = Object.entries(state.securityAttempts).filter(
    ([, record]) => record.blockedUntil && record.blockedUntil > Date.now()
  );

  const recentOrders = [...state.orders].slice(-5).reverse();

  const handleUnlockSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const clean = unlockInput.trim().toLowerCase();
    if (!clean) {
      setUnlockFeedback("Masukkan username terlebih dahulu.");
      return;
    }
    onUnlockUser(clean);
    setUnlockInput("");
    setUnlockFeedback(`Riwayat gagal login & blokir untuk "${clean}" sudah direset.`);
  };

  const cardClass = isDark
    ? "border-[#232936] bg-[#11141B]"
    : "border-[#E2E8F0] bg-white";
  const mutedClass = isDark ? "text-[#94A3B8]" : "text-[#475569]";
  const subtleSurface = isDark ? "bg-[#171B24]" : "bg-[#F8FAFC]";
  const secondaryBtn = isDark
    ? "border-[#2B3344] bg-[#171B24] text-[#F8FAFC] hover:bg-[#232936]"
    : "border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F1F5F9]";

  return (
    <div className="space-y-6">
      {/* Header row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Ringkasan Operasional
          </h1>
          <p className={`mt-1 text-sm ${mutedClass}`}>
            Pantau pesanan, pendapatan terbayar, konten, dan akses kerja tim dari satu tempat.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate("artikel")}
            className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors ${secondaryBtn}`}
          >
            + Tulis Artikel
          </button>
          <button
            type="button"
            onClick={() => onNavigate("pesanan")}
            className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors ${secondaryBtn}`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            Kelola Pesanan
          </button>
        </div>
      </div>

      {/* Security monitor banner */}
      <section
        aria-labelledby="security-heading"
        className={`rounded-2xl border p-5 ${cardClass}`}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/15 text-[#F59E0B]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="security-heading" className="text-sm font-semibold">
                Pengawasan Keamanan Login & Kontrol Blokir
              </h2>
              <p className={`mt-0.5 text-xs leading-5 ${mutedClass}`}>
                Kebijakan Aktif: 3 kali gagal login = otomatis terblokir selama 3 hari (tersimpan di MongoDB).
              </p>
            </div>
          </div>
          <span
            className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
              blockedUsers.length === 0
                ? isDark
                  ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                  : "border-emerald-200 bg-emerald-50 text-emerald-700"
                : isDark
                  ? "border-red-500/30 bg-red-500/15 text-red-300"
                  : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            {blockedUsers.length === 0
              ? "Semua Akun Aman"
              : `${blockedUsers.length} Akun Terblokir`}
          </span>
        </div>

        <form
          onSubmit={handleUnlockSubmit}
          className={`mt-4 flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between ${
            isDark ? "border-[#232936]" : "border-[#E2E8F0]"
          }`}
        >
          <p className={`text-xs ${mutedClass}`}>
            Super Admin dapat mereset riwayat salah login atau membuka blokir akun sewaktu-waktu:
          </p>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <label htmlFor="unlock-username" className="sr-only">
              Username untuk dibuka blokirnya
            </label>
            <input
              id="unlock-username"
              type="text"
              value={unlockInput}
              onChange={(e) => {
                setUnlockInput(e.target.value);
                if (unlockFeedback) setUnlockFeedback(null);
              }}
              placeholder="Username (misal: ops)"
              className={`min-h-[40px] w-full rounded-lg border px-3 text-xs outline-none sm:w-52 ${
                isDark
                  ? "border-[#2B3344] bg-[#0B0D12] text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#2563EB]"
                  : "border-[#CBD5E1] bg-[#FAF9F5] text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB]"
              }`}
            />
            <button
              type="submit"
              className="min-h-[40px] cursor-pointer rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Buka Blokir
            </button>
          </div>
        </form>
        {unlockFeedback && (
          <p className={`mt-2.5 text-xs font-medium ${isDark ? "text-emerald-300" : "text-emerald-700"}`}>
            {unlockFeedback}
          </p>
        )}
      </section>

      {/* KPI cards (computed from local operational state) */}
      <section aria-label="Metrik operasional utama" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className={`rounded-2xl border p-5 ${cardClass}`}>
          <div className="flex items-center justify-between gap-2">
            <p className={`text-xs font-medium ${mutedClass}`}>Total Pendapatan Lunas</p>
            <Wallet className={`h-4 w-4 ${mutedClass}`} aria-hidden="true" />
          </div>
          <p className="mt-3 font-mono text-2xl font-bold tracking-tight tabular-nums">
            {formatRupiah(totalPaidRevenue)}
          </p>
          <p className={`mt-1.5 text-xs ${mutedClass}`}>
            Dari {paidOrders.length} pesanan terbayar
          </p>
        </div>

        <div className={`rounded-2xl border p-5 ${cardClass}`}>
          <div className="flex items-center justify-between gap-2">
            <p className={`text-xs font-medium ${mutedClass}`}>Pesanan Masuk</p>
            <ShoppingBag className={`h-4 w-4 ${mutedClass}`} aria-hidden="true" />
          </div>
          <p className="mt-3 font-mono text-2xl font-bold tracking-tight tabular-nums">
            {state.orders.length}
          </p>
          <p className={`mt-1.5 text-xs ${mutedClass}`}>
            {pendingVerificationCount > 0
              ? `${pendingVerificationCount} menunggu pembayaran`
              : "Tidak ada antrean verifikasi"}
          </p>
        </div>

        <div className={`rounded-2xl border p-5 ${cardClass}`}>
          <div className="flex items-center justify-between gap-2">
            <p className={`text-xs font-medium ${mutedClass}`}>Artikel Tayang</p>
            <FileText className={`h-4 w-4 ${mutedClass}`} aria-hidden="true" />
          </div>
          <p className="mt-3 font-mono text-2xl font-bold tracking-tight tabular-nums">
            {publishedArticlesCount}
          </p>
          <p className={`mt-1.5 text-xs ${mutedClass}`}>
            {draftArticlesCount} draft · {state.articles.length} total
          </p>
        </div>

        <div className={`rounded-2xl border p-5 ${cardClass}`}>
          <div className="flex items-center justify-between gap-2">
            <p className={`text-xs font-medium ${mutedClass}`}>Katalog & Proyek</p>
            <Layers className={`h-4 w-4 ${mutedClass}`} aria-hidden="true" />
          </div>
          <p className="mt-3 font-mono text-2xl font-bold tracking-tight tabular-nums">
            {totalCatalogCount}
          </p>
          <p className={`mt-1.5 text-xs ${mutedClass}`}>
            {state.portfolio.length} portofolio · {activeEventsCount} event aktif
          </p>
        </div>
      </section>

      {/* Recent orders table */}
      <section className={`overflow-hidden rounded-2xl border ${cardClass}`}>
        <div
          className={`flex flex-col gap-2 border-b px-5 py-4 sm:flex-row sm:items-center sm:justify-between ${
            isDark ? "border-[#232936]" : "border-[#E2E8F0]"
          }`}
        >
          <div>
            <h2 className="text-sm font-semibold">Pesanan Terbaru</h2>
            <p className={`text-xs ${mutedClass}`}>
              Ringkasan 5 pesanan terakhir dari MongoDB Atlas.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("pesanan")}
            className={`inline-flex cursor-pointer items-center gap-1 text-xs font-semibold transition-colors ${
              isDark ? "text-[#CBD5E1] hover:text-white" : "text-[#0F172A] hover:text-[#2563EB]"
            }`}
          >
            Semua Pesanan
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {recentOrders.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <p className="text-sm font-medium">Belum ada pesanan masuk.</p>
            <p className={`mt-1 text-xs ${mutedClass}`}>
              Tambahkan pesanan baru dari menu Pesanan untuk mulai melacak pendapatan.
            </p>
            <button
              type="button"
              onClick={() => onNavigate("pesanan")}
              className="mt-4 min-h-[40px] cursor-pointer rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Buka Pesanan
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className={`border-b text-xs ${isDark ? "border-[#232936] text-[#94A3B8]" : "border-[#E2E8F0] text-[#475569]"}`}>
                  <th className="px-5 py-3 font-medium">No. Order</th>
                  <th className="px-5 py-3 font-medium">Pelanggan</th>
                  <th className="px-5 py-3 font-medium">Paket</th>
                  <th className="px-5 py-3 font-medium">Nilai</th>
                  <th className="px-5 py-3 font-medium">Pembayaran</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className={`border-b last:border-b-0 transition-colors ${
                      isDark
                        ? "border-[#232936] hover:bg-[#171B24]"
                        : "border-[#E2E8F0] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <td className="px-5 py-3.5 font-mono text-xs font-medium">
                      {order.orderNumber}
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium">{order.customerName}</p>
                      <p className={`text-xs ${mutedClass}`}>{order.company || "-"}</p>
                    </td>
                    <td className={`px-5 py-3.5 text-xs ${mutedClass}`}>{order.packageName}</td>
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold tabular-nums">
                      {formatRupiah(order.amount)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getPaymentBadgeClass(
                          order.paymentStatus,
                          isDark
                        )}`}
                      >
                        {order.paymentStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Quick jump row */}
      <section className="grid gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => onNavigate("kanban")}
          className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 text-left transition-colors ${cardClass} hover:${subtleSurface}`}
        >
          <div>
            <p className="text-sm font-semibold">Kanban & Timer</p>
            <p className={`mt-0.5 text-xs ${mutedClass}`}>
              {state.tasks.filter((t) => t.status !== "Selesai").length} tugas aktif
            </p>
          </div>
          <ArrowUpRight className={`h-4 w-4 ${mutedClass}`} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate("maintenance")}
          className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 text-left transition-colors ${cardClass} hover:${subtleSurface}`}
        >
          <div>
            <p className="text-sm font-semibold">Maintenance Klien</p>
            <p className={`mt-0.5 text-xs ${mutedClass}`}>
              {state.maintenance.length} website dipantau
            </p>
          </div>
          <ArrowUpRight className={`h-4 w-4 ${mutedClass}`} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate("keuangan")}
          className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 text-left transition-colors ${cardClass} hover:${subtleSurface}`}
        >
          <div>
            <p className="text-sm font-semibold">Rekap Keuangan</p>
            <p className={`mt-0.5 text-xs ${mutedClass}`}>Ekspor CSV tersedia</p>
          </div>
          <ArrowUpRight className={`h-4 w-4 ${mutedClass}`} aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}

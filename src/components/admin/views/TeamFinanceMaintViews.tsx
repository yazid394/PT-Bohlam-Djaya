"use client";

import { useState } from "react";
import Image from "next/image";
import { Download, Plus, Trash2 } from "lucide-react";
import { FOUNDERS } from "@/data/founders";
import { formatMinutes, formatRupiah } from "@/data/admin-seed";
import type { AdminOrder, KanbanTask, MaintenanceSite } from "@/types/admin";

export function TeamView({ isDark, tasks }: { isDark: boolean; tasks: KanbanTask[] }) {
  const cardClass = isDark
    ? "border-[#232936] bg-[#11141B]"
    : "border-[#E2E8F0] bg-white";
  const mutedClass = isDark ? "text-[#94A3B8]" : "text-[#475569]";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">Tim Bohlam Djaya</h1>
        <p className={`mt-1 text-sm ${mutedClass}`}>
          Daftar pendiri aktif beserta beban tugas dan total waktu tercatat dari Kanban.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {FOUNDERS.map((founder) => {
          const memberTasks = tasks.filter((t) => t.assignee === founder.name);
          const activeCount = memberTasks.filter((t) => t.status !== "Selesai").length;
          const totalMins = memberTasks.reduce((sum, t) => sum + t.loggedMinutes, 0);

          return (
            <article key={founder.name} className={`rounded-2xl border p-5 ${cardClass}`}>
              <div className="flex items-center gap-3.5">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#232936]">
                  <Image
                    src={founder.photo}
                    alt={founder.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-display text-base font-bold">{founder.name}</h2>
                  <p className={`truncate text-xs ${mutedClass}`}>{founder.role}</p>
                </div>
              </div>

              <div className={`mt-4 grid grid-cols-2 gap-2 rounded-xl p-3 text-center ${isDark ? "bg-[#171B24]" : "bg-[#FAF9F5]"}`}>
                <div>
                  <p className="font-mono text-lg font-bold">{activeCount}</p>
                  <p className={`text-[11px] ${mutedClass}`}>Tugas Aktif</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-bold">{formatMinutes(totalMins)}</p>
                  <p className={`text-[11px] ${mutedClass}`}>Durasi Kerja</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {founder.skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-md px-2 py-1 text-[11px] font-medium ${
                      isDark ? "bg-[#232936] text-[#CBD5E1]" : "bg-[#F1F5F9] text-[#334155]"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function FinanceView({ isDark, orders }: { isDark: boolean; orders: AdminOrder[] }) {
  const cardClass = isDark
    ? "border-[#232936] bg-[#11141B]"
    : "border-[#E2E8F0] bg-white";
  const mutedClass = isDark ? "text-[#94A3B8]" : "text-[#475569]";

  const totalPaid = orders
    .filter((o) => o.paymentStatus === "Lunas" || o.paymentStatus === "Selesai")
    .reduce((sum, o) => sum + o.amount, 0);
  const totalDp = orders
    .filter((o) => o.paymentStatus === "DP")
    .reduce((sum, o) => sum + o.amount, 0);
  const totalUnpaid = orders
    .filter((o) => o.paymentStatus === "Belum Bayar")
    .reduce((sum, o) => sum + o.amount, 0);

  const handleExportCsv = () => {
    const header = ["No Order", "Tanggal", "Pelanggan", "Usaha", "Paket", "Nilai", "Status"];
    const rows = orders.map((o) => [
      o.orderNumber,
      o.createdAt,
      `"${o.customerName.replace(/"/g, '""')}"`,
      `"${o.company.replace(/"/g, '""')}"`,
      `"${o.packageName.replace(/"/g, '""')}"`,
      String(o.amount),
      o.paymentStatus,
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `rekap-keuangan-bohlam-djaya-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">Keuangan & Invoice</h1>
          <p className={`mt-1 text-sm ${mutedClass}`}>
            Ringkasan arus kas yang dihitung otomatis dari daftar pesanan lokal.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Ekspor CSV
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className={`rounded-2xl border p-5 ${cardClass}`}>
          <p className={`text-xs font-medium ${mutedClass}`}>Pendapatan Lunas</p>
          <p className="mt-2 font-mono text-2xl font-bold text-emerald-500 tabular-nums">
            {formatRupiah(totalPaid)}
          </p>
        </div>
        <div className={`rounded-2xl border p-5 ${cardClass}`}>
          <p className={`text-xs font-medium ${mutedClass}`}>Nilai Proyek DP</p>
          <p className="mt-2 font-mono text-2xl font-bold text-amber-500 tabular-nums">
            {formatRupiah(totalDp)}
          </p>
        </div>
        <div className={`rounded-2xl border p-5 ${cardClass}`}>
          <p className={`text-xs font-medium ${mutedClass}`}>Belum Dibayar</p>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums">
            {formatRupiah(totalUnpaid)}
          </p>
        </div>
      </div>

      <div className={`overflow-hidden rounded-2xl border ${cardClass}`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className={`border-b text-xs ${isDark ? "border-[#232936] text-[#94A3B8]" : "border-[#E2E8F0] text-[#475569]"}`}>
                <th className="px-5 py-3 font-medium">No. Order</th>
                <th className="px-5 py-3 font-medium">Tanggal</th>
                <th className="px-5 py-3 font-medium">Pelanggan</th>
                <th className="px-5 py-3 font-medium">Nilai</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className={`border-b last:border-b-0 ${isDark ? "border-[#232936]" : "border-[#E2E8F0]"}`}>
                  <td className="px-5 py-3.5 font-mono text-xs">{order.orderNumber}</td>
                  <td className={`px-5 py-3.5 font-mono text-xs ${mutedClass}`}>{order.createdAt}</td>
                  <td className="px-5 py-3.5 text-sm">{order.customerName}</td>
                  <td className="px-5 py-3.5 font-mono text-xs font-semibold tabular-nums">{formatRupiah(order.amount)}</td>
                  <td className="px-5 py-3.5 text-xs font-semibold">{order.paymentStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function MaintenanceView({
  isDark,
  sites,
  onAddSite,
  onUpdateStatus,
  onDeleteSite,
}: {
  isDark: boolean;
  sites: MaintenanceSite[];
  onAddSite: (site: Omit<MaintenanceSite, "id">) => void;
  onUpdateStatus: (id: string, status: MaintenanceSite["status"]) => void;
  onDeleteSite: (id: string) => void;
}) {
  const cardClass = isDark
    ? "border-[#232936] bg-[#11141B]"
    : "border-[#E2E8F0] bg-white";
  const mutedClass = isDark ? "text-[#94A3B8]" : "text-[#475569]";
  const inputClass = isDark
    ? "border-[#2B3344] bg-[#0B0D12] text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#2563EB]"
    : "border-[#CBD5E1] bg-[#FAF9F5] text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB]";

  const [siteName, setSiteName] = useState("");
  const [domain, setDomain] = useState("");
  const [owner, setOwner] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!siteName.trim() || !domain.trim()) return;
    onAddSite({
      siteName: siteName.trim(),
      domain: domain.trim(),
      owner: owner.trim() || "Klien",
      plan: "Maintenance & Care",
      status: "Normal",
      lastBackup: new Date().toISOString().slice(0, 10),
      sslExpiry: "2027-12-31",
    });
    setSiteName("");
    setDomain("");
    setOwner("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">Maintenance Website Klien</h1>
        <p className={`mt-1 text-sm ${mutedClass}`}>
          Catat domain aktif, status pengecekan, jadwal backup terakhir, dan masa berlaku SSL.
        </p>
      </div>

      <form onSubmit={handleSubmit} className={`grid gap-3 rounded-2xl border p-4 sm:grid-cols-4 ${cardClass}`}>
        <input
          type="text"
          value={siteName}
          onChange={(e) => setSiteName(e.target.value)}
          placeholder="Nama website"
          aria-label="Nama website"
          className={`rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
        />
        <input
          type="text"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="domain.co.id"
          aria-label="Domain website"
          className={`rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
        />
        <input
          type="text"
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
          placeholder="Nama pemilik / klien"
          aria-label="Pemilik website"
          className={`rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
        />
        <button
          type="submit"
          className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" /> Tambah Situs
        </button>
      </form>

      <div className={`overflow-hidden rounded-2xl border ${cardClass}`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className={`border-b text-xs ${isDark ? "border-[#232936] text-[#94A3B8]" : "border-[#E2E8F0] text-[#475569]"}`}>
                <th className="px-5 py-3 font-medium">Website</th>
                <th className="px-5 py-3 font-medium">Pemilik</th>
                <th className="px-5 py-3 font-medium">Backup Terakhir</th>
                <th className="px-5 py-3 font-medium">SSL Berakhir</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {sites.map((site) => (
                <tr key={site.id} className={`border-b last:border-b-0 ${isDark ? "border-[#232936]" : "border-[#E2E8F0]"}`}>
                  <td className="px-5 py-3.5">
                    <p className="font-medium">{site.siteName}</p>
                    <p className={`font-mono text-xs ${mutedClass}`}>{site.domain}</p>
                  </td>
                  <td className={`px-5 py-3.5 text-xs ${mutedClass}`}>{site.owner}</td>
                  <td className={`px-5 py-3.5 font-mono text-xs ${mutedClass}`}>{site.lastBackup}</td>
                  <td className={`px-5 py-3.5 font-mono text-xs ${mutedClass}`}>{site.sslExpiry}</td>
                  <td className="px-5 py-3.5">
                    <label htmlFor={`mnt-${site.id}`} className="sr-only">Status {site.siteName}</label>
                    <select
                      id={`mnt-${site.id}`}
                      value={site.status}
                      onChange={(e) => onUpdateStatus(site.id, e.target.value as MaintenanceSite["status"])}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium outline-none ${inputClass}`}
                    >
                      <option value="Normal">Normal</option>
                      <option value="Perlu Cek">Perlu Cek</option>
                      <option value="Perbaikan">Perbaikan</option>
                    </select>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onDeleteSite(site.id)}
                      aria-label={`Hapus situs ${site.siteName}`}
                      className={`cursor-pointer p-1 hover:text-red-400 ${mutedClass}`}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

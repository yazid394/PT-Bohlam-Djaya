"use client";

import { useState } from "react";
import { MessageCircle, Plus, Search, Trash2 } from "lucide-react";
import { formatRupiah } from "@/data/admin-seed";
import type { AdminOrder, EditablePackage, PaymentStatus } from "@/types/admin";

type OrdersViewProps = {
  isDark: boolean;
  orders: AdminOrder[];
  packages: EditablePackage[];
  onAddOrder: (order: Omit<AdminOrder, "id" | "orderNumber" | "createdAt">) => void;
  onUpdateOrderStatus: (id: string, status: PaymentStatus) => void;
  onDeleteOrder: (id: string) => void;
};

const PAYMENT_STATUSES: PaymentStatus[] = ["Belum Bayar", "DP", "Lunas", "Selesai"];

export function OrdersView({
  isDark,
  orders,
  packages,
  onAddOrder,
  onUpdateOrderStatus,
  onDeleteOrder,
}: OrdersViewProps) {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<"Semua" | PaymentStatus>("Semua");
  const [showForm, setShowForm] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [packageId, setPackageId] = useState(packages[0]?.id ?? "hemat");
  const [amountInput, setAmountInput] = useState(String(packages[0]?.priceValue ?? 799000));
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>("Belum Bayar");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const filtered = orders.filter((order) => {
    const matchesStatus = filterStatus === "Semua" || order.paymentStatus === filterStatus;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      order.orderNumber.toLowerCase().includes(q) ||
      order.customerName.toLowerCase().includes(q) ||
      order.company.toLowerCase().includes(q) ||
      order.packageName.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const handlePackageChange = (newId: string) => {
    setPackageId(newId);
    const pkg = packages.find((p) => p.id === newId);
    if (pkg && pkg.priceValue > 0) setAmountInput(String(pkg.priceValue));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    if (!customerName.trim()) {
      setFormError("Nama pelanggan wajib diisi.");
      return;
    }
    const numericAmount = Number(amountInput.replace(/[^\d]/g, "")) || 0;
    const pkg = packages.find((p) => p.id === packageId);
    onAddOrder({
      customerName: customerName.trim(),
      company: company.trim() || "-",
      phone: phone.replace(/[^\d]/g, ""),
      email: email.trim(),
      packageId,
      packageName: pkg?.name ?? "Custom",
      amount: numericAmount,
      paymentStatus,
      notes: notes.trim(),
    });
    setCustomerName("");
    setCompany("");
    setPhone("");
    setEmail("");
    setNotes("");
    setShowForm(false);
  };

  const cardClass = isDark
    ? "border-[#232936] bg-[#11141B]"
    : "border-[#E2E8F0] bg-white";
  const mutedClass = isDark ? "text-[#94A3B8]" : "text-[#475569]";
  const inputClass = isDark
    ? "border-[#2B3344] bg-[#0B0D12] text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#2563EB]"
    : "border-[#CBD5E1] bg-[#FAF9F5] text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB]";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">Pesanan & RFQ</h1>
          <p className={`mt-1 text-sm ${mutedClass}`}>
            Catat pesanan masuk, ubah status pembayaran, dan tindak lanjuti lewat WhatsApp.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {showForm ? "Tutup Form" : "Tambah Pesanan"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className={`rounded-2xl border p-5 ${cardClass}`}>
          <h2 className="text-sm font-semibold">Input Pesanan Baru</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ord-name" className="block text-xs font-medium">Nama Pelanggan *</label>
              <input
                id="ord-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Nama lengkap"
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
              />
            </div>
            <div>
              <label htmlFor="ord-company" className="block text-xs font-medium">Usaha / Brand</label>
              <input
                id="ord-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Nama brand atau perusahaan"
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
              />
            </div>
            <div>
              <label htmlFor="ord-phone" className="block text-xs font-medium">WhatsApp (awalan 62)</label>
              <input
                id="ord-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="628xxxxxxxxxx"
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
              />
            </div>
            <div>
              <label htmlFor="ord-email" className="block text-xs font-medium">Email</label>
              <input
                id="ord-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@domain.com"
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
              />
            </div>
            <div>
              <label htmlFor="ord-package" className="block text-xs font-medium">Paket Layanan</label>
              <select
                id="ord-package"
                value={packageId}
                onChange={(e) => handlePackageChange(e.target.value)}
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
              >
                {packages.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.name} ({pkg.priceLabel})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ord-amount" className="block text-xs font-medium">Nilai (Rp)</label>
              <input
                id="ord-amount"
                type="number"
                min={0}
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 font-mono text-sm outline-none ${inputClass}`}
              />
            </div>
            <div>
              <label htmlFor="ord-status" className="block text-xs font-medium">Status Pembayaran</label>
              <select
                id="ord-status"
                value={paymentStatus}
                onChange={(e) => setPaymentStatus(e.target.value as PaymentStatus)}
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
              >
                {PAYMENT_STATUSES.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ord-notes" className="block text-xs font-medium">Catatan Singkat</label>
              <input
                id="ord-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ringkasan kebutuhan"
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
              />
            </div>
          </div>
          {formError && <p role="alert" className="mt-3 text-xs text-red-400">{formError}</p>}
          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className={`min-h-[40px] cursor-pointer rounded-lg border px-4 text-xs font-medium ${
                isDark ? "border-[#2B3344] text-[#CBD5E1]" : "border-[#CBD5E1] text-[#334155]"
              }`}
            >
              Batal
            </button>
            <button
              type="submit"
              className="min-h-[40px] cursor-pointer rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Simpan Pesanan
            </button>
          </div>
        </form>
      )}

      {/* Search & filter bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${mutedClass}`} aria-hidden="true" />
          <label htmlFor="search-orders" className="sr-only">Cari pesanan</label>
          <input
            id="search-orders"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari no. order, nama, paket..."
            className={`min-h-[40px] w-full rounded-lg border pl-9 pr-3 text-sm outline-none ${inputClass}`}
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["Semua", ...PAYMENT_STATUSES] as const).map((status) => {
            const active = filterStatus === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setFilterStatus(status)}
                className={`min-h-[36px] cursor-pointer rounded-lg border px-3 text-xs font-medium transition-colors ${
                  active
                    ? isDark
                      ? "border-[#F8FAFC] bg-[#F8FAFC] text-[#0F172A]"
                      : "border-[#0F172A] bg-[#0F172A] text-white"
                    : isDark
                      ? "border-[#232936] bg-[#11141B] text-[#CBD5E1] hover:bg-[#171B24]"
                      : "border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F1F5F9]"
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div className={`overflow-hidden rounded-2xl border ${cardClass}`}>
        {filtered.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <p className="text-sm font-medium">Tidak ada pesanan yang cocok.</p>
            <p className={`mt-1 text-xs ${mutedClass}`}>
              Coba ubah filter pencarian atau tambahkan pesanan baru.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead>
                <tr className={`border-b text-xs ${isDark ? "border-[#232936] text-[#94A3B8]" : "border-[#E2E8F0] text-[#475569]"}`}>
                  <th className="px-5 py-3 font-medium">No. Order</th>
                  <th className="px-5 py-3 font-medium">Pelanggan</th>
                  <th className="px-5 py-3 font-medium">Paket</th>
                  <th className="px-5 py-3 font-medium">Nilai</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 text-right font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => {
                  const waText = encodeURIComponent(
                    `Halo ${order.customerName}, terkait pesanan ${order.orderNumber} (${order.packageName}) di PT Bohlam Djaya.`
                  );
                  return (
                    <tr
                      key={order.id}
                      className={`border-b last:border-b-0 ${isDark ? "border-[#232936]" : "border-[#E2E8F0]"}`}
                    >
                      <td className="px-5 py-3.5 font-mono text-xs font-medium">
                        {order.orderNumber}
                        <span className={`mt-0.5 block font-sans text-[11px] ${mutedClass}`}>{order.createdAt}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-medium">{order.customerName}</p>
                        <p className={`text-xs ${mutedClass}`}>{order.company}</p>
                      </td>
                      <td className="px-5 py-3.5 text-xs">
                        {order.packageName}
                        {order.notes && <p className={`mt-0.5 max-w-[220px] truncate text-[11px] ${mutedClass}`}>{order.notes}</p>}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs font-semibold tabular-nums">
                        {formatRupiah(order.amount)}
                      </td>
                      <td className="px-5 py-3.5">
                        <label htmlFor={`status-${order.id}`} className="sr-only">
                          Status pembayaran {order.orderNumber}
                        </label>
                        <select
                          id={`status-${order.id}`}
                          value={order.paymentStatus}
                          onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as PaymentStatus)}
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium outline-none ${inputClass}`}
                        >
                          {PAYMENT_STATUSES.map((status) => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1.5">
                          {order.phone && (
                            <a
                              href={`https://wa.me/${order.phone}?text=${waText}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Hubungi ${order.customerName} lewat WhatsApp`}
                              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                                isDark
                                  ? "border-[#232936] text-emerald-400 hover:bg-emerald-500/10"
                                  : "border-[#E2E8F0] text-emerald-700 hover:bg-emerald-50"
                              }`}
                            >
                              <MessageCircle className="h-4 w-4" aria-hidden="true" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => onDeleteOrder(order.id)}
                            aria-label={`Hapus pesanan ${order.orderNumber}`}
                            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                              isDark
                                ? "border-[#232936] text-red-400 hover:bg-red-500/10"
                                : "border-[#E2E8F0] text-red-600 hover:bg-red-50"
                            }`}
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

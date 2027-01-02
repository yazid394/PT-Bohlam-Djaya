"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SERVICE_PACKAGES } from "@/data/packages";
import { SITE_CONTACT } from "@/data/site";

type Props = {
  selectedPackageId?: string;
  selectionTimestamp?: number;
  estimatePrefill?: { service: string; message: string } | null;
  estimateTimestamp?: number;
};

type FormState = {
  name: string;
  brand: string;
  email: string;
  service: string;
  message: string;
};

const DEFAULT_SERVICE = "Belum yakin, butuh saran";

const INITIAL: FormState = {
  name: "",
  brand: "",
  email: "",
  service: "",
  message: "",
};

function buildWaMessage(form: FormState, packageLabel: string) {
  const name = form.name.trim();
  const brand = form.brand.trim();
  const need = form.message.trim();
  const hasContext = Boolean(name || brand || (form.service && form.service !== "") || need);

  if (!hasContext) {
    return "Halo PT Bohlam Djaya, saya ingin konsultasi kebutuhan website/maintenance. Boleh dibantu arahkan paket yang paling pas?";
  }

  const lines = [
    "Halo PT Bohlam Djaya, saya ingin konsultasi kebutuhan website/maintenance.",
    name ? `Nama: ${name}` : "",
    brand ? `Brand/Usaha: ${brand}` : "",
    packageLabel ? `Pilihan paket: ${packageLabel}` : "",
    need ? `Kebutuhan: ${need}` : "",
    "",
    "Terima kasih.",
  ].filter(Boolean);

  return lines.join("\n");
}

function buildWeb3FormsMessage(params: {
  ticketId: string;
  form: FormState;
  packageLabel: string;
}) {
  const { ticketId, form, packageLabel } = params;
  return [
    "PT BOHLAM DJAYA - Permintaan Konsultasi Website",
    "",
    `Nomor Referensi: ${ticketId}`,
    `Nama Lengkap: ${form.name.trim()}`,
    `Brand/Usaha: ${form.brand.trim() || "-"}`,
    `Email Aktif: ${form.email.trim()}`,
    `Pilihan Paket: ${packageLabel}`,
    "",
    "Kebutuhan:",
    form.message.trim(),
  ].join("\n");
}

export function ContactSection({ selectedPackageId, selectionTimestamp, estimatePrefill, estimateTimestamp }: Props) {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [ticket, setTicket] = useState<string | null>(null);
  const [highlightPackage, setHighlightPackage] = useState(false);
  const [cooldownUntil, setCooldownUntil] = useState(0);
  const [cooldownLeft, setCooldownLeft] = useState(0);
  const [customServiceOption, setCustomServiceOption] = useState<string | null>(null);

  useEffect(() => {
    if (cooldownUntil <= Date.now()) {
      setCooldownLeft(0);
      return;
    }
    const tick = () => {
      const left = Math.max(0, Math.ceil((cooldownUntil - Date.now()) / 1000));
      setCooldownLeft(left);
    };
    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [cooldownUntil]);

  const packageOptions = useMemo(
    () => {
      const base = [
        ...SERVICE_PACKAGES.map((p) => ({ value: p.id, label: `${p.name} (${p.price})` })),
        { value: "belum-yakin", label: DEFAULT_SERVICE },
      ];
      if (customServiceOption && !base.some((o) => o.value === customServiceOption)) {
        base.splice(base.length - 1, 0, { value: customServiceOption, label: customServiceOption });
      }
      return base;
    },
    [customServiceOption]
  );

  const selectedPackageLabel = useMemo(() => {
    const found = packageOptions.find((p) => p.value === form.service);
    if (found) return found.label;
    if (form.service) return form.service;
    return DEFAULT_SERVICE;
  }, [form.service, packageOptions]);

  useEffect(() => {
    if (!selectedPackageId) return;
    const exists = packageOptions.some((p) => p.value === selectedPackageId);
    if (!exists) return;
    setForm((p) => ({ ...p, service: selectedPackageId }));
    setHighlightPackage(true);
    const t = window.setTimeout(() => setHighlightPackage(false), 1200);
    return () => window.clearTimeout(t);
  }, [selectedPackageId, selectionTimestamp, packageOptions]);

  useEffect(() => {
    if (!estimatePrefill) return;
    const serviceValue = estimatePrefill.service.trim() || "Estimasi Custom";
    setCustomServiceOption(serviceValue);
    setForm((p) => ({
      ...p,
      service: serviceValue,
      message: estimatePrefill.message || p.message,
    }));
    setHighlightPackage(true);
    const t = window.setTimeout(() => setHighlightPackage(false), 1200);
    return () => window.clearTimeout(t);
  }, [estimatePrefill, estimateTimestamp]);

  const onChange = (key: keyof FormState, value: string) => {
    setForm((p) => ({ ...p, [key]: value }));
    setErrors((p) => ({ ...p, [key]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Nama lengkap wajib diisi.";
    if (!form.email.trim()) e.email = "Email aktif wajib diisi.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Format email belum tepat.";
    if (!form.service.trim()) e.service = "Pilih paket atau opsi saran.";
    if (!form.message.trim()) e.message = "Ceritakan kebutuhan singkat Anda.";
    else if (form.message.trim().length < 10) e.message = "Pesan minimal 10 karakter agar kami bisa memahami kebutuhan Anda.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback("");
    setTicket(null);
    if (status === "loading" || Date.now() < cooldownUntil) return;
    if (!validate()) return;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      setStatus("error");
      setFeedback(
        "Layanan pengiriman formulir belum dikonfigurasi (NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY kosong). Silakan hubungi kami lewat WhatsApp Business sementara waktu."
      );
      console.error("[RFQ] NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is missing/empty. Email was not sent.");
      return;
    }

    // Honeypot/botcheck terisi = indikasi bot. Jangan kirim.
    if (botcheck) {
      setStatus("error");
      setFeedback("Pengiriman tidak dapat diproses. Silakan coba lagi atau hubungi WhatsApp Business.");
      console.error("[RFQ] Blocked submission: botcheck triggered.");
      return;
    }

    setStatus("loading");
    try {
      const serviceLabel = selectedPackageLabel;
      const payload = {
        name: form.name.trim(),
        brand: form.brand.trim(),
        company: form.brand.trim(),
        email: form.email.trim(),
        service: serviceLabel,
        message: form.message.trim(),
        locale: "id" as const,
        source: "website-contact-form",
        website: "",
        botcheck: false,
      };

      // Langkah 1: validasi + terbitkan ticketId via server
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; ticketId?: string; message?: string }
        | null;

      if (!res.ok || !data?.ok || !data.ticketId) {
        setStatus("error");
        setFeedback(
          data?.message || "Formulir belum bisa divalidasi. Coba lagi atau hubungi WhatsApp Business."
        );
        console.error("[RFQ] /api/rfq validation failed:", { status: res.status, data });
        return;
      }

      const ticketId = data.ticketId;

      // Langkah 2: kirim email dari client ke Web3Forms
      const subject = `[RFQ ${ticketId}] ${form.name.trim()} - ${form.brand.trim() || "Klien Baru"} (${serviceLabel})`;
      const message = buildWeb3FormsMessage({ ticketId, form, packageLabel: serviceLabel });

      const web3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject,
          from_name: "Website PT BOHLAM DJAYA",
          replyto: form.email.trim(),
          name: form.name.trim(),
          email: form.email.trim(),
          message,
          botcheck: false,
          ticket_id: ticketId,
          brand: form.brand.trim() || "-",
          package: serviceLabel,
          source: "website-contact-form",
        }),
      });

      const web3Result = (await web3Res.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (!web3Res.ok || web3Result?.success !== true) {
        const errMsg =
          web3Result?.message ||
          "Pesan belum berhasil terkirim saat ini. Silakan coba lagi, atau langsung hubungi kami lewat WhatsApp Business.";
        setStatus("error");
        setFeedback(errMsg);
        console.error("[RFQ] Web3Forms submit failed:", {
          status: web3Res.status,
          ok: web3Res.ok,
          result: web3Result,
          ticketId,
        });
        return;
      }

      setStatus("success");
      setFeedback(
        `Terima kasih. Pesan Anda sudah masuk dengan nomor referensi ${ticketId}. Tim kami akan menindaklanjuti secepatnya.`
      );
      setTicket(ticketId);
      setForm(INITIAL);
      setBotcheck(false);
      setCooldownUntil(Date.now() + 10_000);
    } catch (err) {
      console.error("[RFQ] Unexpected submit error:", err);
      setStatus("error");
      setFeedback("Terjadi kendala jaringan. Silakan coba lagi atau hubungi WhatsApp Business.");
    }
  };

  const waHref = `${SITE_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(buildWaMessage(form, selectedPackageLabel))}`;

  return (
    <section id="kontak" className="bg-[#FAF9F5] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-3 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
            <motion.span
              className="inline-block h-[2px] w-8 rounded-full bg-[#2563EB]"
              animate={{ scaleX: [1, 1.6, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ originX: 0 }}
            />
            Mulai Percakapan
          </p>
          <h2 className="mt-5 font-display text-[2rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-[3rem]">
            Punya gambaran website? <span className="marker-highlight">Mari kita obrolkan</span>.
          </h2>
          <p className="mt-5 max-w-2xl text-[16px] leading-[1.9] text-[#475569] sm:text-[18px]">
            Tidak perlu dokumen teknis yang rumit. Kirim kebutuhan singkat Anda di bawah ini, atau langsung sapa tim kami lewat WhatsApp Business.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.75fr)] lg:gap-10">
          {/* Left: form */}
          <div className="rounded-[28px] border-[1.5px] border-[#E2E8F0] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] sm:p-8">
            <form onSubmit={onSubmit} className="space-y-5">
              {/* Honeypot anti-bot (jangan diisi user normal) */}
              <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="botcheck">Jangan centang field ini</label>
                <input
                  id="botcheck"
                  name="botcheck"
                  type="checkbox"
                  tabIndex={-1}
                  autoComplete="off"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nama lengkap" required error={errors.name}>
                  <input
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => onChange("name", e.target.value)}
                    className={inputClass(Boolean(errors.name))}
                    placeholder="Nama Anda"
                  />
                </Field>
                <Field label="Nama brand / usaha (opsional)">
                  <input
                    name="brand"
                    type="text"
                    autoComplete="organization"
                    value={form.brand}
                    onChange={(e) => onChange("brand", e.target.value)}
                    className={inputClass(false)}
                    placeholder="Contoh: Kopi Senja"
                  />
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Email aktif" required error={errors.email}>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => onChange("email", e.target.value)}
                    className={inputClass(Boolean(errors.email))}
                    placeholder="nama@usaha.com"
                  />
                </Field>
                <Field label="Pilihan paket" required error={errors.service}>
                  <select
                    name="service"
                    value={form.service}
                    onChange={(e) => onChange("service", e.target.value)}
                    className={[
                      inputClass(Boolean(errors.service)),
                      "pr-10",
                      highlightPackage ? "bg-[#FEF9E7] ring-2 ring-[#FACC15]" : "",
                    ].join(" ")}
                  >
                    <option value="">Pilih paket</option>
                    {packageOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="Ceritakan kebutuhan singkat Anda" required error={errors.message}>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => onChange("message", e.target.value)}
                  className={inputClass(Boolean(errors.message), true)}
                  placeholder="Contoh: Saya butuh landing page untuk promosi jasa, ingin ada tombol WhatsApp dan tampilan yang rapi di HP."
                />
              </Field>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="submit"
                  disabled={status === "loading" || cooldownLeft > 0}
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#2563EB] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(37,99,235,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:w-auto"
                >
                  {status === "loading" ? "Mengirim..." : cooldownLeft > 0 ? `Tunggu ${cooldownLeft} detik` : "Kirim Permintaan"}
                </button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[#0F766E] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0F766E] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F0FDFA] sm:w-auto"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 21a9 9 0 1 0-7.7-4.35L3 21l4.47-1.24A8.96 8.96 0 0 0 12 21Z" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M9.1 8.8c.2-.44.4-.45.6-.46h.5c.17 0 .4.03.6.47.2.44.7 1.73.76 1.86.07.13.12.3.02.48-.1.2-.15.32-.3.5-.15.17-.32.38-.45.5-.15.15-.3.32-.13.62.18.3.78 1.28 1.68 2.07 1.16 1.03 2.14 1.35 2.44 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.13.07.75-.18 1.47-.25.72-1.45 1.4-1.98 1.45-.5.05-.97.22-3.27-.68-2.77-1.09-4.5-3.94-4.64-4.12-.13-.18-1.1-1.46-1.1-2.79 0-1.32.7-1.97.95-2.24Z" fill="currentColor" fillOpacity=".18" />
                  </svg>
                  Chat via WhatsApp Business
                </a>
              </div>

              {status === "success" ? (
                <div className="relative overflow-hidden rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5">
                  <div className="pointer-events-none absolute right-4 top-3 text-[#FACC15]" aria-hidden="true">
                    <svg width="54" height="54" viewBox="0 0 24 24" fill="none" className="animate-pulse">
                      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.2"/>
                    </svg>
                  </div>
                  <p className="font-display text-[1.2rem] font-bold text-[#134E4A]">Pesan berhasil dikirim</p>
                  <p className="mt-2 pr-10 text-[14px] leading-7 text-[#115E59]">{feedback}</p>
                  {ticket ? (
                    <p className="mt-3 inline-flex rounded-full bg-white px-3 py-1 font-mono text-[12px] font-semibold tracking-[0.04em] text-[#0F766E] ring-1 ring-[#99F6E4]">
                      Nomor referensi: {ticket}
                    </p>
                  ) : null}
                </div>
              ) : null}

              {status === "error" ? (
                <div className="rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-5">
                  <p className="text-[14px] leading-7 text-[#B91C1C]">{feedback}</p>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex text-[14px] font-semibold text-[#0F766E] underline decoration-[#99F6E4] underline-offset-4"
                  >
                    Atau hubungi via WhatsApp Business →
                  </a>
                </div>
              ) : null}
            </form>
          </div>

          {/* Right: ops panel */}
          <div className="space-y-5">
            <div className="rounded-[24px] border-[1.5px] border-[#E2E8F0] bg-white p-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">Jalur Komunikasi Langsung</p>
              <div className="mt-5 space-y-4">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-[#FAF9F5] p-4 transition-colors hover:border-[#99F6E4] hover:bg-[#F0FDFA]"
                >
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#ECFDF5] text-[#0F766E] ring-1 ring-[#99F6E4]/70">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21a9 9 0 1 0-7.7-4.35L3 21l4.47-1.24A8.96 8.96 0 0 0 12 21Z" stroke="currentColor" strokeWidth="1.5"/><path d="M8.8 9.2c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .6.5l.8 1.8c.1.2.1.4 0 .6l-.4.5c-.1.2-.3.4-.1.7.3.5.8 1 1.4 1.5.8.7 1.5 1 1.9 1.1.2.1.4 0 .5-.1l.8-1c.2-.2.4-.2.6-.1l2 .9c.2.1.3.3.4.5 0 .2 0 .7-.2 1.2-.2.5-1.1 1-1.6 1.1-.5.1-1 .2-3.2-.7-2.7-1.1-4.4-3.8-4.5-4-.1-.2-1.1-1.4-1.1-2.7 0-1.3.7-1.9.9-2.2Z" fill="currentColor" fillOpacity=".18"/></svg>
                  </span>
                  <span>
                    <span className="block text-[14px] font-semibold text-[#0F172A]">WhatsApp Business</span>
                    <span className="mt-1 block text-[14px] text-[#475569]">{SITE_CONTACT.whatsappDisplay}</span>
                  </span>
                </a>
                <a
                  href={`mailto:${SITE_CONTACT.email}`}
                  className="group flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-[#FAF9F5] p-4 transition-colors hover:border-[#BFDBFE] hover:bg-[#EFF6FF]"
                >
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB] ring-1 ring-[#BFDBFE]/70">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/><rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.6"/></svg>
                  </span>
                  <span>
                    <span className="block text-[14px] font-semibold text-[#0F172A]">Email Resmi</span>
                    <span className="mt-1 block break-all text-[14px] text-[#475569]">{SITE_CONTACT.email}</span>
                  </span>
                </a>
              </div>
            </div>

            <div className="rounded-[24px] border-[1.5px] border-[#E2E8F0] bg-white p-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">Sistem Kerja & Jam Respons</p>
              <ul className="mt-5 space-y-3 text-[14px] leading-7 text-[#334155]">
                <li className="flex gap-3"><span className="mt-2 h-[2px] w-3 flex-none rounded-full bg-[#0F172A]/35" />{SITE_CONTACT.workMode}</li>
                <li className="flex gap-3"><span className="mt-2 h-[2px] w-3 flex-none rounded-full bg-[#0F172A]/35" />{SITE_CONTACT.serviceHours}</li>
                <li className="flex gap-3"><span className="mt-2 h-[2px] w-3 flex-none rounded-full bg-[#0F172A]/35" />{SITE_CONTACT.responseSla}</li>
              </ul>
            </div>

            <div className="rounded-[24px] border border-[#0F172A]/10 bg-[#FEF9E7] p-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#92400E]">Apa yang Terjadi Setelah Anda Mengirim Pesan?</p>
              <ol className="mt-5 space-y-4">
                {[
                  { n: "1", title: "Cek Kebutuhan langsung oleh pendiri", desc: "Pesan Anda dibaca langsung oleh tim inti, bukan bot atau admin berlapis." },
                  { n: "2", title: "Sesi Diskusi 15 Menit", desc: "Kami ajak ngobrol singkat untuk memahami tujuan dan prioritas Anda." },
                  { n: "3", title: "Rincian & Jadwal Jelas sebelum mulai", desc: "Anda menerima gambaran ruang lingkup, estimasi, dan langkah kerja yang transparan." },
                ].map((step) => (
                  <li key={step.n} className="flex gap-4">
                    <span className="inline-flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#FACC15] font-mono text-[12px] font-bold text-[#0F172A]">
                      {step.n}
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold text-[#0F172A]">{step.title}</p>
                      <p className="mt-1 text-[13px] leading-6 text-[#713F12]/80">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[14px] font-semibold text-[#0F172A]">
        {label} {required ? <span className="text-[#DC2626]">*</span> : null}
      </span>
      {children}
      {error ? <span className="mt-2 block text-[13px] leading-5 text-[#DC2626]">{error}</span> : null}
    </label>
  );
}

function inputClass(hasError: boolean, textarea = false) {
  return [
    "w-full rounded-2xl border bg-[#FAF9F5] px-4 text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] transition-all duration-200",
    textarea ? "py-3.5 min-h-[140px] resize-y" : "h-12",
    hasError
      ? "border-[#FCA5A5] focus:border-[#DC2626] focus:ring-2 focus:ring-[#FEE2E2]"
      : "border-[#CBD5E1] hover:border-[#94A3B8] focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE]",
    "outline-none",
  ].join(" ");
}

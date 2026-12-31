"use client";

import { useState } from "react";
import { ExternalLink, Plus, Trash2 } from "lucide-react";
import { FOUNDERS } from "@/data/founders";
import type {
  AdminArticle,
  AdminEvent,
  AdminPortfolio,
  AdminTemplate,
} from "@/types/admin";

function useSharedStyles(isDark: boolean) {
  return {
    cardClass: isDark
      ? "border-[#232936] bg-[#11141B]"
      : "border-[#E2E8F0] bg-white",
    mutedClass: isDark ? "text-[#94A3B8]" : "text-[#475569]",
    inputClass: isDark
      ? "border-[#2B3344] bg-[#0B0D12] text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#2563EB]"
      : "border-[#CBD5E1] bg-[#FAF9F5] text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB]",
  };
}

export function TemplatesView({
  isDark,
  templates,
  onAddTemplate,
  onToggleStatus,
  onDeleteTemplate,
}: {
  isDark: boolean;
  templates: AdminTemplate[];
  onAddTemplate: (item: Omit<AdminTemplate, "id" | "updatedAt">) => void;
  onToggleStatus: (id: string) => void;
  onDeleteTemplate: (id: string) => void;
}) {
  const { cardClass, mutedClass, inputClass } = useSharedStyles(isDark);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<AdminTemplate["category"]>("Landing Page");
  const [stack, setStack] = useState("Next.js + Tailwind CSS");

  const handleAdd = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) return;
    onAddTemplate({
      name: name.trim(),
      category,
      stack: stack.trim() || "Next.js",
      status: "Draft",
      previewUrl: "/#produk",
    });
    setName("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">Template & Starter</h1>
        <p className={`mt-1 text-sm ${mutedClass}`}>
          Daftar fondasi website siap pakai untuk mempercepat pengerjaan proyek klien.
        </p>
      </div>

      <form onSubmit={handleAdd} className={`grid gap-3 rounded-2xl border p-4 sm:grid-cols-4 ${cardClass}`}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama template baru"
          aria-label="Nama template baru"
          className={`rounded-lg border px-3 py-2 text-sm outline-none sm:col-span-2 ${inputClass}`}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as AdminTemplate["category"])}
          aria-label="Kategori template"
          className={`rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
        >
          <option value="Landing Page">Landing Page</option>
          <option value="Company Profile">Company Profile</option>
          <option value="Katalog">Katalog</option>
          <option value="Web App">Web App</option>
        </select>
        <button
          type="submit"
          className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" /> Tambah
        </button>
        <input
          type="text"
          value={stack}
          onChange={(e) => setStack(e.target.value)}
          placeholder="Stack teknologi"
          aria-label="Stack teknologi"
          className={`rounded-lg border px-3 py-2 text-xs outline-none sm:col-span-4 ${inputClass}`}
        />
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {templates.map((item) => (
          <article key={item.id} className={`rounded-2xl border p-5 ${cardClass}`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold">{item.name}</h2>
                <p className={`mt-1 text-xs ${mutedClass}`}>
                  {item.category} · {item.stack}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleStatus(item.id)}
                className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                  item.status === "Siap Pakai"
                    ? isDark
                      ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                      : "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : isDark
                      ? "border-[#334155] bg-[#232936] text-[#CBD5E1]"
                      : "border-[#CBD5E1] bg-[#F1F5F9] text-[#475569]"
                }`}
              >
                {item.status}
              </button>
            </div>
            <div className={`mt-4 flex items-center justify-between border-t pt-3 ${isDark ? "border-[#232936]" : "border-[#E2E8F0]"}`}>
              <span className={`font-mono text-[11px] ${mutedClass}`}>Update {item.updatedAt}</span>
              <div className="flex items-center gap-2">
                <a
                  href={item.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 text-xs font-medium ${isDark ? "text-[#CBD5E1] hover:text-white" : "text-[#0F172A] hover:text-[#2563EB]"}`}
                >
                  Lihat <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onDeleteTemplate(item.id)}
                  aria-label={`Hapus template ${item.name}`}
                  className={`cursor-pointer p-1 hover:text-red-400 ${mutedClass}`}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ArticlesView({
  isDark,
  articles,
  onAddArticle,
  onToggleArticleStatus,
  onDeleteArticle,
}: {
  isDark: boolean;
  articles: AdminArticle[];
  onAddArticle: (item: Omit<AdminArticle, "id" | "updatedAt">) => void;
  onToggleArticleStatus: (id: string) => void;
  onDeleteArticle: (id: string) => void;
}) {
  const { cardClass, mutedClass, inputClass } = useSharedStyles(isDark);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Panduan");
  const [author, setAuthor] = useState(FOUNDERS[0]?.name ?? "Dimas Hadi Syandana");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) return;
    const slug = title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    onAddArticle({
      title: title.trim(),
      slug,
      category: category.trim() || "Umum",
      author,
      status: "Draft",
    });
    setTitle("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">Artikel Blog</h1>
        <p className={`mt-1 text-sm ${mutedClass}`}>
          Rencanakan dan kelola status tayang konten edukasi PT Bohlam Djaya.
        </p>
      </div>

      <form onSubmit={handleSubmit} className={`grid gap-3 rounded-2xl border p-4 sm:grid-cols-4 ${cardClass}`}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Judul artikel baru"
          aria-label="Judul artikel baru"
          className={`rounded-lg border px-3 py-2 text-sm outline-none sm:col-span-2 ${inputClass}`}
        />
        <select
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          aria-label="Penulis artikel"
          className={`rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
        >
          {FOUNDERS.map((founder) => (
            <option key={founder.name} value={founder.name}>{founder.name}</option>
          ))}
        </select>
        <button
          type="submit"
          className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" /> Simpan Draft
        </button>
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Kategori (Panduan, Performa, Bisnis)"
          aria-label="Kategori artikel"
          className={`rounded-lg border px-3 py-2 text-xs outline-none sm:col-span-4 ${inputClass}`}
        />
      </form>

      <div className={`overflow-hidden rounded-2xl border ${cardClass}`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className={`border-b text-xs ${isDark ? "border-[#232936] text-[#94A3B8]" : "border-[#E2E8F0] text-[#475569]"}`}>
                <th className="px-5 py-3 font-medium">Judul</th>
                <th className="px-5 py-3 font-medium">Kategori</th>
                <th className="px-5 py-3 font-medium">Penulis</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((article) => (
                <tr key={article.id} className={`border-b last:border-b-0 ${isDark ? "border-[#232936]" : "border-[#E2E8F0]"}`}>
                  <td className="px-5 py-3.5">
                    <p className="font-medium">{article.title}</p>
                    <p className={`font-mono text-[11px] ${mutedClass}`}>/{article.slug}</p>
                  </td>
                  <td className={`px-5 py-3.5 text-xs ${mutedClass}`}>{article.category}</td>
                  <td className={`px-5 py-3.5 text-xs ${mutedClass}`}>{article.author.split(" ")[0]}</td>
                  <td className="px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => onToggleArticleStatus(article.id)}
                      className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        article.status === "Tayang"
                          ? isDark
                            ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                            : "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : isDark
                            ? "border-[#334155] bg-[#232936] text-[#CBD5E1]"
                            : "border-[#CBD5E1] bg-[#F1F5F9] text-[#475569]"
                      }`}
                    >
                      {article.status}
                    </button>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onDeleteArticle(article.id)}
                      aria-label={`Hapus artikel ${article.title}`}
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

export function EventsView({
  isDark,
  events,
  onAddEvent,
  onToggleEventStatus,
  onDeleteEvent,
}: {
  isDark: boolean;
  events: AdminEvent[];
  onAddEvent: (item: Omit<AdminEvent, "id">) => void;
  onToggleEventStatus: (id: string) => void;
  onDeleteEvent: (id: string) => void;
}) {
  const { cardClass, mutedClass, inputClass } = useSharedStyles(isDark);
  const [title, setTitle] = useState("");
  const [type, setType] = useState<AdminEvent["type"]>("Meeting");
  const [date, setDate] = useState("2027-01-12");
  const [time, setTime] = useState("19:30 WIB");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) return;
    onAddEvent({
      title: title.trim(),
      type,
      date,
      time: time.trim() || "10:00 WIB",
      status: "Terjadwal",
      notes: "",
    });
    setTitle("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">Agenda Event & Jadwal</h1>
        <p className={`mt-1 text-sm ${mutedClass}`}>
          Jadwal rilis klien, meeting diskusi, dan agenda perawatan rutin.
        </p>
      </div>

      <form onSubmit={handleSubmit} className={`grid gap-3 rounded-2xl border p-4 sm:grid-cols-5 ${cardClass}`}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nama agenda"
          aria-label="Nama agenda"
          className={`rounded-lg border px-3 py-2 text-sm outline-none sm:col-span-2 ${inputClass}`}
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value as AdminEvent["type"])}
          aria-label="Jenis agenda"
          className={`rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
        >
          <option value="Meeting">Meeting</option>
          <option value="Rilis Klien">Rilis Klien</option>
          <option value="Maintenance">Maintenance</option>
          <option value="Internal">Internal</option>
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          aria-label="Tanggal agenda"
          className={`rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
        />
        <button
          type="submit"
          className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" /> Tambah
        </button>
        <input
          type="text"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          placeholder="Jam (contoh: 19:30 WIB)"
          aria-label="Jam agenda"
          className={`rounded-lg border px-3 py-2 text-xs outline-none sm:col-span-5 ${inputClass}`}
        />
      </form>

      <div className="space-y-3">
        {events.map((item) => (
          <article key={item.id} className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${cardClass}`}>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-semibold">{item.title}</h2>
                <span className={`rounded px-2 py-0.5 text-[10px] font-semibold ${isDark ? "bg-[#232936] text-[#CBD5E1]" : "bg-[#F1F5F9] text-[#334155]"}`}>
                  {item.type}
                </span>
              </div>
              <p className={`mt-1 font-mono text-xs ${mutedClass}`}>
                {item.date} · {item.time}
              </p>
              {item.notes && <p className={`mt-1 text-xs ${mutedClass}`}>{item.notes}</p>}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleEventStatus(item.id)}
                className={`min-h-[34px] cursor-pointer rounded-lg border px-3 text-xs font-semibold ${
                  item.status === "Selesai"
                    ? isDark
                      ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                      : "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : isDark
                      ? "border-[#2B3344] text-[#CBD5E1] hover:bg-[#171B24]"
                      : "border-[#CBD5E1] text-[#334155] hover:bg-[#F1F5F9]"
                }`}
              >
                {item.status}
              </button>
              <button
                type="button"
                onClick={() => onDeleteEvent(item.id)}
                aria-label={`Hapus agenda ${item.title}`}
                className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border ${
                  isDark ? "border-[#232936] text-red-400 hover:bg-red-500/10" : "border-[#E2E8F0] text-red-600 hover:bg-red-50"
                }`}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function PortfolioView({
  isDark,
  portfolio,
  onAddPortfolio,
  onTogglePortfolioStatus,
  onDeletePortfolio,
}: {
  isDark: boolean;
  portfolio: AdminPortfolio[];
  onAddPortfolio: (item: Omit<AdminPortfolio, "id">) => void;
  onTogglePortfolioStatus: (id: string) => void;
  onDeletePortfolio: (id: string) => void;
}) {
  const { cardClass, mutedClass, inputClass } = useSharedStyles(isDark);
  const [title, setTitle] = useState("");
  const [client, setClient] = useState("");
  const [category, setCategory] = useState("Company Profile");
  const [liveUrl, setLiveUrl] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) return;
    onAddPortfolio({
      title: title.trim(),
      client: client.trim() || "Klien",
      category,
      liveUrl: liveUrl.trim() || "/",
      status: "Draft",
      year: String(new Date().getFullYear()),
    });
    setTitle("");
    setClient("");
    setLiveUrl("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">Portofolio Proyek</h1>
        <p className={`mt-1 text-sm ${mutedClass}`}>
          Dokumentasi hasil karya nyata PT Bohlam Djaya.
        </p>
      </div>

      <form onSubmit={handleSubmit} className={`grid gap-3 rounded-2xl border p-4 sm:grid-cols-4 ${cardClass}`}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nama proyek"
          aria-label="Nama proyek"
          className={`rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
        />
        <input
          type="text"
          value={client}
          onChange={(e) => setClient(e.target.value)}
          placeholder="Nama klien"
          aria-label="Nama klien"
          className={`rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
        />
        <input
          type="text"
          value={liveUrl}
          onChange={(e) => setLiveUrl(e.target.value)}
          placeholder="URL live (https://...)"
          aria-label="URL live proyek"
          className={`rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
        />
        <button
          type="submit"
          className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" /> Tambah
        </button>
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Kategori proyek"
          aria-label="Kategori proyek"
          className={`rounded-lg border px-3 py-2 text-xs outline-none sm:col-span-4 ${inputClass}`}
        />
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {portfolio.map((item) => (
          <article key={item.id} className={`rounded-2xl border p-5 ${cardClass}`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold">{item.title}</h2>
                <p className={`mt-1 text-xs ${mutedClass}`}>
                  {item.client} · {item.category} ({item.year})
                </p>
              </div>
              <button
                type="button"
                onClick={() => onTogglePortfolioStatus(item.id)}
                className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                  item.status === "Tayang"
                    ? isDark
                      ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                      : "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : isDark
                      ? "border-[#334155] bg-[#232936] text-[#CBD5E1]"
                      : "border-[#CBD5E1] bg-[#F1F5F9] text-[#475569]"
                }`}
              >
                {item.status}
              </button>
            </div>
            <div className={`mt-4 flex items-center justify-between border-t pt-3 ${isDark ? "border-[#232936]" : "border-[#E2E8F0]"}`}>
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 text-xs font-medium ${isDark ? "text-[#CBD5E1] hover:text-white" : "text-[#0F172A] hover:text-[#2563EB]"}`}
              >
                Buka Proyek <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onDeletePortfolio(item.id)}
                aria-label={`Hapus portofolio ${item.title}`}
                className={`cursor-pointer p-1 hover:text-red-400 ${mutedClass}`}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

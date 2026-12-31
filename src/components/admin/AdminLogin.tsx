"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Lock } from "lucide-react";
import type { AdminSession } from "@/types/admin";

type AdminLoginProps = {
  isDark: boolean;
  onToggleTheme: () => void;
  onLoginSuccess: (session: AdminSession) => void;
};

export function AdminLogin({
  isDark,
  onToggleTheme,
  onLoginSuccess,
}: AdminLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const normalizedUser = username.trim().toLowerCase();
    if (!normalizedUser || !password) {
      setError("Username dan kata sandi wajib diisi.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: normalizedUser, password }),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
        session?: AdminSession;
      };
      if (!response.ok || !result.ok || !result.session) {
        setError(result.message || "Gagal masuk ke panel admin.");
        return;
      }
      onLoginSuccess(result.session);
    } catch {
      setError("Tidak dapat menghubungi server. Coba lagi sebentar.");
    } finally {
      setSubmitting(false);
    }
  };

  const bgClass = isDark ? "bg-[#0B0D12] text-[#F8FAFC]" : "bg-[#FAF9F5] text-[#0F172A]";
  const cardClass = isDark
    ? "border-[#232936] bg-[#11141B]"
    : "border-[#E2E8F0] bg-white";
  const mutedClass = isDark ? "text-[#94A3B8]" : "text-[#475569]";
  const inputClass = isDark
    ? "border-[#2B3344] bg-[#0B0D12] text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#F59E0B]"
    : "border-[#CBD5E1] bg-[#FAF9F5] text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB]";

  return (
    <div className={`min-h-screen ${bgClass} transition-colors duration-200`}>
      <header
        className={`flex items-center justify-between border-b px-5 py-4 sm:px-8 ${
          isDark ? "border-[#232936] bg-[#11141B]" : "border-[#E2E8F0] bg-white"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F59E0B]/15 text-[#F59E0B]">
            <Lock className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="font-display text-base font-bold leading-none">
              Bohlam Djaya <span className={`font-sans text-xs font-normal ${mutedClass}`}>Kantor</span>
            </p>
            <p className={`mt-1 text-xs ${mutedClass}`}>Panel Operasional Internal</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className={`min-h-[40px] cursor-pointer rounded-lg border px-3 text-xs font-medium transition-colors ${
              isDark
                ? "border-[#2B3344] text-[#CBD5E1] hover:bg-[#1A202C]"
                : "border-[#CBD5E1] text-[#334155] hover:bg-[#F1F5F9]"
            }`}
          >
            {isDark ? "Mode Terang" : "Mode Gelap"}
          </button>
          <Link
            href="/"
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors ${
              isDark
                ? "border-[#2B3344] text-[#CBD5E1] hover:bg-[#1A202C]"
                : "border-[#CBD5E1] text-[#334155] hover:bg-[#F1F5F9]"
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Lihat Web
          </Link>
        </div>
      </header>

      <main className="mx-auto flex min-h-[calc(100vh-73px)] max-w-md flex-col justify-center px-5 py-12">
        <div className={`rounded-2xl border p-6 sm:p-8 ${cardClass}`}>
          <h1 className="font-display text-2xl font-bold tracking-tight">
            Masuk Kantor Admin
          </h1>
          <p className={`mt-2 text-sm leading-6 ${mutedClass}`}>
            Mode demo sementara, tidak terhubung ke database. Gunakan <strong>admin</strong> atau <strong>ops</strong> dengan kata sandi <strong>bohlam2026</strong>.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-username" className="block text-xs font-semibold">
                Username
              </label>
              <input
                id="admin-username"
                name="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition-colors ${inputClass}`}
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold">
                Kata Sandi
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className={`w-full rounded-lg border px-3.5 py-2.5 pr-11 text-sm outline-none transition-colors ${inputClass}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                  className={`absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center rounded-r-lg ${mutedClass}`}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="min-h-[44px] w-full cursor-pointer rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              {submitting ? "Memeriksa..." : "Masuk ke Dashboard"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

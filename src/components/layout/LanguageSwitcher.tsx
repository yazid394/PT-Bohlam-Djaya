"use client";

import { cn } from "@/lib/utils";
import type { Locale, NavTheme } from "@/types";

type LanguageSwitcherProps = {
  locale: Locale;
  onChange: (locale: Locale) => void;
  className?: string;
  tone?: NavTheme;
};

export function LanguageSwitcher({ locale, onChange, className, tone = "dark" }: LanguageSwitcherProps) {
  const isDark = tone === "dark";
  const base = isDark ? "text-[#E2E8F0]/80 hover:text-[#F8FAFC]" : "text-[#475569] hover:text-[#0F172A]";
  const active = isDark ? "text-[#7DD3FC]" : "text-[#0F766E]";
  const pill = isDark ? "bg-white/10" : "bg-[#0EA5A4]/10";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-1.5 py-1 font-mono text-[13px] font-semibold tracking-[0.06em]",
        isDark ? "border-white/15 bg-white/[0.03]" : "border-[#0F172A]/10 bg-white/70",
        className,
      )}
      aria-label="Language switcher"
    >
      {(["id", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => onChange(l)}
          className={cn(
            "rounded-full px-2.5 py-1.5 transition-all duration-300 ease-out",
            locale === l ? cn(active, pill) : base,
          )}
          aria-pressed={locale === l}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

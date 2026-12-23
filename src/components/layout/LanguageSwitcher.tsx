"use client";

import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

type LanguageSwitcherProps = {
  locale: Locale;
  onChange: (locale: Locale) => void;
  className?: string;
  tone?: "dark" | "light";
};

export function LanguageSwitcher({ locale, onChange, className, tone = "dark" }: LanguageSwitcherProps) {
  const base = tone === "dark" ? "text-text-light-muted" : "text-text-dark-muted";
  const active = tone === "dark" ? "text-sky-glow" : "text-teal";

  return (
    <div className={cn("flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em]", className)}>
      <button
        type="button"
        onClick={() => onChange("id")}
        className={cn("transition-colors hover:opacity-100", locale === "id" ? active : base)}
        aria-pressed={locale === "id"}
      >
        ID
      </button>
      <span className={cn("opacity-40", base)}>/</span>
      <button
        type="button"
        onClick={() => onChange("en")}
        className={cn("transition-colors hover:opacity-100", locale === "en" ? active : base)}
        aria-pressed={locale === "en"}
      >
        EN
      </button>
    </div>
  );
}

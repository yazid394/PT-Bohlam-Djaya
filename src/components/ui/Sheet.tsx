"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";

export type SheetProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  side?: "right" | "bottom";
  closeLabel?: string;
};

export function Sheet({ open, onClose, title, eyebrow, children, side = "right", closeLabel = "Close" }: SheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      className={cn("fixed inset-0 z-[80]", open ? "pointer-events-auto" : "pointer-events-none")}
      aria-hidden={!open}
    >
      <button
        aria-label="Close panel"
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-midnight/40 transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0"
        )}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          "absolute bg-pure-mist text-text-dark shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          side === "right"
            ? "inset-y-0 right-0 w-full max-w-[720px] rounded-l-[2rem] sm:rounded-l-[2.5rem]"
            : "inset-x-0 bottom-0 max-h-[92vh] rounded-t-[2rem]",
          open ? "translate-x-0 translate-y-0" : side === "right" ? "translate-x-full" : "translate-y-full"
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-start justify-between gap-6 border-b border-midnight/8 px-6 py-6 sm:px-10 sm:py-8">
            <div>
              {eyebrow ? (
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">{eyebrow}</p>
              ) : null}
              <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-text-dark sm:text-3xl">
                {title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="rounded-full px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-text-dark-muted transition hover:bg-midnight/5 hover:text-text-dark"
            >
              {closeLabel}
            </button>
          </div>
          <div className="overflow-y-auto px-6 py-6 sm:px-10 sm:py-8">{children}</div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";

export type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  panelClassName?: string;
  closeLabel?: string;
};

export function Modal({ open, onClose, title, subtitle, children, panelClassName, closeLabel = "Close" }: ModalProps) {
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
    <div className={cn("fixed inset-0 z-[90]", open ? "pointer-events-auto" : "pointer-events-none")} aria-hidden={!open}>
      <button
        aria-label="Close modal"
        onClick={onClose}
        className={cn("absolute inset-0 bg-[#0A192F]/45 transition-opacity duration-300", open ? "opacity-100" : "opacity-0")}
      />
      <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6">
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className={cn(
            "max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white text-[#0F172A] shadow-2xl transition-all duration-300",
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            panelClassName,
          )}
        >
          <div className="flex items-start justify-between gap-6 border-b border-[#0F172A]/10 px-6 py-5 sm:px-8">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#0F172A] sm:text-3xl">{title}</h3>
              {subtitle ? <p className="mt-2 text-[15px] leading-7 text-[#475569]">{subtitle}</p> : null}
            </div>
            <button
              onClick={onClose}
              className="rounded-full px-3 py-2 font-mono text-[13px] font-semibold uppercase tracking-[0.08em] text-[#475569] transition hover:bg-[#0A192F]/5 hover:text-[#0F172A]"
            >
              {closeLabel}
            </button>
          </div>
          <div className="max-h-[calc(92vh-88px)] overflow-y-auto px-6 py-6 sm:px-8">{children}</div>
        </div>
      </div>
    </div>
  );
}

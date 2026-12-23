"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type SignatureDrawProps = {
  className?: string;
  label?: string;
};

export function SignatureDraw({ className, label = "Signature" }: SignatureDrawProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("space-y-3", className)}>
      <svg
        viewBox="0 0 420 140"
        className="h-auto w-full max-w-[280px] text-sky-glow"
        role="img"
        aria-label={label}
      >
        <path
          d="M18 92 C 52 40, 86 38, 108 72 C 126 100, 150 108, 168 78 C 184 52, 214 46, 236 68 C 258 90, 286 96, 314 72 C 334 54, 360 52, 392 66"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            strokeDasharray: 700,
            strokeDashoffset: visible ? 0 : 700,
            transition: "stroke-dashoffset 1800ms cubic-bezier(0.22,1,0.36,1)",
          }}
        />
        <path
          d="M122 104 C 170 118, 246 120, 332 98"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.55"
          style={{
            strokeDasharray: 300,
            strokeDashoffset: visible ? 0 : 300,
            transition: "stroke-dashoffset 1400ms cubic-bezier(0.22,1,0.36,1) 250ms",
          }}
        />
      </svg>
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-text-light-muted">{label}</p>
    </div>
  );
}

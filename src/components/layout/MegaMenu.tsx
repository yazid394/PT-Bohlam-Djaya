"use client";

import { cn } from "@/lib/utils";
import type { NavItem, NavTheme } from "@/types";

type MegaMenuProps = {
  items: NavItem[];
  open: boolean;
  tone: NavTheme;
  onNavigate: (href: string) => void;
  iconFor: (href: string) => React.ReactNode;
};

export function MegaMenu({ items, open, tone, onNavigate, iconFor }: MegaMenuProps) {
  const isDark = tone === "dark";
  const panelClass = isDark
    ? "bg-[#0F213B] text-[#F8FAFC] border-white/15 shadow-[0_20px_60px_rgba(2,6,23,0.45)]"
    : "bg-white text-[#0F172A] border-slate-200/80 shadow-[0_20px_60px_rgba(10,25,47,0.14)]";
  const panelDesc = isDark ? "text-[#CBD5E1]" : "text-[#475569]";
  const panelIcon = isDark ? "bg-[#38BDF8]/12 text-[#7DD3FC] ring-white/10" : "bg-[#0EA5A4]/10 text-[#0F766E] ring-[#0EA5A4]/15";
  const panelItemHover = isDark ? "hover:bg-white/[0.06]" : "hover:bg-[#F4F8FB]";

  return (
    <div
      className={cn(
        "absolute left-1/2 top-[calc(100%+14px)] w-[360px] -translate-x-1/2 rounded-[1.5rem] border p-3 backdrop-blur-xl transition-all duration-300 ease-out",
        panelClass,
        open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
      )}
    >
      <div className="space-y-1">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.href);
            }}
            className={cn("flex items-start gap-3 rounded-[1rem] px-3 py-3 transition-colors duration-200", panelItemHover)}
          >
            <span className={cn("mt-0.5 inline-flex h-9 w-9 flex-none items-center justify-center rounded-full ring-1", panelIcon)}>
              {iconFor(item.href)}
            </span>
            <span className="min-w-0">
              <span className="block text-[15px] font-semibold leading-6">{item.label}</span>
              <span className={cn("mt-0.5 block text-[13px] leading-6", panelDesc)}>{item.description}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

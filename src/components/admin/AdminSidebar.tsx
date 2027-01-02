"use client";

import { useEffect } from "react";
import {
  Briefcase,
  Calculator,
  Calendar,
  ExternalLink,
  FileText,
  FolderGit2,
  Globe,
  HardDrive,
  KanbanSquare,
  Layers,
  LayoutDashboard,
  Mail,
  MessageCircle,
  Package,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  ShoppingBag,
  Users,
  Wallet,
  X,
} from "lucide-react";
import type { AdminSectionId, AdminSession } from "@/types/admin";

type NavItem = {
  id?: AdminSectionId;
  label: string;
  href?: string;
  external?: boolean;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  badge?: number;
};

type NavGroup = {
  heading: string;
  items: NavItem[];
};

type AdminSidebarProps = {
  isDark: boolean;
  activeSection: AdminSectionId;
  onSelectSection: (section: AdminSectionId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  session: AdminSession;
  pendingOrdersCount: number;
  activeTasksCount: number;
};

export function AdminSidebar({
  isDark,
  activeSection,
  onSelectSection,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  session,
  pendingOrdersCount,
  activeTasksCount,
}: AdminSidebarProps) {
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseMobile();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const groups: NavGroup[] = [
    {
      heading: "UTAMA",
      items: [
        { id: "ringkasan", label: "Ringkasan", icon: LayoutDashboard },
        {
          id: "pesanan",
          label: "Pesanan",
          icon: ShoppingBag,
          badge: pendingOrdersCount > 0 ? pendingOrdersCount : undefined,
        },
        {
          id: "kanban",
          label: "Kanban & Timer",
          icon: KanbanSquare,
          badge: activeTasksCount > 0 ? activeTasksCount : undefined,
        },
      ],
    },
    {
      heading: "KATALOG & KONTEN",
      items: [
        { id: "paket", label: "Paket Layanan", icon: Package },
        { id: "estimator", label: "Kalkulator Estimasi", icon: Calculator },
        { id: "template", label: "Template", icon: Layers },
        {
          label: "Web Siap Pakai",
          href: "/#produk",
          external: true,
          icon: Globe,
        },
        { id: "artikel", label: "Artikel Blog", icon: FileText },
        { id: "event", label: "Agenda Event", icon: Calendar },
        { id: "portofolio", label: "Portofolio", icon: Briefcase },
        { id: "tim", label: "Tim Bohlam", icon: Users },
      ],
    },
    {
      heading: "OPERASIONAL",
      items: [
        { id: "keuangan", label: "Keuangan", icon: Wallet },
        { id: "maintenance", label: "Maintenance", icon: ShieldCheck },
      ],
    },
    {
      heading: "AKSES KANTOR",
      items: [
        {
          label: "Google Drive",
          href: "https://drive.google.com",
          external: true,
          icon: HardDrive,
        },
        {
          label: "Canva",
          href: "https://www.canva.com",
          external: true,
          icon: Palette,
        },
        {
          label: "Gmail",
          href: "https://mail.google.com",
          external: true,
          icon: Mail,
        },
        {
          label: "WhatsApp Web",
          href: "https://web.whatsapp.com",
          external: true,
          icon: MessageCircle,
        },
        {
          label: "GitHub",
          href: "https://github.com",
          external: true,
          icon: FolderGit2,
        },
      ],
    },
  ];

  const surfaceClass = isDark
    ? "border-[#232936] bg-[#11141B] text-[#E2E8F0]"
    : "border-[#E2E8F0] bg-white text-[#1E293B]";
  const headingClass = isDark ? "text-[#64748B]" : "text-[#64748B]";
  const itemIdleClass = isDark
    ? "text-[#CBD5E1] hover:bg-[#1A202C] hover:text-white"
    : "text-[#334155] hover:bg-[#F1F5F9] hover:text-[#0F172A]";
  const itemActiveClass = isDark
    ? "bg-[#F8FAFC] text-[#0F172A] font-semibold"
    : "bg-[#0F172A] text-white font-semibold";

  const renderContent = (isMobileDrawer: boolean) => {
    const showLabels = isMobileDrawer || !collapsed;
    return (
      <div className="flex h-full flex-col">
        {/* Brand row */}
        <div
          className={`flex h-16 shrink-0 items-center border-b px-4 ${
            isDark ? "border-[#232936]" : "border-[#E2E8F0]"
          } ${showLabels ? "justify-between" : "justify-center"}`}
        >
          {showLabels && (
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-extrabold tracking-tight">
                Bohlam <span className={`font-sans text-xs font-medium ${headingClass}`}>Kantor</span>
              </p>
            </div>
          )}

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Tutup menu navigasi"
              className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg ${itemIdleClass}`}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-expanded={!collapsed}
              aria-label={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
              title={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
              className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg ${itemIdleClass}`}
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>

        {/* Navigation groups */}
        <nav
          aria-label="Menu operasional admin"
          className="flex-1 overflow-y-auto px-3 py-4"
        >
          <div className="space-y-5">
            {groups.map((group) => (
              <div key={group.heading}>
                {showLabels && (
                  <p className={`mb-2 px-2.5 font-mono text-[11px] font-semibold tracking-[0.06em] ${headingClass}`}>
                    {group.heading}
                  </p>
                )}
                <ul className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    if (item.external && item.href) {
                      return (
                        <li key={item.label}>
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={!showLabels ? item.label : undefined}
                            title={!showLabels ? item.label : undefined}
                            className={`flex min-h-[42px] items-center rounded-lg px-2.5 text-sm transition-colors ${
                              showLabels ? "justify-between gap-2.5" : "justify-center"
                            } ${itemIdleClass}`}
                          >
                            <span className="flex min-w-0 items-center gap-2.5">
                              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                              {showLabels && <span className="truncate">{item.label}</span>}
                            </span>
                            {showLabels && (
                              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
                            )}
                          </a>
                        </li>
                      );
                    }

                    const isActive = item.id === activeSection;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            if (item.id) {
                              onSelectSection(item.id);
                              if (isMobileDrawer) onCloseMobile();
                            }
                          }}
                          aria-current={isActive ? "page" : undefined}
                          aria-label={!showLabels ? item.label : undefined}
                          title={!showLabels ? item.label : undefined}
                          className={`flex min-h-[42px] w-full cursor-pointer items-center rounded-lg px-2.5 text-sm transition-colors ${
                            showLabels ? "justify-between gap-2.5" : "justify-center"
                          } ${isActive ? itemActiveClass : itemIdleClass}`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                            {showLabels && <span className="truncate">{item.label}</span>}
                          </span>
                          {showLabels && item.badge !== undefined && (
                            <span
                              className={`inline-flex min-w-[20px] items-center justify-center rounded-md px-1.5 py-0.5 font-mono text-[11px] font-semibold ${
                                isActive
                                  ? isDark
                                    ? "bg-[#0F172A]/10 text-[#0F172A]"
                                    : "bg-white/20 text-white"
                                  : isDark
                                    ? "bg-[#232936] text-[#F8FAFC]"
                                    : "bg-[#E2E8F0] text-[#0F172A]"
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        {/* Bottom profile card */}
        <div
          className={`shrink-0 border-t p-3 ${
            isDark ? "border-[#232936]" : "border-[#E2E8F0]"
          }`}
        >
          <div
            className={`flex items-center rounded-xl border px-3 py-2.5 ${
              isDark ? "border-[#232936] bg-[#171B24]" : "border-[#E2E8F0] bg-[#FAF9F5]"
            } ${showLabels ? "justify-between gap-2" : "justify-center"}`}
          >
            {showLabels ? (
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold">{session.displayName}</p>
                <p className={`truncate text-[11px] ${headingClass}`}>{session.role}</p>
              </div>
            ) : (
              <span className="sr-only">{session.displayName}</span>
            )}
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500"
              title="Sesi aktif"
              aria-label="Sesi aktif"
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop rail */}
      <aside
        className={`hidden shrink-0 border-r transition-[width] duration-200 lg:sticky lg:top-0 lg:block lg:h-screen ${
          collapsed ? "w-[74px]" : "w-[252px]"
        } ${surfaceClass}`}
      >
        {renderContent(false)}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={onCloseMobile}
            className="fixed inset-0 cursor-pointer bg-black/60"
          />
          <aside className={`relative z-10 h-full w-[268px] max-w-[85vw] border-r ${surfaceClass}`}>
            {renderContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}

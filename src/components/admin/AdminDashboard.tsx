"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Globe, LogOut, Menu, Moon, Sun } from "lucide-react";
import { ADMIN_THEME_KEY, INITIAL_PACKAGES } from "@/data/admin-seed";
import { ESTIMATOR_STORAGE_KEY, INITIAL_ESTIMATOR_CONFIG } from "@/data/estimator";
import type {
  AdminArticle,
  AdminEvent,
  AdminOrder,
  AdminPortfolio,
  AdminSectionId,
  AdminSession,
  AdminState,
  AdminTemplate,
  EditablePackage,
  EstimatorConfig,
  KanbanStatus,
  KanbanTask,
  MaintenanceSite,
  PaymentStatus,
} from "@/types/admin";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { OverviewView } from "@/components/admin/views/OverviewView";
import { OrdersView } from "@/components/admin/views/OrdersView";
import { KanbanTimerView } from "@/components/admin/views/KanbanTimerView";
import { PackagesView } from "@/components/admin/views/PackagesView";
import {
  ArticlesView,
  EventsView,
  PortfolioView,
  TemplatesView,
} from "@/components/admin/views/ContentViews";
import {
  FinanceView,
  MaintenanceView,
  TeamView,
} from "@/components/admin/views/TeamFinanceMaintViews";
import { EstimatorView } from "@/components/admin/views/EstimatorView";

const EMPTY_STATE: AdminState = {
  orders: [],
  tasks: [],
  templates: [],
  articles: [],
  events: [],
  portfolio: [],
  packages: INITIAL_PACKAGES,
  estimator: INITIAL_ESTIMATOR_CONFIG,
  maintenance: [],
  securityAttempts: {},
};

async function callResourceApi(payload: Record<string, unknown>) {
  const response = await fetch("/api/admin/resource", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error("Operasi database gagal.");
  }
  return response.json();
}

export function AdminDashboard() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [loadingData, setLoadingData] = useState(false);
  const [dbError, setDbError] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(true);
  const [session, setSession] = useState<AdminSession | null>(null);
  const [state, setState] = useState<AdminState>(EMPTY_STATE);
  const [activeSection, setActiveSection] = useState<AdminSectionId>("ringkasan");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const loadStateFromServer = useCallback(async () => {
    setLoadingData(true);
    setDbError(null);
    try {
      const response = await fetch("/api/admin/state", { cache: "no-store" });
      if (response.status === 401) {
        setSession(null);
        return;
      }
      const result = (await response.json()) as {
        ok?: boolean;
        state?: AdminState;
        message?: string;
      };
      if (!response.ok || !result.ok || !result.state) {
        setDbError(result.message || "Gagal memuat data dari MongoDB.");
        return;
      }
      let nextState = result.state;
      // Local override (no-DB mode): allow estimator config to persist in browser.
      try {
        const raw = window.localStorage.getItem(ESTIMATOR_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as EstimatorConfig;
          if (parsed && Array.isArray(parsed.bases) && Array.isArray(parsed.components)) {
            nextState = { ...nextState, estimator: parsed };
          }
        }
      } catch {
        // ignore local override errors
      }
      setState(nextState);
    } catch {
      setDbError("Koneksi ke server database terganggu.");
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem(ADMIN_THEME_KEY);
      if (savedTheme === "light") setIsDark(false);
    } catch {
      // Ignore storage errors
    }

    (async () => {
      try {
        const res = await fetch("/api/admin/auth/me", { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as { session?: AdminSession };
          if (data.session) {
            setSession(data.session);
            await loadStateFromServer();
          }
        }
      } catch {
        // Stay on login screen if session check fails
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, [loadStateFromServer]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ADMIN_THEME_KEY, isDark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  const handleLoginSuccess = async (newSession: AdminSession) => {
    setSession(newSession);
    await loadStateFromServer();
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
    } catch {
      // Ignore network error on logout
    }
    setSession(null);
    setState(EMPTY_STATE);
    setMobileMenuOpen(false);
  };

  const sync = async (action: Promise<unknown>, onRollback?: () => void) => {
    setDbError(null);
    try {
      await action;
    } catch {
      setDbError("Gagal menyimpan perubahan ke MongoDB.");
      onRollback?.();
    }
  };

  const handleUnlockUser = (username: string) => {
    const prev = state.securityAttempts;
    setState((current) => {
      const next = { ...current.securityAttempts };
      delete next[username];
      return { ...current, securityAttempts: next };
    });
    void sync(callResourceApi({ action: "unlock_user", username }), () => {
      setState((current) => ({ ...current, securityAttempts: prev }));
    });
  };

  const handleAddOrder = (order: Omit<AdminOrder, "id" | "orderNumber" | "createdAt">) => {
    const year = new Date().getFullYear();
    const seq = Math.floor(1000 + Math.random() * 9000);
    const created: AdminOrder = {
      ...order,
      id: `ord-${Date.now()}`,
      orderNumber: `BDJ-${year}-${seq}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({ ...prev, orders: [...prev.orders, created] }));
    void sync(
      callResourceApi({ collection: "orders", action: "create", data: created }),
      () =>
        setState((prev) => ({
          ...prev,
          orders: prev.orders.filter((item) => item.id !== created.id),
        }))
    );
  };

  const handleUpdateOrderStatus = (id: string, status: PaymentStatus) => {
    const prevOrders = state.orders;
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((order) =>
        order.id === id ? { ...order, paymentStatus: status } : order
      ),
    }));
    void sync(
      callResourceApi({
        collection: "orders",
        action: "update",
        id,
        data: { paymentStatus: status },
      }),
      () => setState((prev) => ({ ...prev, orders: prevOrders }))
    );
  };

  const handleDeleteOrder = (id: string) => {
    const prevOrders = state.orders;
    setState((prev) => ({
      ...prev,
      orders: prev.orders.filter((order) => order.id !== id),
    }));
    void sync(callResourceApi({ collection: "orders", action: "delete", id }), () =>
      setState((prev) => ({ ...prev, orders: prevOrders }))
    );
  };

  const handleAddTask = (task: Omit<KanbanTask, "id" | "loggedMinutes">) => {
    const created: KanbanTask = {
      ...task,
      id: `tsk-${Date.now()}`,
      loggedMinutes: 0,
    };
    setState((prev) => ({ ...prev, tasks: [...prev.tasks, created] }));
    void sync(
      callResourceApi({ collection: "tasks", action: "create", data: created }),
      () =>
        setState((prev) => ({
          ...prev,
          tasks: prev.tasks.filter((item) => item.id !== created.id),
        }))
    );
  };

  const handleMoveTask = (id: string, status: KanbanStatus) => {
    const prevTasks = state.tasks;
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) => (task.id === id ? { ...task, status } : task)),
    }));
    void sync(
      callResourceApi({ collection: "tasks", action: "update", id, data: { status } }),
      () => setState((prev) => ({ ...prev, tasks: prevTasks }))
    );
  };

  const handleLogTime = (id: string, minutes: number) => {
    const target = state.tasks.find((task) => task.id === id);
    if (!target) return;
    const prevTasks = state.tasks;
    const nextMinutes = target.loggedMinutes + minutes;
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) =>
        task.id === id ? { ...task, loggedMinutes: nextMinutes } : task
      ),
    }));
    void sync(
      callResourceApi({
        collection: "tasks",
        action: "update",
        id,
        data: { loggedMinutes: nextMinutes },
      }),
      () => setState((prev) => ({ ...prev, tasks: prevTasks }))
    );
  };

  const handleDeleteTask = (id: string) => {
    const prevTasks = state.tasks;
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((task) => task.id !== id),
    }));
    void sync(callResourceApi({ collection: "tasks", action: "delete", id }), () =>
      setState((prev) => ({ ...prev, tasks: prevTasks }))
    );
  };

  const handleUpdatePackage = (updated: EditablePackage) => {
    const prevPackages = state.packages;
    setState((prev) => ({
      ...prev,
      packages: prev.packages.map((pkg) => (pkg.id === updated.id ? updated : pkg)),
    }));
    void sync(
      callResourceApi({
        collection: "packages",
        action: "update",
        id: updated.id,
        data: updated,
      }),
      () => setState((prev) => ({ ...prev, packages: prevPackages }))
    );
  };

  const handleResetPackages = () => {
    const prevPackages = state.packages;
    setState((prev) => ({ ...prev, packages: INITIAL_PACKAGES }));
    void sync(callResourceApi({ action: "reset_packages" }), () =>
      setState((prev) => ({ ...prev, packages: prevPackages }))
    );
  };

  const handleUpdateEstimator = (config: EstimatorConfig) => {
    const prevEstimator = state.estimator;
    setState((prev) => ({ ...prev, estimator: config }));
    try {
      window.localStorage.setItem(ESTIMATOR_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore storage errors
    }
    void sync(
      callResourceApi({ collection: "settings", action: "update_estimator", data: config }),
      () => setState((prev) => ({ ...prev, estimator: prevEstimator }))
    );
  };

  const handleResetEstimator = () => {
    const prevEstimator = state.estimator;
    setState((prev) => ({ ...prev, estimator: INITIAL_ESTIMATOR_CONFIG }));
    try {
      window.localStorage.setItem(ESTIMATOR_STORAGE_KEY, JSON.stringify(INITIAL_ESTIMATOR_CONFIG));
    } catch {
      // ignore storage errors
    }
    void sync(callResourceApi({ action: "reset_estimator" }), () =>
      setState((prev) => ({ ...prev, estimator: prevEstimator }))
    );
  };

  const handleAddTemplate = (item: Omit<AdminTemplate, "id" | "updatedAt">) => {
    const created: AdminTemplate = {
      ...item,
      id: `tpl-${Date.now()}`,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({ ...prev, templates: [created, ...prev.templates] }));
    void sync(callResourceApi({ collection: "templates", action: "create", data: created }));
  };

  const handleAddArticle = (item: Omit<AdminArticle, "id" | "updatedAt">) => {
    const created: AdminArticle = {
      ...item,
      id: `art-${Date.now()}`,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({ ...prev, articles: [created, ...prev.articles] }));
    void sync(callResourceApi({ collection: "articles", action: "create", data: created }));
  };

  const handleAddEvent = (item: Omit<AdminEvent, "id">) => {
    const created: AdminEvent = { ...item, id: `evt-${Date.now()}` };
    setState((prev) => ({ ...prev, events: [created, ...prev.events] }));
    void sync(callResourceApi({ collection: "events", action: "create", data: created }));
  };

  const handleAddPortfolio = (item: Omit<AdminPortfolio, "id">) => {
    const created: AdminPortfolio = { ...item, id: `prf-${Date.now()}` };
    setState((prev) => ({ ...prev, portfolio: [created, ...prev.portfolio] }));
    void sync(callResourceApi({ collection: "portfolio", action: "create", data: created }));
  };

  const handleAddMaintenance = (item: Omit<MaintenanceSite, "id">) => {
    const created: MaintenanceSite = { ...item, id: `mnt-${Date.now()}` };
    setState((prev) => ({ ...prev, maintenance: [created, ...prev.maintenance] }));
    void sync(callResourceApi({ collection: "maintenance", action: "create", data: created }));
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0D12] text-sm text-[#94A3B8]">
        Memeriksa sesi admin PT Bohlam Djaya...
      </div>
    );
  }

  if (!session) {
    return (
      <AdminLogin
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  const pendingOrdersCount = state.orders.filter(
    (order) => order.paymentStatus === "Belum Bayar"
  ).length;
  const activeTasksCount = state.tasks.filter(
    (task) => task.status !== "Selesai"
  ).length;

  const shellBg = isDark ? "bg-[#0B0D12] text-[#F8FAFC]" : "bg-[#FAF9F5] text-[#0F172A]";
  const topBarClass = isDark
    ? "border-[#232936] bg-[#11141B]"
    : "border-[#E2E8F0] bg-white";
  const utilityBtnClass = isDark
    ? "border-[#2B3344] bg-[#171B24] text-[#E2E8F0] hover:bg-[#232936]"
    : "border-[#CBD5E1] bg-[#FAF9F5] text-[#0F172A] hover:bg-[#F1F5F9]";

  return (
    <div className={`flex min-h-screen ${shellBg} transition-colors duration-200`}>
      <AdminSidebar
        isDark={isDark}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        session={session}
        pendingOrdersCount={pendingOrdersCount}
        activeTasksCount={activeTasksCount}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header
          className={`sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b px-4 sm:px-6 ${topBarClass}`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={mobileMenuOpen}
              className={`inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border lg:hidden ${utilityBtnClass}`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="flex min-w-0 items-center gap-2.5">
              <p className="truncate font-display text-sm font-bold sm:text-base">
                Dashboard Kantor Bohlam Djaya
              </p>
              <span
                className={`hidden shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold sm:inline-flex ${
                  dbError
                    ? isDark
                      ? "border-red-500/30 bg-red-500/15 text-red-300"
                      : "border-red-200 bg-red-50 text-red-700"
                    : isDark
                      ? "border-amber-500/30 bg-amber-500/15 text-amber-300"
                      : "border-amber-200 bg-amber-50 text-amber-800"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                {dbError ? "Mode Demo Error" : loadingData ? "Memuat Demo..." : "Mode Demo"}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? "Ubah ke mode terang" : "Ubah ke mode gelap"}
              title={isDark ? "Mode terang" : "Mode gelap"}
              className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border transition-colors ${utilityBtnClass}`}
            >
              {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <Link
              href="/"
              className={`hidden min-h-[40px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors sm:inline-flex ${utilityBtnClass}`}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              Lihat Web
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#DC2626] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#B91C1C]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Keluar (Logout)</span>
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div
            role="status"
            className={`mb-5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-5 ${
              isDark ? "text-amber-200" : "text-amber-800"
            }`}
          >
            Mode demo: data hanya contoh dan perubahan tidak disimpan. Jangan masukkan data asli atau sensitif.
          </div>
          {dbError && (
            <div
              role="alert"
              className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-400"
            >
              <span>{dbError}</span>
              <button
                type="button"
                onClick={() => void loadStateFromServer()}
                className="cursor-pointer font-semibold underline underline-offset-2"
              >
                Coba Lagi
              </button>
            </div>
          )}

          {loadingData && state.orders.length === 0 && state.packages.length === 0 ? (
            <div className="py-20 text-center text-sm text-[#94A3B8]">
              Memuat data dari MongoDB Atlas...
            </div>
          ) : (
            <>
              {activeSection === "ringkasan" && (
                <OverviewView
                  isDark={isDark}
                  state={state}
                  onNavigate={setActiveSection}
                  onUnlockUser={handleUnlockUser}
                />
              )}
              {activeSection === "pesanan" && (
                <OrdersView
                  isDark={isDark}
                  orders={state.orders}
                  packages={state.packages}
                  onAddOrder={handleAddOrder}
                  onUpdateOrderStatus={handleUpdateOrderStatus}
                  onDeleteOrder={handleDeleteOrder}
                />
              )}
              {activeSection === "kanban" && (
                <KanbanTimerView
                  isDark={isDark}
                  tasks={state.tasks}
                  onAddTask={handleAddTask}
                  onMoveTask={handleMoveTask}
                  onLogTime={handleLogTime}
                  onDeleteTask={handleDeleteTask}
                />
              )}
              {activeSection === "paket" && (
                <PackagesView
                  isDark={isDark}
                  packages={state.packages}
                  onUpdatePackage={handleUpdatePackage}
                  onResetPackages={handleResetPackages}
                />
              )}
              {activeSection === "estimator" && (
                <EstimatorView
                  isDark={isDark}
                  config={state.estimator}
                  onUpdateConfig={handleUpdateEstimator}
                  onResetConfig={handleResetEstimator}
                />
              )}
              {activeSection === "template" && (
                <TemplatesView
                  isDark={isDark}
                  templates={state.templates}
                  onAddTemplate={handleAddTemplate}
                  onToggleStatus={(id) => {
                    const target = state.templates.find((t) => t.id === id);
                    if (!target) return;
                    const nextStatus = target.status === "Siap Pakai" ? "Draft" : "Siap Pakai";
                    setState((prev) => ({
                      ...prev,
                      templates: prev.templates.map((t) =>
                        t.id === id ? { ...t, status: nextStatus } : t
                      ),
                    }));
                    void sync(
                      callResourceApi({
                        collection: "templates",
                        action: "update",
                        id,
                        data: { status: nextStatus },
                      })
                    );
                  }}
                  onDeleteTemplate={(id) => {
                    setState((prev) => ({
                      ...prev,
                      templates: prev.templates.filter((t) => t.id !== id),
                    }));
                    void sync(callResourceApi({ collection: "templates", action: "delete", id }));
                  }}
                />
              )}
              {activeSection === "artikel" && (
                <ArticlesView
                  isDark={isDark}
                  articles={state.articles}
                  onAddArticle={handleAddArticle}
                  onToggleArticleStatus={(id) => {
                    const target = state.articles.find((a) => a.id === id);
                    if (!target) return;
                    const nextStatus = target.status === "Tayang" ? "Draft" : "Tayang";
                    setState((prev) => ({
                      ...prev,
                      articles: prev.articles.map((a) =>
                        a.id === id ? { ...a, status: nextStatus } : a
                      ),
                    }));
                    void sync(
                      callResourceApi({
                        collection: "articles",
                        action: "update",
                        id,
                        data: { status: nextStatus },
                      })
                    );
                  }}
                  onDeleteArticle={(id) => {
                    setState((prev) => ({
                      ...prev,
                      articles: prev.articles.filter((a) => a.id !== id),
                    }));
                    void sync(callResourceApi({ collection: "articles", action: "delete", id }));
                  }}
                />
              )}
              {activeSection === "event" && (
                <EventsView
                  isDark={isDark}
                  events={state.events}
                  onAddEvent={handleAddEvent}
                  onToggleEventStatus={(id) => {
                    const target = state.events.find((e) => e.id === id);
                    if (!target) return;
                    const nextStatus = target.status === "Terjadwal" ? "Selesai" : "Terjadwal";
                    setState((prev) => ({
                      ...prev,
                      events: prev.events.map((e) =>
                        e.id === id ? { ...e, status: nextStatus } : e
                      ),
                    }));
                    void sync(
                      callResourceApi({
                        collection: "events",
                        action: "update",
                        id,
                        data: { status: nextStatus },
                      })
                    );
                  }}
                  onDeleteEvent={(id) => {
                    setState((prev) => ({
                      ...prev,
                      events: prev.events.filter((e) => e.id !== id),
                    }));
                    void sync(callResourceApi({ collection: "events", action: "delete", id }));
                  }}
                />
              )}
              {activeSection === "portofolio" && (
                <PortfolioView
                  isDark={isDark}
                  portfolio={state.portfolio}
                  onAddPortfolio={handleAddPortfolio}
                  onTogglePortfolioStatus={(id) => {
                    const target = state.portfolio.find((p) => p.id === id);
                    if (!target) return;
                    const nextStatus = target.status === "Tayang" ? "Draft" : "Tayang";
                    setState((prev) => ({
                      ...prev,
                      portfolio: prev.portfolio.map((p) =>
                        p.id === id ? { ...p, status: nextStatus } : p
                      ),
                    }));
                    void sync(
                      callResourceApi({
                        collection: "portfolio",
                        action: "update",
                        id,
                        data: { status: nextStatus },
                      })
                    );
                  }}
                  onDeletePortfolio={(id) => {
                    setState((prev) => ({
                      ...prev,
                      portfolio: prev.portfolio.filter((p) => p.id !== id),
                    }));
                    void sync(callResourceApi({ collection: "portfolio", action: "delete", id }));
                  }}
                />
              )}
              {activeSection === "tim" && <TeamView isDark={isDark} tasks={state.tasks} />}
              {activeSection === "keuangan" && (
                <FinanceView isDark={isDark} orders={state.orders} />
              )}
              {activeSection === "maintenance" && (
                <MaintenanceView
                  isDark={isDark}
                  sites={state.maintenance}
                  onAddSite={handleAddMaintenance}
                  onUpdateStatus={(id, status) => {
                    setState((prev) => ({
                      ...prev,
                      maintenance: prev.maintenance.map((s) =>
                        s.id === id ? { ...s, status } : s
                      ),
                    }));
                    void sync(
                      callResourceApi({
                        collection: "maintenance",
                        action: "update",
                        id,
                        data: { status },
                      })
                    );
                  }}
                  onDeleteSite={(id) => {
                    setState((prev) => ({
                      ...prev,
                      maintenance: prev.maintenance.filter((s) => s.id !== id),
                    }));
                    void sync(callResourceApi({ collection: "maintenance", action: "delete", id }));
                  }}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

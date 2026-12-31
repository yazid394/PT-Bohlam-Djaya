"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Timer,
  Trash2,
} from "lucide-react";
import { FOUNDERS } from "@/data/founders";
import { formatMinutes } from "@/data/admin-seed";
import type { KanbanStatus, KanbanTask, TaskPriority } from "@/types/admin";

type KanbanTimerViewProps = {
  isDark: boolean;
  tasks: KanbanTask[];
  onAddTask: (task: Omit<KanbanTask, "id" | "loggedMinutes">) => void;
  onMoveTask: (id: string, status: KanbanStatus) => void;
  onLogTime: (id: string, minutes: number) => void;
  onDeleteTask: (id: string) => void;
};

const COLUMNS: KanbanStatus[] = ["Backlog", "Dikerjakan", "Review", "Selesai"];

export function KanbanTimerView({
  isDark,
  tasks,
  onAddTask,
  onMoveTask,
  onLogTime,
  onDeleteTask,
}: KanbanTimerViewProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState("");
  const [client, setClient] = useState("Internal Studio");
  const [assignee, setAssignee] = useState(FOUNDERS[0]?.name ?? "Dimas Hadi Syandana");
  const [priority, setPriority] = useState<TaskPriority>("Sedang");
  const [dueDate, setDueDate] = useState("2027-01-10");

  // Live work timer state
  const [selectedTaskId, setSelectedTaskId] = useState(tasks[0]?.id ?? "");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timerFeedback, setTimerFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!isRunning) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isRunning]);

  const formatTimer = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return [hrs, mins, secs].map((n) => String(n).padStart(2, "0")).join(":");
  };

  const handleSaveTime = () => {
    const targetId = selectedTaskId || tasks[0]?.id;
    if (!targetId) return;
    const minsToLog = Math.max(1, Math.round(elapsedSeconds / 60));
    onLogTime(targetId, minsToLog);
    setElapsedSeconds(0);
    setIsRunning(false);
    setTimerFeedback(`${minsToLog} menit dicatat ke tugas terpilih.`);
  };

  const handleCreateTask = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) return;
    onAddTask({
      title: title.trim(),
      client: client.trim() || "Internal Studio",
      assignee,
      priority,
      status: "Backlog",
      dueDate,
    });
    setTitle("");
    setShowAdd(false);
  };

  const cardClass = isDark
    ? "border-[#232936] bg-[#11141B]"
    : "border-[#E2E8F0] bg-white";
  const mutedClass = isDark ? "text-[#94A3B8]" : "text-[#475569]";
  const inputClass = isDark
    ? "border-[#2B3344] bg-[#0B0D12] text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#2563EB]"
    : "border-[#CBD5E1] bg-[#FAF9F5] text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB]";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">Kanban & Timer</h1>
          <p className={`mt-1 text-sm ${mutedClass}`}>
            Kelola progres tugas proyek dan catat durasi kerja tim secara langsung.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd((prev) => !prev)}
          className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {showAdd ? "Tutup Form" : "Tugas Baru"}
        </button>
      </div>

      {/* Live Timer bar */}
      <section className={`rounded-2xl border p-5 ${cardClass}`}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/15 text-[#2563EB]">
              <Timer className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-2xl font-bold tracking-tight tabular-nums">
                {formatTimer(elapsedSeconds)}
              </p>
              <p className={`text-xs ${mutedClass}`}>
                {isRunning ? "Timer sedang berjalan..." : "Pilih tugas lalu jalankan timer kerja."}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <label htmlFor="timer-task" className="sr-only">Pilih tugas untuk timer</label>
            <select
              id="timer-task"
              value={selectedTaskId || tasks[0]?.id || ""}
              onChange={(e) => {
                setSelectedTaskId(e.target.value);
                setTimerFeedback(null);
              }}
              className={`min-h-[40px] rounded-lg border px-3 text-xs outline-none sm:max-w-[260px] ${inputClass}`}
            >
              {tasks.map((task) => (
                <option key={task.id} value={task.id}>
                  {task.title}
                </option>
              ))}
            </select>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsRunning((prev) => !prev);
                  setTimerFeedback(null);
                }}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
              >
                {isRunning ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" /> Jeda
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" /> Mulai
                  </>
                )}
              </button>
              <button
                type="button"
                disabled={elapsedSeconds === 0 || tasks.length === 0}
                onClick={handleSaveTime}
                className={`min-h-[40px] cursor-pointer rounded-lg border px-3 text-xs font-medium disabled:cursor-not-allowed disabled:opacity-50 ${
                  isDark ? "border-[#2B3344] hover:bg-[#1A202C]" : "border-[#CBD5E1] hover:bg-[#F1F5F9]"
                }`}
              >
                Simpan Durasi
              </button>
              <button
                type="button"
                aria-label="Reset timer"
                onClick={() => {
                  setIsRunning(false);
                  setElapsedSeconds(0);
                }}
                className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border ${
                  isDark ? "border-[#2B3344] hover:bg-[#1A202C]" : "border-[#CBD5E1] hover:bg-[#F1F5F9]"
                }`}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        {timerFeedback && (
          <p className={`mt-2.5 text-xs font-medium ${isDark ? "text-emerald-300" : "text-emerald-700"}`}>
            {timerFeedback}
          </p>
        )}
      </section>

      {showAdd && (
        <form onSubmit={handleCreateTask} className={`rounded-2xl border p-5 ${cardClass}`}>
          <h2 className="text-sm font-semibold">Tambah Tugas Kanban</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="sm:col-span-2 lg:col-span-1">
              <label htmlFor="task-title" className="block text-xs font-medium">Judul Tugas *</label>
              <input
                id="task-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Misal: Revisi hero section"
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
              />
            </div>
            <div>
              <label htmlFor="task-client" className="block text-xs font-medium">Klien / Proyek</label>
              <input
                id="task-client"
                type="text"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
              />
            </div>
            <div>
              <label htmlFor="task-assignee" className="block text-xs font-medium">Penanggung Jawab</label>
              <select
                id="task-assignee"
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
              >
                {FOUNDERS.map((founder) => (
                  <option key={founder.name} value={founder.name}>{founder.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="task-priority" className="block text-xs font-medium">Prioritas</label>
              <select
                id="task-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
              >
                <option value="Rendah">Rendah</option>
                <option value="Sedang">Sedang</option>
                <option value="Tinggi">Tinggi</option>
              </select>
            </div>
            <div>
              <label htmlFor="task-due" className="block text-xs font-medium">Target Selesai</label>
              <input
                id="task-due"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm outline-none ${inputClass}`}
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className={`min-h-[40px] cursor-pointer rounded-lg border px-4 text-xs font-medium ${
                isDark ? "border-[#2B3344]" : "border-[#CBD5E1]"
              }`}
            >
              Batal
            </button>
            <button
              type="submit"
              className="min-h-[40px] cursor-pointer rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Tambah ke Backlog
            </button>
          </div>
        </form>
      )}

      {/* Board columns */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {COLUMNS.map((column, colIndex) => {
          const columnTasks = tasks.filter((task) => task.status === column);
          return (
            <section
              key={column}
              className={`flex min-h-[260px] flex-col rounded-2xl border p-4 ${cardClass}`}
            >
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-xs font-semibold tracking-wide">{column}</h2>
                <span
                  className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                    isDark ? "bg-[#232936] text-[#CBD5E1]" : "bg-[#F1F5F9] text-[#334155]"
                  }`}
                >
                  {columnTasks.length}
                </span>
              </div>

              <div className="flex-1 space-y-3">
                {columnTasks.length === 0 ? (
                  <p className={`rounded-xl border border-dashed px-3 py-6 text-center text-xs ${isDark ? "border-[#232936] text-[#64748B]" : "border-[#CBD5E1] text-[#64748B]"}`}>
                    Belum ada tugas
                  </p>
                ) : (
                  columnTasks.map((task) => (
                    <article
                      key={task.id}
                      className={`rounded-xl border p-3.5 ${
                        isDark ? "border-[#232936] bg-[#171B24]" : "border-[#E2E8F0] bg-[#FAF9F5]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                            task.priority === "Tinggi"
                              ? "bg-red-500/15 text-red-400"
                              : task.priority === "Sedang"
                                ? "bg-amber-500/15 text-amber-400"
                                : isDark
                                  ? "bg-[#232936] text-[#CBD5E1]"
                                  : "bg-[#E2E8F0] text-[#334155]"
                          }`}
                        >
                          {task.priority}
                        </span>
                        <button
                          type="button"
                          onClick={() => onDeleteTask(task.id)}
                          aria-label={`Hapus tugas ${task.title}`}
                          className={`cursor-pointer rounded p-1 hover:text-red-400 ${mutedClass}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <h3 className="mt-2 text-sm font-semibold leading-5">{task.title}</h3>
                      <p className={`mt-1 text-xs ${mutedClass}`}>{task.client}</p>
                      <div className={`mt-3 flex items-center justify-between text-[11px] ${mutedClass}`}>
                        <span className="truncate pr-2">{task.assignee.split(" ")[0]}</span>
                        <span className="shrink-0 font-mono">{formatMinutes(task.loggedMinutes)}</span>
                      </div>
                      <div className={`mt-3 flex items-center justify-between border-t pt-2.5 ${isDark ? "border-[#232936]" : "border-[#E2E8F0]"}`}>
                        <button
                          type="button"
                          disabled={colIndex === 0}
                          onClick={() => onMoveTask(task.id, COLUMNS[colIndex - 1])}
                          aria-label={`Geser ${task.title} ke kolom sebelumnya`}
                          className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border disabled:cursor-not-allowed disabled:opacity-35 ${
                            isDark ? "border-[#2B3344] hover:bg-[#232936]" : "border-[#CBD5E1] hover:bg-white"
                          }`}
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <span className={`font-mono text-[10px] ${mutedClass}`}>{task.dueDate}</span>
                        <button
                          type="button"
                          disabled={colIndex === COLUMNS.length - 1}
                          onClick={() => onMoveTask(task.id, COLUMNS[colIndex + 1])}
                          aria-label={`Geser ${task.title} ke kolom berikutnya`}
                          className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border disabled:cursor-not-allowed disabled:opacity-35 ${
                            isDark ? "border-[#2B3344] hover:bg-[#232936]" : "border-[#CBD5E1] hover:bg-white"
                          }`}
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

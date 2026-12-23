import { cn } from "@/lib/utils";

export type BadgeProps = {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

export function Badge({ children, tone = "light", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]",
        tone === "light" ? "text-text-dark-muted" : "text-sky-glow/90",
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", tone === "light" ? "bg-teal" : "bg-sky-glow")} aria-hidden="true" />
      {children}
    </span>
  );
}

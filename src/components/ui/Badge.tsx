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
        "inline-flex items-center gap-2 font-mono text-[13px] font-semibold uppercase tracking-[0.08em]",
        tone === "light" ? "text-[#0F766E]" : "text-[#7DD3FC]",
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", tone === "light" ? "bg-[#0EA5A4]" : "bg-[#38BDF8]")} aria-hidden="true" />
      {children}
    </span>
  );
}

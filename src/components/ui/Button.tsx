import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "sm";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#0EA5A4] text-[#042F2E] hover:bg-[#0F766E] hover:text-white focus-visible:outline-[#0EA5A4] shadow-[0_10px_28px_rgba(14,165,164,0.22)]",
  secondary:
    "bg-transparent text-[#F8FAFC] border border-white/20 hover:bg-white/10 hover:border-white/35 focus-visible:outline-[#7DD3FC]",
  ghost:
    "bg-transparent text-[#0F172A] hover:bg-[#0A192F]/5 focus-visible:outline-[#0EA5A4]",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "px-7 py-3.5 text-[15px]",
  sm: "px-5 py-2.5 text-[14px]",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full font-body font-semibold tracking-[0.01em] transition-all duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60",
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

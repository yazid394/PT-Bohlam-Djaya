import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const inputId = id || props.name;
    return (
      <div className="space-y-2">
        <label htmlFor={inputId} className="block text-[14px] font-semibold tracking-[0.01em] text-[#1E293B]">
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={cn("underline-field", error && "error", className)}
          {...props}
        />
        {error ? <p className="text-[13px] leading-6 text-red-600">{error}</p> : null}
      </div>
    );
  },
);

Input.displayName = "Input";

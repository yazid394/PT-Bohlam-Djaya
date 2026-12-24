import * as React from "react";
import { cn } from "@/lib/utils";

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  error?: string;
  options: string[];
  placeholder?: string;
};

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, className, id, options, placeholder, ...props }, ref) => {
    const inputId = id || props.name;
    return (
      <div className="space-y-2">
        <label htmlFor={inputId} className="block text-[14px] font-semibold tracking-[0.01em] text-[#1E293B]">
          {label}
        </label>
        <select
          ref={ref}
          id={inputId}
          className={cn("underline-field pr-8", error && "error", className)}
          {...props}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {error ? <p className="text-[13px] leading-6 text-red-600">{error}</p> : null}
      </div>
    );
  },
);

Select.displayName = "Select";

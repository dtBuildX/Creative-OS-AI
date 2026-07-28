import { forwardRef } from "react";
import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }>(
  ({ className, label, error, id, ...props }, ref) => (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-[13px] font-medium text-ink-soft">{label}</label>}
      <input
        ref={ref}
        id={id}
        className={cn(
          "h-9 rounded-lg border border-border bg-surface-2 px-3 text-sm text-ink placeholder:text-ink-faint outline-none transition-colors focus:border-iris",
          error && "border-danger",
          className
        )}
        {...props}
      />
      {error && <span className="text-[12px] text-danger">{error}</span>}
    </div>
  )
);
Input.displayName = "Input";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }>(
  ({ className, label, id, ...props }, ref) => (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-[13px] font-medium text-ink-soft">{label}</label>}
      <textarea
        ref={ref}
        id={id}
        className={cn("min-h-[88px] rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm text-ink placeholder:text-ink-faint outline-none transition-colors focus:border-iris", className)}
        {...props}
      />
    </div>
  )
);
Textarea.displayName = "Textarea";

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement> & { label?: string }>(
  ({ className, label, id, children, ...props }, ref) => (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-[13px] font-medium text-ink-soft">{label}</label>}
      <div className="relative">
        <select
          ref={ref}
          id={id}
          className={cn("h-9 w-full appearance-none rounded-lg border border-border bg-surface-2 px-3 pr-8 text-sm text-ink outline-none transition-colors focus:border-iris", className)}
          {...props}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-faint" />
      </div>
    </div>
  )
);
Select.displayName = "Select";

export function Breadcrumbs({ items }: { items: string[] }) {
  return (
    <div className="flex items-center gap-1.5 text-[13px] text-ink-faint">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span>/</span>}
          <span className={i === items.length - 1 ? "text-ink font-medium" : ""}>{item}</span>
        </span>
      ))}
    </div>
  );
}

import React from "react";
import { cn } from "@/lib/utils";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function FormInput({
  label,
  error,
  className,
  ...props
}: FormInputProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-muted-foreground ml-1">
        {label}
      </label>
      <input
        className={cn(
          "w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all placeholder:text-muted-foreground/30",
          error && "border-rose-500/50 focus:ring-rose-500/40",
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-rose-400 ml-1">{error}</p>}
    </div>
  );
}

interface FormSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
  error?: string;
}

export function FormSelect({
  label,
  options,
  error,
  className,
  ...props
}: FormSelectProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-muted-foreground ml-1">
        {label}
      </label>
      <select
        className={cn(
          "w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all appearance-none cursor-pointer",
          error && "border-rose-500/50 focus:ring-rose-500/40",
          className
        )}
        {...props}
      >
        <option value="" disabled className="bg-background">
          Select {label}
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-background">
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-rose-400 ml-1">{error}</p>}
    </div>
  );
}

interface FormGroupProps {
  label: string;
  children: React.ReactNode;
  className?: string;
}

export function FormGroup({ label, children, className }: FormGroupProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-sm font-black uppercase tracking-widest text-primary/80 border-b border-white/5 pb-2 mb-4">
        {label}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{children}</div>
    </div>
  );
}

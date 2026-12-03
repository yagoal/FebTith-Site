import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, id, className, ...props },
  ref
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  const describedBy = [error ? errorId : null, hint ? hintId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={inputId}
        className="text-[length:var(--text-sm)] font-medium text-[var(--text-primary)]"
      >
        {label}
      </label>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        className={cn(
          "min-h-[44px] w-full rounded-[var(--radius-md)] border bg-[var(--bg-input)] px-3.5 py-2.5 text-[length:var(--text-body)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 transition-[border-color,box-shadow] duration-[140ms] ease-out",
          error
            ? "border-[var(--status-danger)]"
            : "border-[var(--border-ornate)] hover:border-[var(--border-gold)] focus:border-[var(--accent-gold)]",
          className
        )}
        {...props}
      />
      {hint && !error && (
        <p id={hintId} className="text-[length:var(--text-sm)] text-[var(--text-muted)]">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="text-[length:var(--text-sm)] text-[var(--status-danger)]"
        >
          {error}
        </p>
      )}
    </div>
  );
});

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, id, className, ...props },
  ref
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <label
      htmlFor={inputId}
      className={cn(
        "inline-flex min-h-[44px] cursor-pointer items-center gap-3 text-[length:var(--text-sm)] text-[var(--text-muted)] select-none hover:text-[var(--text-primary)]",
        className
      )}
    >
      <input
        ref={ref}
        id={inputId}
        type="checkbox"
        className="h-4 w-4 rounded-[var(--radius-sm)] border border-[var(--border-ornate)] bg-[var(--bg-input)] accent-[var(--accent-gold)]"
        {...props}
      />
      <span>{label}</span>
    </label>
  );
});

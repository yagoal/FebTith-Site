import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";
import Link, { type LinkProps } from "next/link";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "discord" | "google";
export type ButtonSize = "md" | "lg";

const baseClasses =
  "febtith-btn inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-md)] font-[family-name:var(--font-sans)] font-semibold select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap";

const sizeClasses: Record<ButtonSize, string> = {
  md: "min-h-[44px] px-5 py-2.5 text-[length:var(--text-sm)]",
  lg: "min-h-[48px] px-6 py-3 text-[length:var(--text-body)]",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "febtith-gold-fill border border-[var(--accent-gold)] shadow-[var(--shadow-gold-glow)]",
  secondary:
    "bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-ornate)] hover:border-[var(--accent-gold)] hover:bg-[var(--bg-surface-elevated)]",
  ghost:
    "bg-transparent text-[var(--text-primary)] border border-transparent hover:text-[var(--accent-gold)] hover:bg-[var(--accent-gold-subtle)]",
  discord:
    "bg-[var(--oauth-discord-bg)] text-[var(--text-primary)] border border-[var(--oauth-discord-border)] hover:brightness-110",
  google:
    "bg-[var(--oauth-google-bg)] text-[var(--text-primary)] border border-[var(--oauth-google-border)] hover:border-[var(--border-gold)] hover:bg-[var(--bg-surface-elevated)]",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        baseClasses,
        sizeClasses[size],
        variantClasses[variant],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export interface ButtonLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">,
    Pick<LinkProps, "href" | "prefetch"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        baseClasses,
        sizeClasses[size],
        variantClasses[variant],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

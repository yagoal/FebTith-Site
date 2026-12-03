import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Disciplina tipográfica do FebTith:
 * - Display (<h1> do hero): livre para escala arquitetural
 * - 3 tamanhos fixos no corpo da página:
 *   1. Heading (--text-heading)
 *   2. Body (--text-body, 16px)
 *   3. Small / Meta (--text-sm, 14px, nunca < 13px)
 */

interface TextProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

export function DisplayHeading({ children, className, ...props }: TextProps) {
  return (
    <h1
      className={cn(
        "font-[family-name:var(--font-display)] text-[length:var(--text-display)] font-normal leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-[var(--text-primary)]",
        className
      )}
      {...props}
    >
      {children}
    </h1>
  );
}

export function SectionHeading({
  children,
  className,
  as: Tag = "h2",
  ...props
}: TextProps & { as?: "h2" | "h3" }) {
  return (
    <Tag
      className={cn(
        "font-[family-name:var(--font-display)] text-[length:var(--text-heading)] font-normal leading-[var(--leading-heading)] tracking-[var(--tracking-heading)] text-[var(--text-primary)]",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function CardTitle({
  children,
  className,
  as: Tag = "h3",
  ...props
}: TextProps & { as?: "h3" | "h4" }) {
  return (
    <Tag
      className={cn(
        "font-[family-name:var(--font-sans)] text-[length:var(--text-body)] font-semibold leading-[1.35] text-[var(--text-primary)]",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function Prose({
  children,
  muted = false,
  className,
  ...props
}: TextProps & { muted?: boolean }) {
  return (
    <p
      className={cn(
        "max-w-[62ch] font-[family-name:var(--font-sans)] text-[length:var(--text-body)] leading-[var(--leading-body)]",
        muted ? "text-[var(--text-muted)]" : "text-[var(--text-primary)]",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}

export function MetaText({
  children,
  tone = "muted",
  className,
  ...props
}: TextProps & { tone?: "muted" | "gold" | "primary" }) {
  return (
    <p
      className={cn(
        "font-[family-name:var(--font-sans)] text-[length:var(--text-sm)] leading-[var(--leading-sm)]",
        tone === "gold" && "text-[var(--accent-gold)]",
        tone === "primary" && "text-[var(--text-primary)]",
        tone === "muted" && "text-[var(--text-muted)]",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  narrow?: boolean;
}

export function Container({
  children,
  narrow = false,
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-[var(--container-px)]",
        narrow ? "max-w-[760px]" : "max-w-[var(--container-max)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  surface?: "void" | "section";
  bordered?: boolean;
  compact?: boolean;
}

export function Section({
  children,
  surface = "void",
  bordered = false,
  compact = false,
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        surface === "section" ? "bg-[var(--bg-section)]" : "bg-[var(--bg-void)]",
        bordered && "border-t border-[var(--border-subtle)]",
        compact ? "py-12 md:py-16" : "py-[var(--section-py)]",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}

export function HairlineDivider({ className }: { className?: string }) {
  return (
    <hr
      className={cn(
        "h-px w-full border-0 bg-gradient-to-r from-transparent via-[var(--border-ornate)] to-transparent",
        className
      )}
    />
  );
}

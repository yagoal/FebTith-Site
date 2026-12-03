import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
  padding?: "md" | "lg" | "none";
}

const paddingClasses = {
  none: "",
  md: "p-6",
  lg: "p-6 md:p-8",
};

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { children, interactive = false, padding = "md", className, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        "rounded-[var(--radius-lg)] border border-[var(--border-ornate)] bg-[var(--bg-surface)]",
        interactive && "febtith-card-interactive",
        paddingClasses[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

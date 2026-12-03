"use client";

import { useState } from "react";
import { Download, Lock, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";

export interface LauncherSoonButtonProps {
  /** Se o download público estiver liberado, vira link ativo */
  downloadUrl?: string | null;
  size?: "md" | "lg";
  fullWidth?: boolean;
  className?: string;
}

/**
 * Botão "Baixar launcher" bloqueado com efeito hover/focus suave para "Em breve..."
 * Quando `downloadUrl` for preenchido via feature flag, converte-se em download ativo.
 */
export function LauncherSoonButton({
  downloadUrl = null,
  size = "md",
  fullWidth = false,
  className,
}: LauncherSoonButtonProps) {
  const [revealed, setRevealed] = useState(false);

  if (downloadUrl) {
    return (
      <a
        href={downloadUrl}
        className={cn(
          "febtith-btn febtith-gold-fill inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-md)] border border-[var(--accent-gold)] font-[family-name:var(--font-sans)] font-semibold shadow-[var(--shadow-gold-glow)] whitespace-nowrap",
          size === "lg"
            ? "min-h-[48px] px-6 py-3 text-[length:var(--text-body)]"
            : "min-h-[44px] px-5 py-2.5 text-[length:var(--text-sm)]",
          fullWidth && "w-full",
          className
        )}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>Baixar launcher</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-disabled="true"
      aria-label="Baixar launcher — disponível em breve para Windows"
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onFocus={() => setRevealed(true)}
      onBlur={() => setRevealed(false)}
      onClick={() => setRevealed((prev) => !prev)}
      className={cn(
        "group relative inline-flex cursor-not-allowed items-center justify-center overflow-hidden rounded-[var(--radius-md)] border font-[family-name:var(--font-sans)] font-semibold select-none whitespace-nowrap transition-[border-color,background-color,box-shadow,color] duration-[200ms] ease-out",
        size === "lg"
          ? "min-h-[48px] min-w-[204px] px-6 py-3 text-[length:var(--text-body)]"
          : "min-h-[44px] min-w-[178px] px-5 py-2.5 text-[length:var(--text-sm)]",
        revealed
          ? "border-[var(--accent-gold)] bg-[var(--accent-gold-subtle)] text-[var(--accent-gold)] shadow-[0_0_24px_-6px_rgba(207,176,118,0.42)]"
          : "border-[var(--border-ornate)] bg-[var(--bg-surface)]/80 text-[var(--text-muted)]",
        fullWidth && "w-full",
        className
      )}
    >
      {/* Estado padrão: Baixar launcher */}
      <span
        className={cn(
          "inline-flex items-center gap-2 transition-[transform,opacity] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          revealed ? "-translate-y-6 opacity-0" : "translate-y-0 opacity-100"
        )}
      >
        <Lock className="h-4 w-4 shrink-0 text-[var(--accent-bronze)]" aria-hidden="true" />
        <span>Baixar launcher</span>
      </span>

      {/* Estado hover/focus/tap: Em breve... */}
      <span
        aria-hidden={!revealed}
        className={cn(
          "absolute inset-0 inline-flex items-center justify-center gap-2 text-[var(--accent-gold)] transition-[transform,opacity] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          revealed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        )}
      >
        <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Em breve...</span>
      </span>
    </button>
  );
}

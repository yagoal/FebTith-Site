"use client";

import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/Card";
import { MetaText } from "@/components/ui/Typography";

export interface LoreWordHighlightProps {
  text: string;
  goldPhrase?: string;
  showManualScrub?: boolean;
}

export function LoreWordHighlight({
  text,
  goldPhrase = "Árvore dos Reis Caídos",
  showManualScrub = false,
}: LoreWordHighlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.35);
  const [manualOverride, setManualOverride] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || manualOverride !== null) return;

    let rafId = 0;

    function updateProgress() {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 900;
      const start = viewportH * 0.85;
      const end = viewportH * 0.25;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress(clamped);
    }

    function onScroll() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    }

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion, manualOverride]);

  const progress = reducedMotion ? 1 : manualOverride ?? scrollProgress;
  const words = text.split(" ");
  const goldTokens = goldPhrase.toLowerCase().split(" ");

  function isGoldWord(index: number): boolean {
    for (let offset = 0; offset < goldTokens.length; offset++) {
      const startIdx = index - offset;
      if (startIdx < 0 || startIdx + goldTokens.length > words.length) continue;
      const slice = words
        .slice(startIdx, startIdx + goldTokens.length)
        .map((w) => w.replace(/[.,;:!?]/g, "").toLowerCase());
      if (slice.every((w, i) => w === goldTokens[i])) {
        return true;
      }
    }
    return false;
  }

  return (
    <Card ref={containerRef} padding="lg" className="relative overflow-hidden bg-[var(--bg-void)]">
      {/* Linha de progresso dourada no topo do card */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-[var(--border-subtle)]"
      >
        <div
          className="h-full bg-gradient-to-r from-[var(--accent-bronze)] via-[var(--accent-gold)] to-[#F5E0AC] transition-[width] duration-[120ms] ease-out"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <p className="text-[length:var(--text-body)] font-semibold text-[var(--text-primary)]">
            Scroll moment — Iluminação progressiva da Lore
          </p>
          <MetaText>
            Role a página ou arraste o controle ao lado para acender cada frase da crônica.
          </MetaText>
        </div>

        {showManualScrub && (
          <div className="flex items-center gap-3">
            <label
              htmlFor="lore-scrub"
              className="text-[length:var(--text-sm)] text-[var(--text-muted)]"
            >
              Progresso
            </label>
            <input
              id="lore-scrub"
              type="range"
              min={0}
              max={100}
              value={Math.round(progress * 100)}
              onChange={(e) => setManualOverride(Number(e.target.value) / 100)}
              className="h-2 w-36 cursor-pointer accent-[var(--accent-gold)]"
            />
            <span className="w-10 text-right tabular-nums text-[length:var(--text-sm)] font-semibold text-[var(--accent-gold)]">
              {Math.round(progress * 100)}%
            </span>
            {manualOverride !== null && (
              <button
                type="button"
                onClick={() => setManualOverride(null)}
                className="cursor-pointer text-[length:var(--text-sm)] font-medium text-[var(--accent-gold)] hover:underline"
              >
                Usar scroll
              </button>
            )}
          </div>
        )}
      </div>

      <p className="max-w-[34ch] font-[family-name:var(--font-display)] text-[length:clamp(1.625rem,3vw,2.5rem)] leading-[1.28] tracking-[var(--tracking-heading)]">
        {words.map((word, index) => {
          const threshold = index / Math.max(1, words.length - 1);
          const lit = progress >= threshold * 0.92;
          const isGold = isGoldWord(index);

          return (
            <span
              key={`${word}-${index}`}
              className="transition-[color,text-shadow] duration-[260ms] ease-out"
              style={{
                color: lit
                  ? isGold
                    ? "#E8CA8C"
                    : "var(--text-primary)"
                  : "#3E3C34",
                textShadow:
                  lit && isGold
                    ? "0 0 26px rgba(207, 176, 118, 0.45)"
                    : "none",
              }}
            >
              {word}
              {index < words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </p>
    </Card>
  );
}

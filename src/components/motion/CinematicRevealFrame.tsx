"use client";

import { useState, type PointerEvent } from "react";
import { RotateCcw } from "lucide-react";
import { assetPath } from "@/lib/assetPath";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MetaText } from "@/components/ui/Typography";

export interface CinematicRevealFrameProps {
  src: string;
  alt: string;
  title?: string;
  description?: string;
  showReplay?: boolean;
}

/**
 * Moldura cinematográfica dark fantasy com foco de luz suave acompanhando o ponteiro.
 */
export function CinematicRevealFrame({
  src,
  alt,
  title,
  description,
  showReplay = false,
}: CinematicRevealFrameProps) {
  const [runKey, setRunKey] = useState(0);
  const [torch, setTorch] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setTorch({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  }

  const hasHeader = Boolean(title || description || showReplay);

  return (
    <Card padding={hasHeader ? "lg" : "none"} className="bg-[var(--bg-void)] overflow-hidden">
      {hasHeader && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div>
            {title && (
              <p className="text-[length:var(--text-body)] font-semibold text-[var(--text-primary)]">
                {title}
              </p>
            )}
            {description && <MetaText>{description}</MetaText>}
          </div>
          {showReplay && (
            <Button variant="secondary" size="md" onClick={() => setRunKey((k) => k + 1)}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reproduzir revelação</span>
            </Button>
          )}
        </div>
      )}

      <div
        key={runKey}
        onPointerMove={handleMove}
        onPointerLeave={() => setTorch((t) => ({ ...t, active: false }))}
        className="febtith-curtain-reveal group relative aspect-video w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-ornate)] bg-[var(--bg-void)]"
      >
        {/* Camada base atmosférica */}
        <img
          src={assetPath(src)}
          alt={alt}
          className="febtith-curtain-img h-full w-full object-cover object-bottom brightness-[0.68] contrast-[1.06] saturate-[0.82] transition-[transform,filter] duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />

        {/* Camada iluminada pelo foco quente */}
        <img
          src={assetPath(src)}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom brightness-[1.12] contrast-[1.06] saturate-[1.15] transition-[opacity,transform] duration-[320ms] ease-out group-hover:scale-[1.03]"
          style={{
            opacity: torch.active ? 1 : 0,
            maskImage: `radial-gradient(circle 260px at ${torch.x}% ${torch.y}%, #000 0%, rgba(0,0,0,0.85) 45%, transparent 100%)`,
            WebkitMaskImage: `radial-gradient(circle 260px at ${torch.x}% ${torch.y}%, #000 0%, rgba(0,0,0,0.85) 45%, transparent 100%)`,
          }}
        />

        {/* Halo quente de tocha */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-[opacity] duration-[240ms] ease-out"
          style={{
            opacity: torch.active ? 1 : 0,
            background: `radial-gradient(circle 280px at ${torch.x}% ${torch.y}%, rgba(222, 194, 139, 0.2), rgba(170, 133, 75, 0.05) 52%, transparent 78%)`,
          }}
        />

        {/* Vinheta cinematográfica */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A09]/70 via-transparent to-[#090A09]/20"
        />
      </div>
    </Card>
  );
}

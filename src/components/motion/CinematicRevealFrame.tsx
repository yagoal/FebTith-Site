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
  title: string;
  description: string;
}

/**
 * Revelação Cinematográfica de Cenário (Dark Fantasy):
 * - Entrada por cortina (clip-path) + zoom cinematográfico 1.08 -> 1.0
 * - No hover (desktop), um feixe de tocha dourado acende cor e contraste da cena
 *   onde o cursor aponta, enquanto o resto permanece na penumbra sombria.
 */
export function CinematicRevealFrame({
  src,
  alt,
  title,
  description,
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

  return (
    <Card padding="lg" className="bg-[var(--bg-void)]">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <p className="text-[length:var(--text-body)] font-semibold text-[var(--text-primary)]">
            {title}
          </p>
          <MetaText>{description}</MetaText>
        </div>
        <Button variant="secondary" size="md" onClick={() => setRunKey((k) => k + 1)}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Reproduzir revelação</span>
        </Button>
      </div>

      <div
        key={runKey}
        onPointerMove={handleMove}
        onPointerLeave={() => setTorch((t) => ({ ...t, active: false }))}
        className="febtith-curtain-reveal group relative aspect-video w-full cursor-crosshair overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-ornate)] bg-[var(--bg-void)]"
      >
        {/* Camada base em penumbra sombria */}
        <img
          src={assetPath(src)}
          alt={alt}
          className="febtith-curtain-img h-full w-full object-cover object-bottom brightness-[0.42] contrast-[1.08] saturate-[0.65] transition-[transform,filter] duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />

        {/* Camada iluminada revelada pelo feixe de tocha no cursor */}
        <img
          src={assetPath(src)}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom brightness-[1.12] contrast-[1.06] saturate-[1.15] transition-[opacity,transform] duration-[320ms] ease-out group-hover:scale-[1.04]"
          style={{
            opacity: torch.active ? 1 : 0,
            maskImage: `radial-gradient(circle 240px at ${torch.x}% ${torch.y}%, #000 0%, rgba(0,0,0,0.85) 45%, transparent 100%)`,
            WebkitMaskImage: `radial-gradient(circle 240px at ${torch.x}% ${torch.y}%, #000 0%, rgba(0,0,0,0.85) 45%, transparent 100%)`,
          }}
        />

        {/* Halo quente de tocha acompanhando o ponteiro */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-[opacity] duration-[240ms] ease-out"
          style={{
            opacity: torch.active ? 1 : 0,
            background: `radial-gradient(circle 260px at ${torch.x}% ${torch.y}%, rgba(222, 194, 139, 0.22), rgba(170, 133, 75, 0.06) 52%, transparent 78%)`,
          }}
        />

        {/* Vinheta cinematográfica fixa */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A09]/85 via-transparent to-[#090A09]/30"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
          <p className="font-[family-name:var(--font-display)] text-[length:var(--text-heading)] text-[var(--text-primary)]">
            Passe o mouse para acender a cena
          </p>
        </div>
      </div>
    </Card>
  );
}

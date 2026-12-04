"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { assetPath } from "@/lib/assetPath";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MetaText } from "@/components/ui/Typography";

export interface HeroEntranceProps {
  lines: string[];
  subtitle: string;
  primaryLabel: string;
  secondaryLabel?: string;
  replayable?: boolean;
}

export function HeroEntrance({
  lines,
  subtitle,
  primaryLabel,
  secondaryLabel,
  replayable = false,
}: HeroEntranceProps) {
  const [runKey, setRunKey] = useState(0);

  return (
    <Card padding="lg" className="relative overflow-hidden bg-[var(--bg-void)]">
      {replayable && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <p className="text-[length:var(--text-body)] font-semibold text-[var(--text-primary)]">
              Entrada cinematográfica do hero
            </p>
            <MetaText className="tabular-nums">
              Máscara linha por linha + linha dourada + emblema assentando (1.1s)
            </MetaText>
          </div>
          <Button
            variant="secondary"
            size="md"
            onClick={() => setRunKey((k) => k + 1)}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reproduzir entrada</span>
          </Button>
        </div>
      )}

      <div key={runKey} className="grid items-center gap-8 py-4 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col">
            {lines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <span
                  className="febtith-mask-line block font-[family-name:var(--font-display)] text-[length:clamp(2.25rem,4.5vw,3.75rem)] leading-[1.04] tracking-[var(--tracking-display)] text-[var(--text-primary)]"
                  style={{ animationDelay: `${index * 110}ms` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </div>

          <span
            aria-hidden="true"
            className="febtith-gold-rule block h-px w-36 bg-gradient-to-r from-[var(--accent-gold)] to-transparent"
            style={{ animationDelay: `${lines.length * 110 + 40}ms` }}
          />

          <p
            className="febtith-enter max-w-[54ch] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-muted)]"
            style={{ animationDelay: `${lines.length * 110 + 160}ms` }}
          >
            {subtitle}
          </p>

          <div
            className="febtith-enter flex flex-wrap items-center gap-4 pt-1"
            style={{ animationDelay: `${lines.length * 110 + 260}ms` }}
          >
            <Button variant="primary" size="lg">
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            {secondaryLabel && (
              <Button variant="secondary" size="lg">
                {secondaryLabel}
              </Button>
            )}
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src={assetPath("/assets/brand/emblema-arvore.webp")}
            alt="Emblema da Árvore dos Reis Caídos"
            className="febtith-emblem-settle h-56 w-56 object-contain mix-blend-lighten sm:h-64 sm:w-64"
          />
        </div>
      </div>
    </Card>
  );
}

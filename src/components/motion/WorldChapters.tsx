"use client";

import { useState } from "react";
import { assetPath } from "@/lib/assetPath";
import { cn } from "@/lib/cn";
import { Card } from "@/components/ui/Card";
import { CardTitle, MetaText } from "@/components/ui/Typography";

export interface WorldChapter {
  id: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
}

export interface WorldChaptersProps {
  chapters: WorldChapter[];
}

export function WorldChapters({ chapters }: WorldChaptersProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = chapters[activeIndex] ?? chapters[0];

  return (
    <Card padding="lg" className="bg-[var(--bg-void)]">
      <div className="mb-6 border-b border-[var(--border-subtle)] pb-4">
        <p className="text-[length:var(--text-body)] font-semibold text-[var(--text-primary)]">
          Capítulos de cenário (transição crossfade + settle 1.04 → 1.0)
        </p>
        <MetaText>
          Alterna cenários de desenvolvimento no mesmo palco fixo, sem salto de layout.
        </MetaText>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div role="tablist" aria-label="Cenários de FebTith" className="flex flex-col gap-2">
          {chapters.map((chapter, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={chapter.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "flex min-h-[44px] cursor-pointer flex-col gap-1 rounded-[var(--radius-md)] border px-4 py-3.5 text-left transition-[border-color,background-color] duration-[150ms] ease-out",
                  selected
                    ? "border-[var(--accent-gold)] bg-[var(--bg-surface)]"
                    : "border-[var(--border-subtle)] bg-transparent hover:border-[var(--border-ornate)] hover:bg-[var(--bg-section)]"
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <CardTitle as="h4">{chapter.title}</CardTitle>
                  <span
                    className={cn(
                      "h-2 w-2 shrink-0 rounded-full transition-[background-color] duration-[150ms]",
                      selected ? "bg-[var(--accent-gold)]" : "bg-[var(--border-ornate)]"
                    )}
                    aria-hidden="true"
                  />
                </div>
                <MetaText>{chapter.summary}</MetaText>
              </button>
            );
          })}
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-ornate)] bg-[var(--bg-section)]">
          {chapters.map((chapter, index) => {
            const active = index === activeIndex;
            return (
              <img
                key={chapter.id}
                src={assetPath(chapter.imageSrc)}
                alt={chapter.imageAlt}
                aria-hidden={!active}
                className={cn(
                  "absolute inset-0 h-full w-full object-cover object-bottom transition-[opacity,transform] duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                  active ? "opacity-100 scale-100" : "pointer-events-none opacity-0 scale-[1.04]"
                )}
              />
            );
          })}
          {current && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090A09]/90 via-[#090A09]/40 to-transparent px-5 pt-10 pb-4">
              <p className="font-[family-name:var(--font-display)] text-[length:var(--text-body)] text-[var(--text-primary)]">
                {current.title}
              </p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

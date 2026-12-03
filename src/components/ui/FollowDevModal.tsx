"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { SocialChannelCards } from "./SocialLinks";
import { Prose, SectionHeading } from "./Typography";

export interface FollowDevModalProps {
  open: boolean;
  onClose: () => void;
}

export function FollowDevModal({ open, onClose }: FollowDevModalProps) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="follow-dev-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090A09]/85 p-4 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="febtith-enter relative w-full max-w-[920px] rounded-[var(--radius-lg)] border border-[var(--border-gold)] bg-[var(--bg-section)] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.85)] sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
          <div>
            <SectionHeading id="follow-dev-title">Acompanhe o desenvolvimento</SectionHeading>
            <Prose muted className="mt-2">
              Escolha onde acompanhar os bastidores, prévias de cenários, combate em primeira
              pessoa e novidades de FebTith.
            </Prose>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar canais oficiais"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-ornate)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-[border-color,color] duration-[150ms] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <SocialChannelCards />
      </div>
    </div>
  );
}

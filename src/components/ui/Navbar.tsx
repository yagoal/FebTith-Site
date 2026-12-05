"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Play, X } from "lucide-react";
import { assetPath } from "@/lib/assetPath";
import { cn } from "@/lib/cn";
import { siteConfig, type FebTithFeatureFlags } from "@/lib/config/features";
import { ButtonLink } from "./Button";
import { SocialIconBar } from "./SocialLinks";

export interface NavItem {
  label: string;
  href: string;
}

export interface NavbarProps {
  items?: NavItem[];
  activePath?: string;
  features?: FebTithFeatureFlags;
  /** Permite renderizar a barra estática dentro da vitrine do Design System */
  previewMode?: boolean;
}

const defaultNavItems: NavItem[] = [
  { label: "Início", href: "/#inicio" },
  { label: "O jogo", href: "/#o-jogo" },
  { label: "Desenvolvimento", href: "/#desenvolvimento" },
  { label: "Lore", href: "/lore" },
  { label: "FAQ", href: "/#faq" },
];

export function Navbar({
  items = defaultNavItems,
  activePath = "/",
  features = siteConfig.features,
  previewMode = false,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleItems: NavItem[] = [
    ...items,
    ...(features.storeEnabled ? [{ label: "Loja", href: "/loja" }] : []),
  ];

  useEffect(() => {
    if (previewMode) return;
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [previewMode]);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        previewMode
          ? "relative w-full border-b border-[var(--border-ornate)] bg-[var(--bg-void)]"
          : "sticky top-0 z-40 w-full transition-[background-color,border-color] duration-[180ms] ease-out",
        !previewMode &&
          (scrolled
            ? "border-b border-[var(--border-ornate)] bg-[var(--bg-void)]"
            : "border-b border-[var(--border-subtle)]/70 bg-[var(--bg-void)]")
      )}
    >
      <div className="mx-auto flex h-[84px] w-full max-w-[var(--container-max)] items-center justify-between gap-4 px-[var(--container-px)]">
        <Link
          href="/"
          aria-label="FebTith — página inicial"
          className="inline-flex shrink-0 items-center"
        >
          <img
            src={assetPath("/assets/brand/logo-febtith-nav.webp")}
            alt="FebTith"
            className="h-11 w-auto object-contain mix-blend-lighten sm:h-13"
          />
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {visibleItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              aria-current={activePath === item.href ? "page" : undefined}
              className="febtith-link text-[length:var(--text-sm)] font-medium whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <SocialIconBar />

          {features.accountDashboardEnabled ? (
            <ButtonLink href="/conta" prefetch={false} variant="secondary" size="md">
              Minha conta
            </ButtonLink>
          ) : features.authEnabled ? (
            <ButtonLink href="/entrar" prefetch={false} variant="primary" size="md">
              Entrar na conta
            </ButtonLink>
          ) : (
            <a
              href={siteConfig.previewVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="febtith-btn febtith-gold-fill inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--accent-gold)] px-4 py-2.5 text-[length:var(--text-sm)] font-semibold shadow-[var(--shadow-gold-glow)] whitespace-nowrap"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Ver uma prévia do jogo</span>
            </a>
          )}
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-ornate)] bg-[var(--bg-surface)] text-[var(--text-primary)] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--border-ornate)] bg-[var(--bg-void)] px-[var(--container-px)] py-6 lg:hidden">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {visibleItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center text-[length:var(--text-body)] font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[length:var(--text-sm)] text-[var(--text-muted)]">
                Canais oficiais
              </span>
              <SocialIconBar />
            </div>

            {features.accountDashboardEnabled ? (
              <ButtonLink
                href="/conta"
                prefetch={false}
                variant="secondary"
                size="md"
                fullWidth
                onClick={() => setMobileOpen(false)}
              >
                Minha conta
              </ButtonLink>
            ) : features.authEnabled ? (
              <ButtonLink
                href="/entrar"
                prefetch={false}
                variant="primary"
                size="md"
                fullWidth
                onClick={() => setMobileOpen(false)}
              >
                Entrar na conta
              </ButtonLink>
            ) : (
              <a
                href={siteConfig.previewVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="febtith-btn febtith-gold-fill inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--accent-gold)] px-5 py-2.5 text-[length:var(--text-sm)] font-semibold shadow-[var(--shadow-gold-glow)]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Ver uma prévia do jogo</span>
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

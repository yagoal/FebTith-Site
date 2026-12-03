import Link from "next/link";
import { assetPath } from "@/lib/assetPath";
import { siteConfig, type FebTithFeatureFlags } from "@/lib/config/features";
import { Container } from "./Section";
import { SocialIconBar } from "./SocialLinks";

export interface FooterProps {
  features?: FebTithFeatureFlags;
}

export function Footer({ features = siteConfig.features }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-ornate)] bg-[var(--bg-void)] py-12">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <img
              src={assetPath("/assets/brand/emblema-espada-e-raizes.png")}
              alt=""
              aria-hidden="true"
              className="h-14 w-14 object-contain mix-blend-lighten"
            />
            <div>
              <img
                src={assetPath("/assets/brand/logo-febtith-nav.png")}
                alt="FebTith"
                className="h-8 w-auto object-contain mix-blend-lighten"
              />
              <p className="mt-1 text-[length:var(--text-sm)] text-[var(--text-muted)]">
                MMORPG medieval de fantasia sombria em desenvolvimento.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <nav
              aria-label="Links do rodapé"
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              <Link href="/#o-jogo" prefetch={false} className="febtith-link text-[length:var(--text-sm)]">
                O jogo
              </Link>
              <Link
                href="/#desenvolvimento"
                prefetch={false}
                className="febtith-link text-[length:var(--text-sm)]"
              >
                Desenvolvimento
              </Link>
              <Link href="/lore" prefetch={false} className="febtith-link text-[length:var(--text-sm)]">
                Lore
              </Link>
              <Link href="/#faq" prefetch={false} className="febtith-link text-[length:var(--text-sm)]">
                FAQ
              </Link>
              {features.storeEnabled && (
                <Link href="/loja" prefetch={false} className="febtith-link text-[length:var(--text-sm)]">
                  Loja
                </Link>
              )}
              <Link
                href="/design-system"
                prefetch={false}
                className="febtith-link text-[length:var(--text-sm)] text-[var(--text-muted)]"
              >
                Design System
              </Link>
            </nav>

            <SocialIconBar />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-6 text-[length:var(--text-sm)] text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">© {year} FebTith. Todos os direitos reservados.</p>
          <p>Prévias de desenvolvimento para Windows.</p>
        </div>
      </Container>
    </footer>
  );
}

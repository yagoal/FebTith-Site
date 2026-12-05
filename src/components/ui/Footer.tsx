import Link from "next/link";
import { assetPath } from "@/lib/assetPath";
import { siteConfig, type FebTithFeatureFlags } from "@/lib/config/features";
import { Container } from "./Section";
import { SocialIconBar } from "./SocialLinks";

export interface FooterProps {
  features?: FebTithFeatureFlags;
}

/**
 * Monograma monocromático discreto da YY Solutions Tecnologia para assinatura no rodapé.
 */
function YYMonochromeMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 22"
      fill="none"
      className="h-4 w-auto shrink-0 text-current"
    >
      <path
        d="M2.5 3.5L9 12.2V18.5M15.5 3.5L9 12.2M20.5 3.5L27 12.2V18.5M33.5 3.5L27 12.2"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Footer({ features = siteConfig.features }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-ornate)] bg-[var(--bg-void)] pt-12 pb-24">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <img
              src={assetPath("/assets/brand/emblema-espada-e-raizes.webp")}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-14 w-14 object-contain mix-blend-lighten"
            />
            <div>
              <img
                src={assetPath("/assets/brand/logo-febtith-nav.webp")}
                alt="FebTith"
                loading="lazy"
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
            </nav>

            <SocialIconBar />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6 text-[length:var(--text-sm)] text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">© {year} FebTith. Todos os direitos reservados.</p>

          <a
            href={siteConfig.developer.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 text-[var(--text-muted)] transition-[color] duration-[150ms] ease-out hover:text-[var(--text-primary)]"
          >
            <YYMonochromeMark />
            <span>Site desenvolvido por {siteConfig.developer.name}</span>
          </a>
        </div>
      </Container>
    </footer>
  );
}

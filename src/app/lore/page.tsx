import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { assetPath } from "@/lib/assetPath";
import { AtmosphereCanvas } from "@/components/motion";
import {
  ButtonLink,
  Card,
  CardTitle,
  Container,
  DisplayHeading,
  Footer,
  HairlineDivider,
  MediaFrame,
  MetaText,
  Navbar,
  Prose,
  Section,
  SectionHeading,
  SocialChannelCards,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "Lore — A Árvore dos Reis Caídos",
  description:
    "Leia a lore oficial de FebTith: o rito da Árvore dos Reis Caídos, a Vila do Juramento e os Campos do Primeiro Juramento.",
  keywords: [
    "FebTith lore",
    "história FebTith",
    "Árvore dos Reis Caídos",
    "Campos do Primeiro Juramento",
    "Vila do Juramento",
    "MMORPG fantasia sombria",
  ],
  alternates: {
    canonical: "/lore/",
  },
  openGraph: {
    title: "Lore de FebTith — A Árvore dos Reis Caídos",
    description:
      "Quando um rei morre em FebTith, ele é enterrado entre as raízes da Árvore dos Reis Caídos. Conheça os primeiros registros oficiais do mundo.",
    images: [
      {
        url: assetPath("/assets/og-febtith.jpg"),
        width: 1200,
        height: 630,
        alt: "FebTith — A Árvore dos Reis Caídos",
      },
    ],
  },
};

export default function LorePage() {
  return (
    <div className="min-h-dvh bg-[var(--bg-void)] text-[var(--text-primary)]">
      <Navbar activePath="/lore" />

      <main id="conteudo-principal">
        {/* Abertura da Lore */}
        <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-void)]">
          <AtmosphereCanvas particleCount={48} className="rounded-none border-0">
            <Container className="py-14 md:py-20">
              <div className="mb-8">
                <ButtonLink href="/" prefetch={false} variant="ghost" size="md">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Voltar para a página inicial</span>
                </ButtonLink>
              </div>

              <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="flex flex-col gap-6">
                  <DisplayHeading className="febtith-enter">
                    A Árvore dos Reis Caídos
                  </DisplayHeading>
                  <span
                    aria-hidden="true"
                    className="febtith-gold-rule block h-px w-36 bg-gradient-to-r from-[var(--accent-gold)] to-transparent"
                  />
                  <Prose muted className="febtith-enter-delay-1">
                    Os primeiros registros confirmados do mundo de FebTith. Esta página reúne os
                    textos oficiais da história conforme novos capítulos são revelados pela equipe.
                  </Prose>
                </div>

                <div className="flex justify-center lg:justify-end">
                  <img
                    src={assetPath("/assets/brand/emblema-arvore.webp")}
                    alt="Emblema da Árvore dos Reis Caídos"
                    className="febtith-emblem-settle h-64 w-64 object-contain mix-blend-lighten sm:h-72 sm:w-72"
                  />
                </div>
              </div>
            </Container>
          </AtmosphereCanvas>
        </section>

        {/* Crônica Principal */}
        <Section surface="section">
          <Container narrow>
            <article className="flex flex-col gap-8">
              <Card padding="lg" className="border-[var(--border-gold)] bg-[var(--bg-void)]">
                <p className="font-[family-name:var(--font-display)] text-[length:clamp(1.5rem,2.8vw,2.25rem)] leading-[1.35] text-[var(--text-primary)]">
                  Quando um rei morre em FebTith, ele é enterrado entre as raízes da{" "}
                  <span className="text-[var(--accent-gold)]">Árvore dos Reis Caídos</span>. O rito
                  existe para impedir que a loucura tome quem assume a coroa. A origem da árvore
                  permanece um mistério.
                </p>
              </Card>

              <HairlineDivider />

              <div className="flex flex-col gap-4">
                <SectionHeading>Campos do Primeiro Juramento</SectionHeading>
                <Prose muted>
                  A Vila do Juramento e seus arredores marcam o primeiro percurso em construção
                  dentro do mundo de FebTith. Caminhos de terra, vegetação fechada e uma travessia
                  de ponte conectam o ponto inicial da jornada ao restante dos Campos do Primeiro
                  Juramento.
                </Prose>
                <Prose muted>
                  Além da vila, as prévias já revelam dunas áridas, um campo aberto diante de uma
                  fortaleza de pedra, um vale cortado por rio e câmaras subterrâneas iluminadas por
                  velas — regiões que receberão nomes e crônicas próprias à medida que o mapa
                  avança.
                </Prose>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <MediaFrame
                  src="/assets/game/02-campo-e-fortaleza.jpg"
                  alt="Fortaleza medieval ao fundo de um campo aberto em FebTith"
                  ratio="16/9"
                  objectPosition="bottom"
                />
                <MediaFrame
                  src="/assets/game/10-altar-subterraneo.jpg"
                  alt="Altar subterrâneo cercado por velas acesas em FebTith"
                  ratio="16/9"
                  objectPosition="bottom"
                />
              </div>

              <Card padding="lg" className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Novos capítulos em preparação</CardTitle>
                  <MetaText className="mt-1">
                    Novos registros sobre a origem da árvore e as regiões de FebTith serão
                    publicados aqui e nos canais oficiais.
                  </MetaText>
                </div>
                <ButtonLink href="/#desenvolvimento" prefetch={false} variant="secondary" size="md">
                  <span>Ver desenvolvimento</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </Card>
            </article>
          </Container>
        </Section>

        {/* Canais Oficiais */}
        <Section surface="void" bordered>
          <Container>
            <div className="mb-8 max-w-[65ch]">
              <SectionHeading>Acompanhe as crônicas nas redes</SectionHeading>
              <Prose muted className="mt-2">
                Siga os canais oficiais para acompanhar as próximas revelações da história e do
                desenvolvimento.
              </Prose>
            </div>
            <SocialChannelCards />
          </Container>
        </Section>
      </main>

      <Footer />
    </div>
  );
}

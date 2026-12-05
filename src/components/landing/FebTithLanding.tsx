"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { ArrowRight, Compass, Layers, Play, Shield, Swords } from "lucide-react";
import { siteConfig } from "@/lib/config/features";
import {
  AtmosphereCanvas,
  CinematicRevealFrame,
  LoreWordHighlight,
} from "@/components/motion";
import { RelicLoader } from "@/components/three/RelicLoader";
import {
  Accordion,
  Button,
  ButtonLink,
  Card,
  CardTitle,
  Container,
  DisplayHeading,
  Footer,
  HairlineDivider,
  LauncherSoonButton,
  MediaFrame,
  MetaText,
  Navbar,
  Prose,
  Section,
  SectionHeading,
  SocialChannelCards,
  SocialIconBar,
  Tabs,
  type AccordionItemData,
} from "@/components/ui";
import { FollowDevModal } from "@/components/ui/FollowDevModal";

const RelicMedallion3D = dynamic(
  () => import("@/components/three/RelicMedallion3D").then((mod) => mod.RelicMedallion3D),
  {
    ssr: false,
    loading: () => (
      <RelicLoader
        className="h-[340px] sm:h-[440px] lg:h-[480px]"
        label="Preparando relíquia 3D de FebTith"
      />
    ),
  }
);

const WorldPortal3D = dynamic(
  () => import("@/components/three/WorldPortal3D").then((mod) => mod.WorldPortal3D),
  {
    ssr: false,
    loading: () => (
      <RelicLoader
        className="aspect-video"
        label="Preparando portal de cenários de FebTith"
      />
    ),
  }
);

const alreadyBuiltItems = [
  {
    icon: Compass,
    title: "Cenários em construção",
    description:
      "As prévias já reúnem dunas, campo com fortaleza, vale cortado por rio e um interior subterrâneo iluminado por velas.",
  },
  {
    icon: Layers,
    title: "Primeiro percurso na Vila do Juramento",
    description:
      "A Vila do Juramento e seus arredores contam com trecho jogável de desenvolvimento, caminhos, vegetação e travessia de ponte testada no editor.",
  },
  {
    icon: Swords,
    title: "Personagens, armaduras e interface",
    description:
      "Modelos de personagem, armaduras medievais e a interface inicial de vida, estamina e seleção já aparecem nas capturas de desenvolvimento.",
  },
  {
    icon: Shield,
    title: "Launcher para Windows",
    description:
      "Versão inicial do launcher dedicada a Windows com telas de visão geral, novidades, atualizações e configurações.",
  },
];

const nextMilestones = [
  {
    title: "Refinar o percurso inicial",
    description:
      "Avançar no acabamento da vila, dos acessos e da paisagem nos Campos do Primeiro Juramento.",
  },
  {
    title: "Expandir o mundo por etapas",
    description:
      "Dar continuidade às regiões, às rotas que as conectam e aos pontos de interesse do mapa.",
  },
  {
    title: "Desempenho e multiplayer",
    description:
      "Medir o desempenho dos cenários em tempo real e continuar a validação da integração multiplayer e do sistema de contas.",
  },
];

const galleryShots = [
  {
    src: "/assets/game/07-personagem-junto-a-casa.jpg",
    alt: "Guerreiro com armadura e escudo diante de casa medieval na Vila do Juramento",
    position: "bottom" as const,
  },
  {
    src: "/assets/game/03-personagem-01.jpg",
    alt: "Tela inicial de seleção de personagem com detalhes de rosto e interface medieval",
    position: "center" as const,
  },
  {
    src: "/assets/game/06-casa-ao-entardecer.jpg",
    alt: "Casa medieval com poço ao entardecer cercada por montanhas em FebTith",
    position: "bottom" as const,
  },
  {
    src: "/assets/game/08-encosta.jpg",
    alt: "Encosta e terreno montanhoso em desenvolvimento no mapa de FebTith",
    position: "bottom" as const,
  },
];

const faqItems: AccordionItemData[] = [
  {
    id: "o-que-e",
    question: "O que é FebTith?",
    answer:
      "Um MMORPG medieval de fantasia sombria em desenvolvimento, com foco em exploração e combate principalmente em primeira pessoa.",
  },
  {
    id: "ja-da-para-jogar",
    question: "Já dá para jogar?",
    answer:
      "Esta página reúne prévias do jogo. Informações sobre testes e acesso público serão divulgadas pelos canais oficiais quando estiverem confirmadas.",
  },
  {
    id: "plataformas",
    question: "Para quais plataformas?",
    answer:
      "O launcher apresentado é para Windows. A disponibilidade do jogo e os requisitos de sistema serão divulgados pelos canais oficiais.",
  },
  {
    id: "lancamento",
    question: "Quando será lançado?",
    answer: "A data de lançamento será divulgada quando o cronograma estiver confirmado.",
  },
  {
    id: "novidades",
    question: "Onde acompanho as novidades?",
    answer:
      "A seção Desenvolvimento reúne o que já foi mostrado e os próximos passos do projeto, além das atualizações frequentes no Instagram, TikTok e YouTube.",
  },
];

export function FebTithLanding() {
  const [launcherTab, setLauncherTab] = useState("visao-geral");
  const [followOpen, setFollowOpen] = useState(false);

  return (
    <div className="min-h-dvh overflow-x-clip bg-[var(--bg-void)] text-[var(--text-primary)]">
      <Navbar activePath="/" />

      <main id="conteudo-principal" className="overflow-x-clip">
        {/* 1. HERO MONUMENTAL COM ATMOSFERA + RELÍQUIA 3D PBR */}
        <section
          id="inicio"
          className="relative overflow-x-clip border-b border-[var(--border-subtle)] bg-[var(--bg-void)]"
        >
          <AtmosphereCanvas
            particleCount={64}
            className="rounded-none border-0"
          >
            <Container className="py-10 sm:py-16 lg:py-24">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
                <div className="flex min-w-0 max-w-full flex-col gap-6">
                  <div className="flex min-w-0 flex-col">
                    <span className="block overflow-hidden pb-1">
                      <DisplayHeading className="febtith-mask-line break-words">
                        Toda jornada
                      </DisplayHeading>
                    </span>
                    <span className="block overflow-hidden pb-1">
                      <span
                        className="febtith-mask-line block break-words font-[family-name:var(--font-display)] text-[length:var(--text-display)] font-normal leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-[var(--accent-gold)]"
                        style={{ animationDelay: "100ms" }}
                      >
                        tem suas raízes.
                      </span>
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="febtith-gold-rule block h-px w-36 bg-gradient-to-r from-[var(--accent-gold)] to-transparent"
                    style={{ animationDelay: "220ms" }}
                  />

                  <Prose muted className="febtith-enter-delay-1 w-full">
                    FebTith é um MMORPG medieval de fantasia sombria em desenvolvimento, com foco
                    em exploração e combate principalmente em primeira pessoa.
                  </Prose>

                  <div className="febtith-enter-delay-2 flex flex-wrap items-center gap-3.5 pt-2">
                    <a
                      href={siteConfig.previewVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="febtith-btn febtith-gold-fill inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-[var(--radius-md)] border border-[var(--accent-gold)] px-6 py-3 text-[length:var(--text-body)] font-semibold shadow-[var(--shadow-gold-glow)] sm:w-auto"
                    >
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      <span>Ver uma prévia do jogo</span>
                    </a>

                    <ButtonLink
                      href="/lore"
                      prefetch={false}
                      variant="secondary"
                      size="lg"
                      className="w-full sm:w-auto"
                    >
                      Leia a lore
                    </ButtonLink>

                    <Button
                      variant="ghost"
                      size="lg"
                      className="w-full sm:w-auto"
                      onClick={() => setFollowOpen(true)}
                    >
                      Acompanhar desenvolvimento
                    </Button>
                  </div>

                  <div className="febtith-enter-delay-2 mt-2 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-5">
                    <MetaText>Siga os bastidores:</MetaText>
                    <SocialIconBar />
                  </div>
                </div>

                <div className="w-full min-w-0 max-w-full">
                  <RelicMedallion3D />
                </div>
              </div>
            </Container>
          </AtmosphereCanvas>
        </section>

        {/* 2. O JOGO — PORTAL 3D INTERATIVO + GALERIA DE PRÉVIAS */}
        <Section id="o-jogo" surface="section">
          <Container>
            <div className="mb-10 grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="min-w-0">
                <SectionHeading>Um mundo sombrio erguido para exploração</SectionHeading>
                <Prose muted className="mt-4">
                  Do silêncio das dunas às muralhas de pedra e câmaras subterrâneas, FebTith
                  combina ambientação medieval sombria com combate direto em primeira pessoa.
                  Explore abaixo prévias dos cenários em desenvolvimento.
                </Prose>
              </div>
              <div className="flex flex-wrap gap-3 lg:justify-end">
                <a
                  href={siteConfig.previewVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="febtith-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-ornate)] bg-[var(--bg-surface)] px-5 py-2.5 text-[length:var(--text-sm)] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:bg-[var(--bg-surface-elevated)]"
                >
                  <Play className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span>Assistir {siteConfig.previewVideoTitle}</span>
                </a>
              </div>
            </div>

            <div className="w-full min-w-0 max-w-full">
              <WorldPortal3D />
            </div>

            {/* Galeria Editorial de Prévias */}
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {galleryShots.map((shot) => (
                <MediaFrame
                  key={shot.src}
                  src={shot.src}
                  alt={shot.alt}
                  ratio="16/9"
                  interactive
                  objectPosition={shot.position}
                />
              ))}
            </div>

            {/* Destaque cinematográfico do Altar Subterrâneo */}
            <div className="mt-12">
              <CinematicRevealFrame
                src="/assets/game/10-altar-subterraneo.jpg"
                alt="Altar subterrâneo iluminado por velas em uma caverna de FebTith"
              />
            </div>
          </Container>
        </Section>

        {/* 3. DESENVOLVIMENTO — O QUE JÁ EXISTE + O QUE VEM A SEGUIR + LAUNCHER */}
        <Section id="desenvolvimento" surface="void" bordered>
          <Container>
            <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[65ch]">
                <SectionHeading>FebTith em desenvolvimento</SectionHeading>
                <Prose muted className="mt-3">
                  Acompanhe exemplos concretos do que já está construído no projeto e onde o
                  trabalho continua nas próximas etapas.
                </Prose>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" size="md" onClick={() => setFollowOpen(true)}>
                  Acompanhar desenvolvimento
                </Button>
              </div>
            </div>

            {/* Dois blocos da mesma seção: O que já existe & O que vem a seguir */}
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.25fr_0.75fr]">
              <div className="min-w-0">
                <h3 className="mb-5 font-[family-name:var(--font-display)] text-[length:clamp(1.375rem,2vw,1.75rem)] text-[var(--accent-gold)]">
                  O que já existe
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {alreadyBuiltItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Card key={item.title} padding="lg" className="flex flex-col gap-3">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-ornate)] bg-[var(--bg-void)] text-[var(--accent-gold)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <CardTitle>{item.title}</CardTitle>
                        <MetaText>{item.description}</MetaText>
                      </Card>
                    );
                  })}
                </div>
              </div>

              <div className="min-w-0">
                <h3 className="mb-5 font-[family-name:var(--font-display)] text-[length:clamp(1.375rem,2vw,1.75rem)] text-[var(--accent-gold)]">
                  O que vem a seguir
                </h3>
                <Card padding="lg" className="flex flex-col gap-6">
                  {nextMilestones.map((milestone, index) => (
                    <div key={milestone.title} className="flex flex-col gap-2">
                      {index > 0 && <HairlineDivider className="mb-4" />}
                      <CardTitle>{milestone.title}</CardTitle>
                      <MetaText>{milestone.description}</MetaText>
                    </div>
                  ))}
                </Card>
              </div>
            </div>

            {/* Prévia interativa do Launcher Windows (único lugar com o botão Baixar launcher em breve) */}
            <div className="mt-14">
              <Card padding="lg" className="bg-[var(--bg-section)]">
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <CardTitle as="h3">Launcher para Windows — em desenvolvimento</CardTitle>
                    <MetaText className="mt-1">
                      Prévias das quatro áreas já estruturadas no launcher dedicado para Windows
                      (v0.1.3).
                    </MetaText>
                  </div>
                  <LauncherSoonButton
                    downloadUrl={
                      siteConfig.features.launcherDownloadEnabled
                        ? siteConfig.launcherDownloadUrl
                        : null
                    }
                    size="md"
                  />
                </div>

                <Tabs
                  label="Telas do launcher Windows de FebTith"
                  activeId={launcherTab}
                  onChange={setLauncherTab}
                  tabs={[
                    {
                      id: "visao-geral",
                      label: "Visão geral",
                      content: (
                        <MediaFrame
                          src="/assets/launcher/01-visao-geral.png"
                          alt="Tela de visão geral do launcher Windows de FebTith"
                          ratio="16/9"
                        />
                      ),
                    },
                    {
                      id: "novidades",
                      label: "Novidades",
                      content: (
                        <MediaFrame
                          src="/assets/launcher/02-novidades.png"
                          alt="Tela de novidades do launcher Windows de FebTith"
                          ratio="16/9"
                        />
                      ),
                    },
                    {
                      id: "atualizacoes",
                      label: "Atualizações",
                      content: (
                        <MediaFrame
                          src="/assets/launcher/03-atualizacoes.png"
                          alt="Tela de atualizações do launcher Windows de FebTith"
                          ratio="16/9"
                        />
                      ),
                    },
                    {
                      id: "configuracoes",
                      label: "Configurações",
                      content: (
                        <MediaFrame
                          src="/assets/launcher/04-configuracoes.png"
                          alt="Tela de configurações do launcher Windows de FebTith"
                          ratio="16/9"
                        />
                      ),
                    },
                  ]}
                />
              </Card>
            </div>
          </Container>
        </Section>

        {/* 4. PRÉVIA DA LORE — SCROLL MOMENT DA ÁRVORE DOS REIS CAÍDOS */}
        <Section id="lore" surface="section" bordered>
          <Container>
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-[62ch]">
                <SectionHeading>A Árvore dos Reis Caídos</SectionHeading>
                <Prose muted className="mt-3">
                  Quando um rei morre em FebTith, ele é enterrado entre as raízes da Árvore dos
                  Reis Caídos.
                </Prose>
              </div>
              <ButtonLink href="/lore" prefetch={false} variant="primary" size="lg">
                <span>Ler a lore completa</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <LoreWordHighlight
              text="Quando um rei morre em FebTith, ele é enterrado entre as raízes da Árvore dos Reis Caídos. O rito existe para impedir que a loucura tome quem assume a coroa. A origem da árvore permanece um mistério."
              goldPhrase="Árvore dos Reis Caídos"
            />
          </Container>
        </Section>

        {/* 5. COMUNIDADE & REDES SOCIAIS OFICIAIS */}
        <Section id="comunidade" surface="void" bordered>
          <Container>
            <div className="mb-10 max-w-[65ch]">
              <SectionHeading>Acompanhe cada etapa nas redes</SectionHeading>
              <Prose muted className="mt-3">
                Diários de desenvolvimento, testes de combate e novas áreas do mapa são publicados
                diretamente nos canais oficiais de FebTith.
              </Prose>
            </div>

            <SocialChannelCards />
          </Container>
        </Section>

        {/* 6. PERGUNTAS FREQUENTES (FAQ) */}
        <Section id="faq" surface="section" bordered>
          <Container narrow>
            <div className="mb-10">
              <SectionHeading>Perguntas frequentes</SectionHeading>
              <Prose muted className="mt-3">
                Respostas diretas sobre o estado atual de FebTith, plataformas e acompanhamento do
                projeto.
              </Prose>
            </div>

            <Accordion items={faqItems} defaultOpenIds={["o-que-e"]} />
          </Container>
        </Section>
      </main>

      <Footer />

      <FollowDevModal open={followOpen} onClose={() => setFollowOpen(false)} />
    </div>
  );
}

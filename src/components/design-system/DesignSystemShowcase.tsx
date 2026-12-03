"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { assetPath } from "@/lib/assetPath";
import type { FebTithFeatureFlags } from "@/lib/config/features";
import type { StoreProduct } from "@/lib/adapters/store";
import {
  AtmosphereCanvas,
  CinematicRevealFrame,
  HeroEntrance,
  LoreWordHighlight,
  WorldChapters,
  type WorldChapter,
} from "@/components/motion";
import { ThreeShowcaseSection } from "@/components/three";
import {
  Accordion,
  AuthPanel,
  Button,
  Card,
  CardTitle,
  Checkbox,
  Container,
  DisplayHeading,
  Footer,
  HairlineDivider,
  Input,
  MediaFrame,
  MetaText,
  Navbar,
  ProductCard,
  Prose,
  Section,
  SectionHeading,
  Tabs,
  type AccordionItemData,
} from "@/components/ui";

interface ColorToken {
  name: string;
  variable: string;
  hex: string;
  usage: string;
}

const colorTokens: ColorToken[] = [
  { name: "Fundo principal", variable: "--bg-void", hex: "#090A09", usage: "Base da página e hero" },
  { name: "Fundo de seção", variable: "--bg-section", hex: "#10120F", usage: "Alternância de seções" },
  { name: "Superfície de cartão", variable: "--bg-surface", hex: "#151711", usage: "Cartões e painéis" },
  { name: "Borda decorativa", variable: "--border-ornate", hex: "#39362C", usage: "Contornos e divisores" },
  { name: "Texto principal", variable: "--text-primary", hex: "#F0E6D2", usage: "Títulos e leitura" },
  { name: "Texto de apoio", variable: "--text-muted", hex: "#A7A99C", usage: "Descrições e metadados" },
  { name: "Dourado primário", variable: "--accent-gold", hex: "#CFB076", usage: "Botões e foco" },
  { name: "Bronze do degradê", variable: "--accent-bronze", hex: "#AA854B", usage: "Profundidade metálica" },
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
      "Esta página reúne prévias do jogo. Informações sobre testes e acesso público serão divulgadas quando estiverem confirmadas.",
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
      "A seção Desenvolvimento reúne o que já foi mostrado e os próximos passos do projeto.",
  },
];

const worldChapters: WorldChapter[] = [
  {
    id: "fortaleza",
    title: "Campo e fortaleza",
    summary: "Estrada aberta diante das muralhas em pedra sob luz de fim de tarde.",
    imageSrc: "/assets/game/02-campo-e-fortaleza.jpg",
    imageAlt: "Campo aberto diante de uma fortaleza medieval em FebTith",
  },
  {
    id: "dunas",
    title: "Dunas",
    summary: "Extensão árida de areia e rocha em construção para exploração aberta.",
    imageSrc: "/assets/game/01-dunas.jpg",
    imageAlt: "Paisagem de dunas sob iluminação dourada em FebTith",
  },
  {
    id: "vale",
    title: "Vale e rio",
    summary: "Percurso natural cercado por montanhas cortado por um leito de rio.",
    imageSrc: "/assets/game/09-vale-e-rio.jpg",
    imageAlt: "Vale cercado por montanhas com um rio ao centro",
  },
  {
    id: "altar",
    title: "Altar subterrâneo",
    summary: "Câmara sombria iluminada por velas no subsolo de FebTith.",
    imageSrc: "/assets/game/10-altar-subterraneo.jpg",
    imageAlt: "Altar subterrâneo iluminado por velas em caverna de FebTith",
  },
];

const previewProducts: StoreProduct[] = [
  {
    id: "emblema-arvore-pin",
    slug: "broche-arvore-dos-reis-caidos",
    name: "Broche Árvore dos Reis Caídos",
    summary: "Molde de item físico de apoio para a futura loja de arrecadação do projeto.",
    priceCents: 6990,
    currency: "BRL",
    imageSrc: "/assets/brand/emblema-arvore.png",
    imageAlt: "Emblema circular dourado da Árvore dos Reis Caídos",
    available: false,
  },
  {
    id: "espada-e-raizes-print",
    slug: "poster-espada-e-raizes",
    name: "Pôster Espada e Raízes",
    summary: "Exemplo de cartão de souvenir preparado para integração futura com checkout.",
    priceCents: 8990,
    currency: "BRL",
    imageSrc: "/assets/brand/emblema-espada-e-raizes.png",
    imageAlt: "Emblema vertical da espada entrelaçada por raízes",
    available: false,
  },
];

export function DesignSystemShowcase() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [activeMediaTab, setActiveMediaTab] = useState("cenarios");
  const [sampleInput, setSampleInput] = useState("");
  const [previewFlags, setPreviewFlags] = useState<FebTithFeatureFlags>({
    authEnabled: false,
    storeEnabled: false,
    accountDashboardEnabled: false,
    launcherDownloadEnabled: false,
  });

  async function copyHex(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex((current) => (current === hex ? null : current)), 1600);
    } catch {
      setCopiedHex(null);
    }
  }

  function toggleFlag(key: keyof FebTithFeatureFlags) {
    setPreviewFlags((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div className="min-h-dvh bg-[var(--bg-void)] text-[var(--text-primary)]">
      <Navbar
        activePath="/design-system"
        items={[
          { label: "Tokens", href: "#tokens" },
          { label: "Tipografia", href: "#tipografia" },
          { label: "Componentes", href: "#componentes" },
          { label: "3D WebGL", href: "#webgl-3d" },
          { label: "Motion", href: "#motion" },
          { label: "Login e Loja", href: "#plug-and-play" },
        ]}
        features={previewFlags}
      />

      <main id="conteudo-principal">
        {/* Abertura do Design System */}
        <Section surface="void" className="relative overflow-hidden pt-12 md:pt-20">
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="flex flex-col gap-6">
                <DisplayHeading className="febtith-enter">
                  Design System de FebTith
                </DisplayHeading>
                <Prose muted className="febtith-enter-delay-1">
                  Tokens de cor, escala tipográfica e biblioteca de componentes derivada do
                  launcher Windows, estruturada para lançar a landing page vitrine hoje e plugar
                  login, loja e painel de conta sem reescrever a interface.
                </Prose>
                <div className="febtith-enter-delay-2 flex flex-wrap items-center gap-4 pt-2">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() =>
                      document.getElementById("webgl-3d")?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    <span>Ver cenas 3D e shaders</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() =>
                      document
                        .getElementById("componentes")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    Explorar componentes
                  </Button>
                </div>
              </div>

              <div className="flex justify-center lg:justify-end">
                <img
                  src={assetPath("/assets/brand/emblema-arvore.png")}
                  alt="Emblema da Árvore dos Reis Caídos de FebTith"
                  className="h-64 w-64 object-contain mix-blend-lighten sm:h-72 sm:w-72"
                />
              </div>
            </div>
          </Container>
        </Section>

        {/* Paleta de Cores e Superfícies */}
        <Section id="tokens" surface="section" bordered>
          <Container>
            <div className="mb-10 max-w-[65ch]">
              <SectionHeading>Paleta e superfícies</SectionHeading>
              <Prose muted className="mt-3">
                Cores amostradas do launcher v0.1.3 com contraste validado em WCAG AA. Clique em
                qualquer amostra para copiar o código hexadecimal.
              </Prose>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {colorTokens.map((token) => {
                const isCopied = copiedHex === token.hex;
                return (
                  <button
                    key={token.variable}
                    type="button"
                    onClick={() => copyHex(token.hex)}
                    className="febtith-card-interactive flex cursor-pointer flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-ornate)] bg-[var(--bg-surface)] text-left"
                  >
                    <div
                      className="h-24 w-full border-b border-[var(--border-subtle)]"
                      style={{ backgroundColor: token.hex }}
                    />
                    <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                      <div>
                        <p className="text-[length:var(--text-body)] font-semibold text-[var(--text-primary)]">
                          {token.name}
                        </p>
                        <MetaText className="mt-1">{token.usage}</MetaText>
                      </div>
                      <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-[length:var(--text-sm)]">
                        <span className="tabular-nums font-medium text-[var(--accent-gold)]">
                          {token.hex}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                          {isCopied ? (
                            <>
                              <Check className="h-4 w-4 text-[var(--status-success)]" aria-hidden="true" />
                              <span>Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" aria-hidden="true" />
                              <span>Copiar</span>
                            </>
                          )}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </Container>
        </Section>

        {/* Tipografia */}
        <Section id="tipografia" surface="void" bordered>
          <Container>
            <div className="mb-10 max-w-[65ch]">
              <SectionHeading>Disciplina tipográfica</SectionHeading>
              <Prose muted className="mt-3">
                Duas famílias carregadas pela web (Newsreader para títulos, no espírito da
                Georgia, e Inter para interface e texto corrido, no espírito da Segoe UI) com
                apenas três tamanhos fixos no corpo da página.
              </Prose>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card padding="lg" className="flex flex-col gap-6">
                <div>
                  <MetaText tone="gold">Display Hero (Newsreader · fora do limite de 3)</MetaText>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-[length:clamp(2.25rem,4vw,3.5rem)] leading-[1.05] tracking-[var(--tracking-display)] text-[var(--text-primary)]">
                    Toda jornada tem suas raízes.
                  </p>
                </div>

                <HairlineDivider />

                <div>
                  <MetaText tone="gold">Nível 1 · Título de seção (--text-heading)</MetaText>
                  <SectionHeading as="h3" className="mt-2">
                    A Árvore dos Reis Caídos
                  </SectionHeading>
                </div>
              </Card>

              <Card padding="lg" className="flex flex-col gap-6">
                <div>
                  <MetaText tone="gold">Nível 2 · Corpo e títulos de cartão (16px · Inter)</MetaText>
                  <CardTitle className="mt-2">Combate e exploração em primeira pessoa</CardTitle>
                  <Prose muted className="mt-2">
                    Quando um rei morre em FebTith, ele é enterrado entre as raízes da Árvore dos
                    Reis Caídos. O rito existe para impedir que a loucura tome quem assume a coroa.
                  </Prose>
                </div>

                <HairlineDivider />

                <div>
                  <MetaText tone="gold">Nível 3 · Metadados e números tabulares (14px · Inter)</MetaText>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-4 text-[length:var(--text-sm)] text-[var(--text-muted)]">
                    <span>Launcher Windows em desenvolvimento</span>
                    <span className="tabular-nums font-semibold text-[var(--text-primary)]">
                      v0.1.3 · 12/02/2026
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </Container>
        </Section>

        {/* Biblioteca de Componentes */}
        <Section id="componentes" surface="section" bordered>
          <Container>
            <div className="mb-10 max-w-[65ch]">
              <SectionHeading>Biblioteca de componentes</SectionHeading>
              <Prose muted className="mt-3">
                Cada elemento já nasce com foco visível de 2px em dourado, área mínima de toque
                de 44px, transições explícitas e respeito a redução de movimento.
              </Prose>
            </div>

            <div className="flex flex-col gap-10">
              {/* Botões */}
              <Card padding="lg">
                <CardTitle>Botões e ações</CardTitle>
                <MetaText className="mt-1">
                  Ações sempre com verbo e objeto. Dourado reservado ao CTA principal.
                </MetaText>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Button variant="primary" size="lg">
                    <span>Conheça o jogo</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button variant="primary" size="md">
                    Entrar na conta
                  </Button>
                  <Button variant="secondary" size="md">
                    Leia a lore
                  </Button>
                  <Button variant="ghost" size="md">
                    Acompanhar desenvolvimento
                  </Button>
                  <Button variant="primary" size="md" disabled>
                    Baixar launcher
                  </Button>
                </div>
              </Card>

              {/* Campos e Cartões */}
              <div className="grid gap-6 lg:grid-cols-2">
                <Card padding="lg" className="flex flex-col gap-5">
                  <div>
                    <CardTitle>Campos de formulário</CardTitle>
                    <MetaText className="mt-1">
                      Labels sempre visíveis e validação acessível associada ao campo.
                    </MetaText>
                  </div>

                  <Input
                    label="E-mail do viajante"
                    type="email"
                    value={sampleInput}
                    onChange={(e) => setSampleInput(e.target.value)}
                    placeholder="seuemail@dominio.com"
                    hint="Usado para autenticação no site e no launcher."
                  />

                  <Input
                    label="Campo com erro de validação"
                    type="text"
                    defaultValue="febtith"
                    error="Informe um endereço de e-mail completo."
                  />

                  <Checkbox label="Lembrar meu e-mail neste dispositivo" defaultChecked />
                </Card>

                <div className="flex flex-col gap-6">
                  <Card padding="lg">
                    <CardTitle>Cartão estático</CardTitle>
                    <Prose muted className="mt-2">
                      Usado para blocos informativos sem ação de clique. Mantém estabilidade total
                      ao passar o ponteiro.
                    </Prose>
                  </Card>

                  <Card interactive padding="lg" className="cursor-pointer">
                    <CardTitle>Cartão interativo (passe o mouse)</CardTitle>
                    <Prose muted className="mt-2">
                      Usado apenas quando o cartão inteiro leva a um destino: eleva 2px e acende a
                      borda dourada sutil.
                    </Prose>
                  </Card>
                </div>
              </div>

              {/* Tabs e Molduras de Mídia */}
              <Card padding="lg">
                <div className="mb-6">
                  <CardTitle>Abas segmentadas e molduras de mídia</CardTitle>
                  <MetaText className="mt-1">
                    Navegação por setas do teclado nas abas e imagens limpas com zoom contido.
                  </MetaText>
                </div>

                <Tabs
                  label="Categorias de mídia do FebTith"
                  activeId={activeMediaTab}
                  onChange={setActiveMediaTab}
                  tabs={[
                    {
                      id: "cenarios",
                      label: "Capturas de cenários",
                      content: (
                        <div className="grid gap-4 md:grid-cols-3">
                          <MediaFrame
                            src="/assets/game/02-campo-e-fortaleza.jpg"
                            alt="Campo aberto diante de uma fortaleza medieval em FebTith"
                            ratio="16/9"
                            interactive
                            objectPosition="bottom"
                          />
                          <MediaFrame
                            src="/assets/game/01-dunas.jpg"
                            alt="Paisagem de dunas sob iluminação dourada em FebTith"
                            ratio="16/9"
                            interactive
                            objectPosition="bottom"
                          />
                          <MediaFrame
                            src="/assets/game/09-vale-e-rio.jpg"
                            alt="Vale cercado por montanhas com um rio ao centro"
                            ratio="16/9"
                            interactive
                            objectPosition="bottom"
                          />
                        </div>
                      ),
                    },
                    {
                      id: "launcher",
                      label: "Referência do launcher",
                      content: (
                        <div className="grid gap-4 md:grid-cols-2">
                          <MediaFrame
                            src="/assets/launcher/01-visao-geral.png"
                            alt="Tela de visão geral do launcher Windows de FebTith"
                            ratio="16/9"
                            interactive
                          />
                          <MediaFrame
                            src="/assets/launcher/02-novidades.png"
                            alt="Tela de novidades do launcher Windows de FebTith"
                            ratio="16/9"
                            interactive
                          />
                        </div>
                      ),
                    },
                    {
                      id: "marca",
                      label: "Ativos da marca",
                      content: (
                        <div className="grid gap-4 sm:grid-cols-3">
                          <MediaFrame
                            src="/assets/brand/logo-febtith.png"
                            alt="Logotipo oficial de FebTith"
                            ratio="4/3"
                          />
                          <MediaFrame
                            src="/assets/brand/emblema-arvore.png"
                            alt="Emblema da Árvore dos Reis Caídos"
                            ratio="4/3"
                          />
                          <MediaFrame
                            src="/assets/brand/emblema-espada-e-raizes.png"
                            alt="Emblema de espada e raízes de FebTith"
                            ratio="4/3"
                          />
                        </div>
                      ),
                    },
                  ]}
                />
              </Card>

              {/* Accordion FAQ */}
              <Card padding="lg">
                <div className="mb-6">
                  <CardTitle>Acordeão de perguntas frequentes (FAQ)</CardTitle>
                  <MetaText className="mt-1">
                    Operável com Tab, Enter, Espaço e setas do teclado. Conteúdo real do roteiro.
                  </MetaText>
                </div>
                <Accordion items={faqItems} defaultOpenIds={["o-que-e"]} />
              </Card>
            </div>
          </Container>
        </Section>

        {/* 3D WebGL, React Three Fiber e Shaders GLSL */}
        <Section id="webgl-3d" surface="void" bordered>
          <Container>
            <div className="mb-10 max-w-[65ch]">
              <SectionHeading>3D WebGL e shaders na GPU</SectionHeading>
              <Prose muted className="mt-3">
                Cenas em Three.js, React Three Fiber e GLSL construídas sob medida para a
                atmosfera dark fantasy de FebTith — com iluminação PBR interativa, névoa
                volumétrica na GPU, distorção líquida em cenários e slot pronto para modelos
                .glb exportados do Blender.
              </Prose>
            </div>

            <ThreeShowcaseSection />
          </Container>
        </Section>

        {/* Motion, Scroll Moments e Atmosfera (Gaming) */}
        <Section id="motion" surface="section" bordered>
          <Container>
            <div className="mb-10 max-w-[65ch]">
              <SectionHeading>Motion, scroll moments e revelação</SectionHeading>
              <Prose muted className="mt-3">
                Entrada cinematográfica do hero, revelação por feixe de tocha em capturas do
                jogo, iluminação progressiva da lore no scroll e micro-interações táteis.
              </Prose>
            </div>

            <div className="flex flex-col gap-8">
              {/* 1. Entrada do Hero com replay */}
              <HeroEntrance
                replayable
                lines={["Toda jornada", "tem suas raízes."]}
                subtitle="FebTith é um MMORPG medieval de fantasia sombria em desenvolvimento, com foco em exploração e combate principalmente em primeira pessoa."
                primaryLabel="Conheça o jogo"
                secondaryLabel="Leia a lore"
              />

              {/* 2. Revelação Cinematográfica com Luz de Tocha no Cursor */}
              <CinematicRevealFrame
                src="/assets/game/10-altar-subterraneo.jpg"
                alt="Altar subterrâneo iluminado por velas em caverna de FebTith"
                title="Revelação cinematográfica + feixe de tocha no cursor"
                description="A cena nasce na penumbra e revela cor e contraste reais onde o mouse aponta."
              />

              {/* 3. Atmosfera Dark Fantasy em Canvas 2D (Brasas + Spotlight + Pause) */}
              <AtmosphereCanvas>
                <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1.15fr_0.85fr]">
                  <div className="flex flex-col gap-4">
                    <CardTitle as="h3">
                      Atmosfera dark fantasy leve em Canvas 2D (72 brasas + tocha)
                    </CardTitle>
                    <Prose muted>
                      Alternativa ultraleve sem gastar contexto WebGL adicional. Mova o cursor
                      sobre o painel para guiar o feixe dourado e perturbar as brasas.
                    </Prose>
                    <MetaText tone="gold" className="tabular-nums">
                      72 partículas em 3 camadas · 0 WebGL extra · pausa automática em reduced motion
                    </MetaText>
                  </div>

                  <div className="flex justify-center">
                    <img
                      src={assetPath("/assets/brand/emblema-espada-e-raizes.png")}
                      alt="Emblema de espada e raízes sobre brasas douradas"
                      className="h-52 w-52 object-contain mix-blend-lighten sm:h-60 sm:w-60"
                    />
                  </div>
                </div>
              </AtmosphereCanvas>

              {/* 3. Scroll Moment da Lore */}
              <LoreWordHighlight
                showManualScrub
                text="Quando um rei morre em FebTith, ele é enterrado entre as raízes da Árvore dos Reis Caídos. O rito existe para impedir que a loucura tome quem assume a coroa. A origem da árvore permanece um mistério."
                goldPhrase="Árvore dos Reis Caídos"
              />

              {/* 4. Capítulos de Cenários */}
              <WorldChapters chapters={worldChapters} />

              {/* 5. Laboratório Tátil de Micro-interações */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card padding="md" className="flex flex-col justify-between gap-4">
                  <div>
                    <CardTitle as="h4">Botão tátil</CardTitle>
                    <MetaText className="mt-1 tabular-nums">
                      Hover -1px (150ms) · Press +1px e scale 0.985 (90ms)
                    </MetaText>
                  </div>
                  <Button variant="primary" size="md" fullWidth>
                    Pressionar botão
                  </Button>
                </Card>

                <Card interactive padding="md" className="flex cursor-pointer flex-col justify-between gap-4">
                  <div>
                    <CardTitle as="h4">Cartão com link</CardTitle>
                    <MetaText className="mt-1 tabular-nums">
                      Lift -2px · borda dourada · 180ms ease-out
                    </MetaText>
                  </div>
                  <MetaText tone="gold">Passe o ponteiro aqui</MetaText>
                </Card>

                <Card padding="md" className="flex flex-col justify-between gap-4">
                  <div>
                    <CardTitle as="h4">Sublinhado direcional</CardTitle>
                    <MetaText className="mt-1 tabular-nums">
                      Entra pela esquerda (150ms) · sai pela direita (120ms)
                    </MetaText>
                  </div>
                  <div>
                    <a href="#motion" className="febtith-link text-[length:var(--text-body)] font-medium">
                      Ler crônica completa
                    </a>
                  </div>
                </Card>

                <Card padding="md" className="group flex flex-col justify-between gap-4">
                  <div>
                    <CardTitle as="h4">Zoom em moldura</CardTitle>
                    <MetaText className="mt-1 tabular-nums">
                      Scale 1.03 contido (520ms in / 360ms out)
                    </MetaText>
                  </div>
                  <MediaFrame
                    src="/assets/game/06-casa-ao-entardecer.jpg"
                    alt="Casa medieval ao entardecer em FebTith"
                    ratio="16/9"
                    interactive
                    objectPosition="bottom"
                  />
                </Card>
              </div>
            </div>
          </Container>
        </Section>

        {/* Simulador de Navegação Plug-and-Play */}
        <Section id="navegacao-plug" surface="section" bordered>
          <Container>
            <div className="mb-8 max-w-[65ch]">
              <SectionHeading>Simulador de módulos plug-and-play</SectionHeading>
              <Prose muted className="mt-3">
                Ative ou desative as feature flags abaixo para ver a barra de navegação se adaptar
                da Fase 1 (landing page vitrine) para a Fase 2 (login, loja de souvenirs e painel
                de conta).
              </Prose>
            </div>

            <Card padding="lg" className="mb-6">
              <div className="flex flex-wrap gap-6">
                <Checkbox
                  label="Ativar Login (authEnabled)"
                  checked={previewFlags.authEnabled}
                  onChange={() => toggleFlag("authEnabled")}
                />
                <Checkbox
                  label="Ativar Lojinha (storeEnabled)"
                  checked={previewFlags.storeEnabled}
                  onChange={() => toggleFlag("storeEnabled")}
                />
                <Checkbox
                  label="Ativar Painel de Conta (accountDashboardEnabled)"
                  checked={previewFlags.accountDashboardEnabled}
                  onChange={() => toggleFlag("accountDashboardEnabled")}
                />
              </div>
            </Card>

            <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-ornate)]">
              <Navbar previewMode features={previewFlags} />
            </div>
          </Container>
        </Section>

        {/* Módulos Futuros: Login e Loja */}
        <Section id="plug-and-play" surface="void" bordered>
          <Container>
            <div className="mb-10 max-w-[65ch]">
              <SectionHeading>Componentes prontos para o servidor de Val</SectionHeading>
              <Prose muted className="mt-3">
                O painel de autenticação segue exatamente o fluxo do launcher (E-mail, Discord e
                Google) e os cartões de loja já estão preparados para a arrecadação de fundos.
                Basta trocar o adapter stub pela API oficial.
              </Prose>
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-[420px_1fr]">
              <AuthPanel />

              <div className="grid gap-6 sm:grid-cols-2">
                {previewProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer features={previewFlags} />
    </div>
  );
}

import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { assetPath } from "@/lib/assetPath";
import { siteConfig } from "@/lib/config/features";
import { AmbientAudioPlayer } from "@/components/ui/AmbientAudioPlayer";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-newsreader",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.GITHUB_PAGES === "true"
    ? "https://yagoal.github.io/FebTith-Site"
    : "https://febtith.com.br")
).replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: {
    default: "FebTith — MMORPG Medieval de Fantasia Sombria",
    template: "%s | FebTith",
  },
  description:
    "Toda jornada tem suas raízes. FebTith é um MMORPG medieval brasileiro de fantasia sombria em desenvolvimento para Windows, com foco em exploração e combate em primeira pessoa.",
  keywords: [
    "FebTith",
    "FebTith MMORPG",
    "FebTith jogo",
    "MMORPG brasileiro",
    "MMORPG indie brasileiro",
    "MMORPG medieval",
    "MMORPG fantasia sombria",
    "dark fantasy MMORPG",
    "MMORPG primeira pessoa",
    "jogo medieval primeira pessoa",
    "Árvore dos Reis Caídos",
    "Catacumbas de Atroel",
    "As Crônicas de FebTith",
    "MMORPG para Windows",
  ],
  authors: [{ name: "FebTith" }],
  creator: "FebTith",
  publisher: "FebTith",
  category: "video games",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: assetPath("/assets/brand/emblema-arvore.webp"),
  },
  openGraph: {
    title: "FebTith — MMORPG Medieval de Fantasia Sombria",
    description:
      "Toda jornada tem suas raízes. Assista à prévia das Catacumbas de Atroel, conheça os cenários e leia a lore da Árvore dos Reis Caídos.",
    url: `${siteUrl}/`,
    siteName: "FebTith",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: assetPath("/assets/og-febtith.jpg"),
        width: 1200,
        height: 630,
        alt: "FebTith — Fortaleza medieval de fantasia sombria com o logotipo oficial",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FebTith — MMORPG Medieval de Fantasia Sombria",
    description:
      "Toda jornada tem suas raízes. MMORPG medieval de fantasia sombria em desenvolvimento para Windows.",
    images: [assetPath("/assets/og-febtith.jpg")],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "FebTith",
      description:
        "Site oficial de FebTith, MMORPG medieval de fantasia sombria em desenvolvimento para Windows.",
      inLanguage: "pt-BR",
    },
    {
      "@type": "VideoGame",
      "@id": `${siteUrl}/#game`,
      name: "FebTith",
      alternateName: "As Crônicas de FebTith",
      url: `${siteUrl}/`,
      description:
        "MMORPG medieval brasileiro de fantasia sombria em desenvolvimento, com foco em exploração e combate principalmente em primeira pessoa.",
      genre: ["MMORPG", "Dark Fantasy", "RPG", "Action RPG"],
      playMode: ["MultiPlayer"],
      gamePlatform: ["PC", "Windows"],
      operatingSystem: "Windows",
      inLanguage: "pt-BR",
      image: `${siteUrl}/assets/og-febtith.jpg`,
      trailer: {
        "@type": "VideoObject",
        name: "FebTith — Catacumbas de Atroel (Prévia)",
        description: "Prévia de desenvolvimento de FebTith nas Catacumbas de Atroel.",
        thumbnailUrl: `${siteUrl}/assets/og-febtith.jpg`,
        uploadDate: "2026-11-15T04:54:52-08:00",
        duration: "PT59S",
        contentUrl: siteConfig.previewVideoUrl,
        embedUrl: "https://www.youtube.com/embed/WUS1P8QKAj8",
      },
      sameAs: siteConfig.socials.map((s) => s.href),
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "O que é FebTith?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Um MMORPG medieval de fantasia sombria em desenvolvimento, com foco em exploração e combate principalmente em primeira pessoa.",
          },
        },
        {
          "@type": "Question",
          name: "Já dá para jogar FebTith?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "O jogo está em desenvolvimento. Informações sobre testes e acesso público serão divulgadas pelos canais oficiais quando estiverem confirmadas.",
          },
        },
        {
          "@type": "Question",
          name: "Para quais plataformas FebTith será lançado?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "O launcher apresentado é para Windows. A disponibilidade do jogo e os requisitos de sistema serão divulgados pelos canais oficiais.",
          },
        },
        {
          "@type": "Question",
          name: "Quando FebTith será lançado?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A data de lançamento será divulgada quando o cronograma estiver confirmado.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${newsreader.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <a href="#conteudo-principal" className="skip-link">
          Ir para o conteúdo principal
        </a>
        {children}
        <AmbientAudioPlayer />
      </body>
    </html>
  );
}

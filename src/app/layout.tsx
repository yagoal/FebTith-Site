import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { assetPath } from "@/lib/assetPath";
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

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://yagoal.github.io/FebTith-Site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "FebTith — MMORPG Medieval de Fantasia Sombria",
  description:
    "Toda jornada tem suas raízes. FebTith é um MMORPG medieval de fantasia sombria em desenvolvimento, com foco em exploração e combate principalmente em primeira pessoa.",
  icons: {
    icon: assetPath("/assets/brand/emblema-arvore.webp"),
  },
  openGraph: {
    title: "FebTith — MMORPG Medieval de Fantasia Sombria",
    description:
      "Toda jornada tem suas raízes. Assista à prévia das Catacumbas de Atroel, conheça os cenários e leia a lore da Árvore dos Reis Caídos.",
    url: siteUrl,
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
      "Toda jornada tem suas raízes. Conheça o jogo, acompanhe o desenvolvimento e leia a lore.",
    images: [assetPath("/assets/og-febtith.jpg")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${newsreader.variable} ${inter.variable}`}>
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

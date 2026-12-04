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

export const metadata: Metadata = {
  title: "FebTith — MMORPG Medieval de Fantasia Sombria",
  description:
    "Toda jornada tem suas raízes. FebTith é um MMORPG medieval de fantasia sombria em desenvolvimento, com foco em exploração e combate principalmente em primeira pessoa.",
  icons: {
    icon: assetPath("/assets/brand/emblema-arvore.png"),
  },
  openGraph: {
    title: "FebTith — MMORPG Medieval de Fantasia Sombria",
    description:
      "Toda jornada tem suas raízes. Conheça o jogo, acompanhe o desenvolvimento e leia a lore da Árvore dos Reis Caídos.",
    locale: "pt_BR",
    type: "website",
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

import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { assetPath } from "@/lib/assetPath";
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
  title: "FebTith — Design System e Componentes",
  description:
    "Sistema de design, tokens visuais e componentes plug-and-play do MMORPG medieval de fantasia sombria FebTith.",
  icons: {
    icon: assetPath("/assets/brand/emblema-arvore.png"),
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
      </body>
    </html>
  );
}

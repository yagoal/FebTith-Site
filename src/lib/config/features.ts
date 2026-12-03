/**
 * Feature Flags & Configuração Plug-and-Play do FebTith
 *
 * Fase 1 (Landing page vitrine em produção): auth, loja e painel desligados por padrão.
 * Fase 2+ (Integração com o servidor do Val): basta ligar as flags via variáveis
 * de ambiente NEXT_PUBLIC_FEBTITH_* e conectar os adapters em src/lib/adapters/.
 */

export interface FebTithFeatureFlags {
  authEnabled: boolean;
  storeEnabled: boolean;
  accountDashboardEnabled: boolean;
  launcherDownloadEnabled: boolean;
}

export interface SocialChannel {
  id: "instagram" | "tiktok" | "youtube";
  name: string;
  handle: string;
  description: string;
  href: string;
}

export interface FebTithSiteConfig {
  name: string;
  tagline: string;
  apiBaseUrl: string | null;
  launcherDownloadUrl: string | null;
  socials: SocialChannel[];
  features: FebTithFeatureFlags;
}

export const defaultFeatureFlags: FebTithFeatureFlags = {
  authEnabled: process.env.NEXT_PUBLIC_FEBTITH_AUTH_ENABLED === "true",
  storeEnabled: process.env.NEXT_PUBLIC_FEBTITH_STORE_ENABLED === "true",
  accountDashboardEnabled: process.env.NEXT_PUBLIC_FEBTITH_ACCOUNT_ENABLED === "true",
  launcherDownloadEnabled: process.env.NEXT_PUBLIC_FEBTITH_LAUNCHER_ENABLED === "true",
};

export const siteConfig: FebTithSiteConfig = {
  name: "FebTith",
  tagline: "Toda jornada tem suas raízes.",
  apiBaseUrl: process.env.NEXT_PUBLIC_FEBTITH_API_URL ?? null,
  launcherDownloadUrl: process.env.NEXT_PUBLIC_FEBTITH_LAUNCHER_URL ?? null,
  socials: [
    {
      id: "instagram",
      name: "Instagram",
      handle: "@febtith",
      description: "Prévias visuais, cenários, armaduras e atualizações rápidas do projeto.",
      href: process.env.NEXT_PUBLIC_FEBTITH_INSTAGRAM_URL ?? "https://www.instagram.com/febtith/",
    },
    {
      id: "tiktok",
      name: "TikTok",
      handle: "@febtith",
      description: "Clipes curtos de combate em primeira pessoa, bastidores e testes do mundo.",
      href: process.env.NEXT_PUBLIC_FEBTITH_TIKTOK_URL ?? "https://www.tiktok.com/@febtith",
    },
    {
      id: "youtube",
      name: "YouTube",
      handle: "As Crônicas de FebTith",
      description: "Diários de desenvolvimento completos, testes multiplayer e evolução do mapa.",
      href:
        process.env.NEXT_PUBLIC_FEBTITH_YOUTUBE_URL ??
        "https://www.youtube.com/results?search_query=As+Cronicas+de+FebTith",
    },
  ],
  features: defaultFeatureFlags,
};

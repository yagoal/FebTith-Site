/**
 * Feature Flags & Configuração Plug-and-Play do FebTith
 *
 * Fase 1 (Vitrine / Landing em produção): auth, loja e painel desligados por padrão.
 * Fase 2+ (Integração com o servidor do Val): basta ligar as flags via variáveis
 * de ambiente NEXT_PUBLIC_FEBTITH_* e conectar os adapters em src/lib/adapters/.
 */

export interface FebTithFeatureFlags {
  authEnabled: boolean;
  storeEnabled: boolean;
  accountDashboardEnabled: boolean;
  launcherDownloadEnabled: boolean;
}

export interface FebTithSiteConfig {
  name: string;
  tagline: string;
  apiBaseUrl: string | null;
  launcherDownloadUrl: string | null;
  socials: {
    instagram: string;
    youtube: string | null;
    discord: string | null;
  };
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
  socials: {
    instagram: "https://instagram.com/febtith",
    youtube: null,
    discord: null,
  },
  features: defaultFeatureFlags,
};

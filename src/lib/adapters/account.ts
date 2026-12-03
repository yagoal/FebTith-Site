/**
 * Contrato Plug-and-Play do Painel de Conta do Jogador (FebTith)
 */

import type { OAuthProviderId } from "./auth";

export interface PlayerAccountProfile {
  id: string;
  email: string;
  displayName: string;
  createdAtIso: string;
  launcherAccess: boolean;
  linkedProviders: OAuthProviderId[];
}

export interface AccountProvider {
  getProfile(): Promise<PlayerAccountProfile | null>;
  updateDisplayName(displayName: string): Promise<{ ok: boolean; error?: string }>;
  unlinkProvider(provider: OAuthProviderId): Promise<{ ok: boolean; error?: string }>;
}

export const stubAccountProvider: AccountProvider = {
  async getProfile() {
    return null;
  },
  async updateDisplayName() {
    return { ok: false, error: "Painel de conta aguardando conexão com o servidor." };
  },
  async unlinkProvider() {
    return { ok: false, error: "Painel de conta aguardando conexão com o servidor." };
  },
};

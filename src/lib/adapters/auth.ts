/**
 * Contrato Plug-and-Play de Autenticação (FebTith)
 *
 * Espelha exatamente os métodos do launcher Windows (v0.1.3):
 * - E-mail e senha (com "Lembrar meu e-mail")
 * - OAuth Discord
 * - OAuth Google
 *
 * Quando o servidor de login estiver pronto, substitua `stubAuthProvider`
 * por uma implementação HTTP/JWT que aponta para `siteConfig.apiBaseUrl`.
 */

export type OAuthProviderId = "discord" | "google";

export interface FebTithSessionUser {
  id: string;
  email: string;
  displayName: string;
  linkedProviders: OAuthProviderId[];
}

export interface AuthResult {
  ok: boolean;
  user?: FebTithSessionUser;
  error?: string;
}

export interface EmailCredentials {
  email: string;
  password: string;
  rememberEmail?: boolean;
}

export interface AuthProvider {
  getSession(): Promise<FebTithSessionUser | null>;
  signInWithEmail(credentials: EmailCredentials): Promise<AuthResult>;
  signInWithOAuth(provider: OAuthProviderId): Promise<AuthResult>;
  signOut(): Promise<void>;
}

export const stubAuthProvider: AuthProvider = {
  async getSession() {
    return null;
  },
  async signInWithEmail(credentials) {
    if (!credentials.email.includes("@")) {
      return { ok: false, error: "Informe um endereço de e-mail válido." };
    }
    if (credentials.password.length < 6) {
      return { ok: false, error: "A senha precisa ter pelo menos 6 caracteres." };
    }
    return {
      ok: false,
      error: "O servidor de contas de FebTith ainda está em integração.",
    };
  },
  async signInWithOAuth(provider) {
    const label = provider === "discord" ? "Discord" : "Google";
    return {
      ok: false,
      error: `A entrada com ${label} será ativada assim que o servidor de login entrar no ar.`,
    };
  },
  async signOut() {
    return;
  },
};

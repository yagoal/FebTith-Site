/**
 * Contrato Plug-and-Play da Lojinha de Souvenirs (FebTith)
 *
 * Preparado para arrecadação de fundos do projeto com itens físicos
 * ou digitais de apoio, sem acoplar o layout a um gateway específico.
 */

export interface StoreProduct {
  id: string;
  slug: string;
  name: string;
  summary: string;
  priceCents: number;
  currency: "BRL";
  imageSrc: string;
  imageAlt: string;
  available: boolean;
}

export interface StoreProvider {
  listProducts(): Promise<StoreProduct[]>;
  getCheckoutUrl(productId: string): Promise<string | null>;
}

export function formatPriceBRL(priceCents: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(priceCents / 100);
}

export const stubStoreProvider: StoreProvider = {
  async listProducts() {
    return [];
  },
  async getCheckoutUrl() {
    return null;
  },
};

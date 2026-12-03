const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefixa caminhos de arquivos em `public/` com o `basePath` ativo
 * (vazio em desenvolvimento local, `/FebTith-Site` no GitHub Pages).
 */
export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${basePath}${path}`;
}

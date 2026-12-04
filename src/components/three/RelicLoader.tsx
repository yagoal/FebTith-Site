import { assetPath } from "@/lib/assetPath";
import { cn } from "@/lib/cn";

export interface RelicLoaderProps {
  className?: string;
  label?: string;
}

/**
 * Loader 3D Dark Fantasy para inicialização das cenas WebGL:
 * Anéis rúnicos concêntricos em rotação oposta em volta do emblema da Árvore dos Reis Caídos.
 */
export function RelicLoader({
  className,
  label = "Preparando cena",
}: RelicLoaderProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn(
        "relative flex w-full flex-col items-center justify-center overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-ornate)] bg-[var(--bg-void)]",
        className
      )}
    >
      {/* Brilho dourado radial central */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-52 w-52 rounded-full opacity-60 blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(207,176,118,0.28) 0%, rgba(170,133,75,0.06) 55%, transparent 75%)",
        }}
      />

      {/* Anéis rúnicos girando em sentidos opostos + emblema central */}
      <div className="relative flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36">
        <span
          aria-hidden="true"
          className="febtith-orbit-cw absolute inset-0 rounded-full border border-[var(--accent-gold)]/25 border-t-[var(--accent-gold)]"
        />
        <span
          aria-hidden="true"
          className="febtith-orbit-ccw absolute inset-3 rounded-full border border-[var(--accent-bronze)]/20 border-b-[var(--accent-gold)]/80"
        />
        <img
          src={assetPath("/assets/brand/emblema-arvore.webp")}
          alt=""
          aria-hidden="true"
          className="febtith-pulse-soft h-20 w-20 object-contain mix-blend-lighten sm:h-24 sm:w-24"
        />
      </div>

      <span className="sr-only">{label}</span>
    </div>
  );
}

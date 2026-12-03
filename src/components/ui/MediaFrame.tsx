import { assetPath } from "@/lib/assetPath";
import { cn } from "@/lib/cn";

export type MediaRatio = "16/9" | "4/3" | "3/2" | "1/1";

const ratioClasses: Record<MediaRatio, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "1/1": "aspect-square",
};

export interface MediaFrameProps {
  src: string;
  alt: string;
  ratio?: MediaRatio;
  interactive?: boolean;
  /** Enquadra sutilmente abaixo do topo para evitar HUD/textos de debug em capturas de dev */
  objectPosition?: "center" | "bottom" | "top";
  className?: string;
}

export function MediaFrame({
  src,
  alt,
  ratio = "16/9",
  interactive = false,
  objectPosition = "center",
  className,
}: MediaFrameProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-ornate)] bg-[var(--bg-void)]",
        ratioClasses[ratio],
        interactive && "group",
        className
      )}
    >
      <img
        src={assetPath(src)}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={cn(
          "h-full w-full object-cover",
          objectPosition === "bottom" && "object-bottom",
          objectPosition === "top" && "object-top",
          objectPosition === "center" && "object-center",
          interactive && "febtith-media-zoom"
        )}
      />
    </div>
  );
}

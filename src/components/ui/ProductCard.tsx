import { formatPriceBRL, type StoreProduct } from "@/lib/adapters/store";
import { Button } from "./Button";
import { Card } from "./Card";
import { MediaFrame } from "./MediaFrame";
import { CardTitle, MetaText } from "./Typography";

export interface ProductCardProps {
  product: StoreProduct;
  onSelect?: (product: StoreProduct) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <Card interactive padding="none" className="group flex h-full flex-col overflow-hidden">
      <div className="p-4 pb-0">
        <MediaFrame
          src={product.imageSrc}
          alt={product.imageAlt}
          ratio="4/3"
          interactive
        />
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-4">
            <CardTitle>{product.name}</CardTitle>
            <span className="shrink-0 tabular-nums text-[length:var(--text-body)] font-semibold text-[var(--accent-gold)]">
              {formatPriceBRL(product.priceCents)}
            </span>
          </div>
          <MetaText>{product.summary}</MetaText>
        </div>

        <Button
          variant={product.available ? "primary" : "secondary"}
          size="md"
          fullWidth
          disabled={!product.available}
          className="mt-auto"
          onClick={() => onSelect?.(product)}
        >
          {product.available ? "Apoiar e reservar item" : "Disponível na abertura da loja"}
        </Button>
      </div>
    </Card>
  );
}

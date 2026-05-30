import { SurfaceCard } from "@/components/ui/SurfaceCard";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { Product } from "@/content/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps): React.ReactElement {
  return (
    <SurfaceCard
      hover
      className="flex flex-col gap-5 p-6 h-full"
    >
      {/* Name */}
      <h3
        className="font-display text-xl font-bold text-text leading-tight"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {product.name}
      </h3>

      {/* Summary */}
      <p className="text-muted text-sm leading-relaxed">{product.summary}</p>

      {/* Feature list */}
      <ul className="flex flex-col gap-2 flex-1">
        {product.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-text">
            <span className="mt-0.5 text-accent shrink-0 select-none" aria-hidden="true">
              ▹
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* Scale stat strip */}
      {product.scale && (
        <div className="bg-surface-2 border border-border rounded-full px-4 py-1.5 self-start">
          <span className="font-mono text-xs text-accent-2 tracking-wide">
            {product.scale}
          </span>
        </div>
      )}

      {/* CTA — pinned to bottom when url is present */}
      {product.url && (
        <div className="pt-1">
          <Button
            href={product.url}
            external
            variant="primary"
            className={cn("w-full justify-center")}
          >
            Open / Learn more
          </Button>
        </div>
      )}
    </SurfaceCard>
  );
}

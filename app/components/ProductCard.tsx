import Link from "next/link";
import { Product } from "@/lib/types";
import { formatINR } from "@/lib/format";
import { ProductImage } from "./ProductImage";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="relative overflow-hidden bg-muted">
        <ProductImage
          src={product.image_url}
          alt={product.name}
          label={product.name}
          className="w-full aspect-[4/5] transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {!product.in_stock && (
          <span className="absolute top-3 left-3 bg-ink/80 text-bone text-[0.65rem] uppercase tracking-widest px-2.5 py-1">
            Sold out
          </span>
        )}
      </div>
      <div className="pt-4">
        <p className="eyebrow mb-1">{product.category}</p>
        <h3 className="font-display text-lg leading-snug text-ink group-hover:text-wine transition-colors">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-muted-text">
          {product.fabric}
          {product.color ? ` · ${product.color}` : ""}
        </p>
        <p className="mt-2 text-ink font-medium">{formatINR(product.price)}</p>
      </div>
    </Link>
  );
}

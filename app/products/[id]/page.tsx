import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { Product } from "@/lib/types";
import { formatINR } from "@/lib/format";
import { ProductImage } from "@/app/components/ProductImage";
import { AddToCartButton } from "@/app/components/AddToCartButton";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = createClient();
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("id", params.id)
    .maybeSingle();

  if (!data) {
    notFound();
  }

  const product = data as Product;

  return (
    <div className="max-w-site mx-auto px-6 py-10">
      <Link
        href="/"
        className="text-sm text-muted-text hover:text-wine transition-colors"
      >
        ← Back to shop
      </Link>

      <div className="grid md:grid-cols-2 gap-10 lg:gap-16 mt-6">
        <div className="bg-muted">
          <ProductImage
            src={product.image_url}
            alt={product.name}
            label={product.name}
            className="w-full aspect-[4/5]"
          />
        </div>

        <div className="flex flex-col justify-center max-w-md">
          <p className="eyebrow">{product.category}</p>
          <h1 className="font-display text-4xl mt-2 text-ink leading-tight">
            {product.name}
          </h1>
          <p className="text-2xl mt-4 text-ink">{formatINR(product.price)}</p>

          <div className="rule-gold my-7" />

          <p className="text-muted-text leading-relaxed">
            {product.description}
          </p>

          <dl className="mt-7 grid grid-cols-2 gap-y-3 text-sm">
            {product.fabric && (
              <>
                <dt className="text-muted-text">Fabric</dt>
                <dd className="text-ink">{product.fabric}</dd>
              </>
            )}
            {product.color && (
              <>
                <dt className="text-muted-text">Colour</dt>
                <dd className="text-ink">{product.color}</dd>
              </>
            )}
            <dt className="text-muted-text">Availability</dt>
            <dd className="text-ink">
              {product.in_stock ? "In stock" : "Sold out"}
            </dd>
          </dl>

          <div className="mt-9">
            <AddToCartButton
              productId={product.id}
              disabled={!product.in_stock}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { CartItem } from "@/lib/types";
import { formatINR } from "@/lib/format";
import { ProductImage } from "@/app/components/ProductImage";
import { CartControls } from "@/app/components/CartControls";

export const dynamic = "force-dynamic";

export default async function CartPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/cart");
  }

  const { data } = await supabase
    .from("cart_items")
    .select("id, quantity, products(*)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: true });

  const items = (data ?? []) as unknown as CartItem[];
  const subtotal = items.reduce(
    (sum, item) => sum + item.products.price * item.quantity,
    0
  );

  return (
    <div className="max-w-site mx-auto px-6 py-12">
      <p className="eyebrow">Your selection</p>
      <h1 className="font-display text-4xl mt-1 mb-10 text-ink">Cart</h1>

      {items.length === 0 ? (
        <div className="border border-muted p-12 text-center">
          <p className="font-display text-2xl text-ink">Your cart is empty.</p>
          <p className="text-muted-text mt-2">
            The collection is waiting to be discovered.
          </p>
          <Link
            href="/"
            className="inline-block mt-6 bg-wine text-bone px-8 py-3.5 tracking-wide hover:bg-wine-deep transition-colors"
          >
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 divide-y divide-muted">
            {items.map((item) => (
              <div key={item.id} className="flex gap-5 py-6 first:pt-0">
                <Link
                  href={`/products/${item.products.id}`}
                  className="shrink-0 w-24 sm:w-28 bg-muted"
                >
                  <ProductImage
                    src={item.products.image_url}
                    alt={item.products.name}
                    label={item.products.name}
                    className="w-full aspect-[4/5]"
                  />
                </Link>
                <div className="flex-1 flex flex-col">
                  <p className="eyebrow mb-0.5">{item.products.category}</p>
                  <Link
                    href={`/products/${item.products.id}`}
                    className="font-display text-lg text-ink hover:text-wine transition-colors leading-snug"
                  >
                    {item.products.name}
                  </Link>
                  <p className="text-sm text-muted-text mt-0.5">
                    {formatINR(item.products.price)} each
                  </p>
                  <div className="mt-auto pt-4">
                    <CartControls itemId={item.id} quantity={item.quantity} />
                  </div>
                </div>
                <div className="text-right font-medium text-ink whitespace-nowrap">
                  {formatINR(item.products.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <aside className="lg:col-span-1">
            <div className="border border-muted p-6 sticky top-24">
              <h2 className="font-display text-xl text-ink mb-5">
                Order summary
              </h2>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-text">Subtotal</span>
                <span className="text-ink">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm mb-4">
                <span className="text-muted-text">Shipping</span>
                <span className="text-ink">Calculated at delivery</span>
              </div>
              <div className="rule-gold my-4" />
              <div className="flex justify-between text-lg mb-6">
                <span className="text-ink">Total</span>
                <span className="text-ink font-medium">
                  {formatINR(subtotal)}
                </span>
              </div>
              <Link
                href="/checkout"
                className="block text-center bg-wine text-bone py-3.5 tracking-wide hover:bg-wine-deep transition-colors"
              >
                Proceed to checkout
              </Link>
              <Link
                href="/"
                className="block text-center text-sm text-muted-text hover:text-wine mt-4 transition-colors"
              >
                Continue shopping
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

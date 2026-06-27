import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { CartItem } from "@/lib/types";
import { formatINR } from "@/lib/format";
import { placeOrder } from "./actions";

export const dynamic = "force-dynamic";

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/checkout");
  }

  const { data } = await supabase
    .from("cart_items")
    .select("id, quantity, products(*)")
    .eq("user_id", user.id);

  const items = (data ?? []) as unknown as CartItem[];

  if (items.length === 0) {
    redirect("/cart");
  }

  const total = items.reduce(
    (sum, item) => sum + item.products.price * item.quantity,
    0
  );

  return (
    <div className="max-w-site mx-auto px-6 py-12">
      <p className="eyebrow">Almost yours</p>
      <h1 className="font-display text-4xl mt-1 mb-10 text-ink">Checkout</h1>

      {searchParams.error && (
        <p className="mb-6 bg-wine/10 border border-wine/30 text-wine text-sm px-4 py-3">
          {searchParams.error}
        </p>
      )}

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Shipping form */}
        <form action={placeOrder} className="lg:col-span-2 space-y-5">
          <h2 className="font-display text-xl text-ink">Shipping details</h2>

          <div>
            <label className="block text-sm mb-1.5 text-muted-text" htmlFor="full_name">
              Full name
            </label>
            <input
              id="full_name"
              name="full_name"
              required
              defaultValue={user.email?.split("@")[0] ?? ""}
              className="w-full border border-muted bg-paper px-4 py-3 focus:outline-none focus:border-wine"
            />
          </div>

          <div>
            <label className="block text-sm mb-1.5 text-muted-text" htmlFor="address">
              Address
            </label>
            <input
              id="address"
              name="address"
              required
              placeholder="Flat / house no, street, area"
              className="w-full border border-muted bg-paper px-4 py-3 focus:outline-none focus:border-wine"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm mb-1.5 text-muted-text" htmlFor="city">
                City
              </label>
              <input
                id="city"
                name="city"
                required
                className="w-full border border-muted bg-paper px-4 py-3 focus:outline-none focus:border-wine"
              />
            </div>
            <div>
              <label
                className="block text-sm mb-1.5 text-muted-text"
                htmlFor="postal_code"
              >
                PIN code
              </label>
              <input
                id="postal_code"
                name="postal_code"
                required
                inputMode="numeric"
                className="w-full border border-muted bg-paper px-4 py-3 focus:outline-none focus:border-wine"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1.5 text-muted-text" htmlFor="phone">
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              required
              inputMode="tel"
              className="w-full border border-muted bg-paper px-4 py-3 focus:outline-none focus:border-wine"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto bg-wine text-bone px-10 py-3.5 tracking-wide hover:bg-wine-deep transition-colors"
          >
            Place order · {formatINR(total)}
          </button>
          <p className="text-xs text-muted-text">
            This is a demo store — no payment is taken and no goods are shipped.
          </p>
        </form>

        {/* Summary */}
        <aside className="lg:col-span-1">
          <div className="border border-muted p-6">
            <h2 className="font-display text-xl text-ink mb-5">Your order</h2>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm gap-3">
                  <span className="text-ink">
                    {item.products.name}
                    <span className="text-muted-text"> × {item.quantity}</span>
                  </span>
                  <span className="text-ink whitespace-nowrap">
                    {formatINR(item.products.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="rule-gold my-4" />
            <div className="flex justify-between text-lg">
              <span className="text-ink">Total</span>
              <span className="text-ink font-medium">{formatINR(total)}</span>
            </div>
            <Link
              href="/cart"
              className="block text-center text-sm text-muted-text hover:text-wine mt-5 transition-colors"
            >
              Edit cart
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

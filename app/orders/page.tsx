import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { Order } from "@/lib/types";
import { formatINR, formatDate } from "@/lib/format";
import { ProductImage } from "@/app/components/ProductImage";

export const dynamic = "force-dynamic";

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: { success?: string };
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/orders");
  }

  const { data } = await supabase
    .from("orders")
    .select(
      "id, full_name, address, city, postal_code, phone, total, status, created_at, order_items(*)"
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const orders = (data ?? []) as unknown as Order[];

  return (
    <div className="max-w-site mx-auto px-6 py-12">
      {searchParams.success && (
        <div className="mb-8 bg-gold/10 border border-gold/30 px-5 py-4">
          <p className="font-display text-lg text-ink">
            Thank you — your order is confirmed.
          </p>
          <p className="text-sm text-muted-text mt-0.5">
            A summary is saved below.
          </p>
        </div>
      )}

      <p className="eyebrow">Your history</p>
      <h1 className="font-display text-4xl mt-1 mb-10 text-ink">Orders</h1>

      {orders.length === 0 ? (
        <div className="border border-muted p-12 text-center">
          <p className="font-display text-2xl text-ink">No orders yet.</p>
          <Link
            href="/"
            className="inline-block mt-6 bg-wine text-bone px-8 py-3.5 tracking-wide hover:bg-wine-deep transition-colors"
          >
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order) => (
            <div key={order.id} className="border border-muted">
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-paper border-b border-muted">
                <div className="flex flex-wrap gap-x-8 gap-y-1 text-sm">
                  <span>
                    <span className="text-muted-text">Placed </span>
                    <span className="text-ink">
                      {formatDate(order.created_at)}
                    </span>
                  </span>
                  <span>
                    <span className="text-muted-text">Order </span>
                    <span className="text-ink font-mono text-xs">
                      #{order.id.slice(0, 8).toUpperCase()}
                    </span>
                  </span>
                  <span>
                    <span className="text-muted-text">Total </span>
                    <span className="text-ink">{formatINR(order.total)}</span>
                  </span>
                </div>
                <span className="text-xs uppercase tracking-widest bg-wine text-bone px-3 py-1">
                  {order.status}
                </span>
              </div>

              <div className="divide-y divide-muted px-6">
                {order.order_items.map((item) => (
                  <div key={item.id} className="flex gap-4 py-4">
                    <div className="shrink-0 w-16 bg-muted">
                      <ProductImage
                        src={item.image_url}
                        alt={item.name}
                        label={item.name}
                        className="w-full aspect-[4/5]"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-ink leading-snug">{item.name}</p>
                      <p className="text-sm text-muted-text mt-0.5">
                        {formatINR(item.price)} × {item.quantity}
                      </p>
                    </div>
                    <div className="text-ink whitespace-nowrap">
                      {formatINR(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-6 py-3 text-sm text-muted-text border-t border-muted">
                Ship to: {order.full_name}, {order.address}, {order.city} —{" "}
                {order.postal_code}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

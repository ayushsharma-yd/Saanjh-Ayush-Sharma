"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { CartItem } from "@/lib/types";

export async function placeOrder(formData: FormData) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?next=/checkout");

  // Load the current cart with product details.
  const { data: cart } = await supabase
    .from("cart_items")
    .select("id, quantity, products(*)")
    .eq("user_id", user.id);

  const items = (cart ?? []) as unknown as CartItem[];

  if (items.length === 0) {
    redirect("/cart");
  }

  const total = items.reduce(
    (sum, item) => sum + item.products.price * item.quantity,
    0
  );

  // Create the order.
  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      user_id: user.id,
      full_name: String(formData.get("full_name")),
      address: String(formData.get("address")),
      city: String(formData.get("city")),
      postal_code: String(formData.get("postal_code")),
      phone: String(formData.get("phone")),
      total,
      status: "Confirmed",
    })
    .select("id")
    .single();

  if (orderError || !order) {
    redirect("/checkout?error=Could not place order. Please try again.");
  }

  // Snapshot line items.
  const lineItems = items.map((item) => ({
    order_id: order.id,
    product_id: item.products.id,
    name: item.products.name,
    price: item.products.price,
    quantity: item.quantity,
    image_url: item.products.image_url,
  }));

  await supabase.from("order_items").insert(lineItems);

  // Empty the cart.
  await supabase.from("cart_items").delete().eq("user_id", user.id);

  revalidatePath("/orders");
  revalidatePath("/cart");
  revalidatePath("/", "layout");
  redirect("/orders?success=1");
}

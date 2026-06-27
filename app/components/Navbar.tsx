import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { logout } from "@/app/auth/actions";

export async function Navbar() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let cartCount = 0;
  if (user) {
    const { data } = await supabase
      .from("cart_items")
      .select("quantity")
      .eq("user_id", user.id);
    cartCount = (data ?? []).reduce((sum, row) => sum + row.quantity, 0);
  }

  return (
    <header className="sticky top-0 z-40 bg-bone/90 backdrop-blur border-b border-muted">
      <nav className="max-w-site mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-display text-2xl tracking-[0.15em] text-wine"
        >
          SAANJH
        </Link>

        <div className="flex items-center gap-5 sm:gap-7 text-sm">
          <Link href="/" className="hover:text-wine transition-colors">
            Shop
          </Link>
          <Link href="/cart" className="hover:text-wine transition-colors">
            Cart{cartCount > 0 ? ` (${cartCount})` : ""}
          </Link>

          {user ? (
            <>
              <Link
                href="/orders"
                className="hover:text-wine transition-colors"
              >
                Orders
              </Link>
              <form action={logout}>
                <button
                  type="submit"
                  className="text-muted-text hover:text-wine transition-colors"
                >
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <Link
              href="/login"
              className="bg-wine text-bone px-4 py-2 hover:bg-wine-deep transition-colors"
            >
              Sign in
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { Product } from "@/lib/types";
import { ProductCard } from "./components/ProductCard";

export const dynamic = "force-dynamic";

const CATEGORIES = [
  "All",
  "Sarees",
  "Lehengas",
  "Anarkalis",
  "Kurta Sets",
  "Sherwanis",
  "Gowns",
];

export default async function HomePage({
  searchParams,
}: {
  searchParams: { category?: string; welcome?: string };
}) {
  const supabase = createClient();
  const activeCategory = searchParams.category ?? "All";

  let query = supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: true });

  if (activeCategory !== "All") {
    query = query.eq("category", activeCategory);
  }

  const { data, error } = await query;
  const products = (data ?? []) as Product[];

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-muted">
        <div className="max-w-site mx-auto px-6 py-20 sm:py-28 text-center">
          <p className="eyebrow">Handcrafted in India · Since 2026</p>
          <h1 className="font-display text-5xl sm:text-7xl leading-[1.05] mt-5 text-ink">
            Heirlooms for
            <br />
            <span className="italic text-wine">the modern occasion</span>
          </h1>
          <p className="max-w-xl mx-auto mt-6 text-muted-text leading-relaxed">
            Banarasi weaves, bridal lehengas, and quiet everyday luxury —
            sourced from karigars across the country and finished by hand.
          </p>
          <div className="mt-8 flex items-center justify-center">
            <Link
              href="#catalogue"
              className="bg-wine text-bone px-8 py-3.5 tracking-wide hover:bg-wine-deep transition-colors"
            >
              Explore the collection
            </Link>
          </div>
        </div>
      </section>

      {searchParams.welcome && (
        <div className="bg-gold/10 border-b border-gold/30">
          <div className="max-w-site mx-auto px-6 py-3 text-center text-sm text-ink">
            Welcome to Saanjh — your account is ready. Happy browsing.
          </div>
        </div>
      )}

      {/* Catalogue */}
      <section id="catalogue" className="max-w-site mx-auto px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <div>
            <p className="eyebrow">The collection</p>
            <h2 className="font-display text-3xl mt-1 text-ink">
              {activeCategory === "All" ? "Everything" : activeCategory}
            </h2>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {CATEGORIES.map((cat) => {
              const isActive = cat === activeCategory;
              const href = cat === "All" ? "/" : `/?category=${encodeURIComponent(cat)}`;
              return (
                <Link
                  key={cat}
                  href={href}
                  className={
                    isActive
                      ? "text-wine border-b-2 border-wine pb-0.5"
                      : "text-muted-text hover:text-ink transition-colors pb-0.5"
                  }
                >
                  {cat}
                </Link>
              );
            })}
          </div>
        </div>

        {error ? (
          <div className="border border-muted p-10 text-center">
            <p className="font-display text-xl text-ink mb-2">
              The catalogue could not be loaded.
            </p>
            <p className="text-sm text-muted-text">
              Check that the database schema has been run and the Supabase keys
              are set.
            </p>
          </div>
        ) : products.length === 0 ? (
          <div className="border border-muted p-10 text-center">
            <p className="font-display text-xl text-ink">
              Nothing here yet in {activeCategory}.
            </p>
            <Link
              href="/"
              className="inline-block mt-3 text-wine underline underline-offset-4 text-sm"
            >
              View everything
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

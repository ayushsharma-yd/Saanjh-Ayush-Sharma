"use client";

import { useState, useTransition } from "react";
import { addToCart } from "@/app/cart/actions";

export function AddToCartButton({
  productId,
  disabled,
}: {
  productId: string;
  disabled?: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const [added, setAdded] = useState(false);

  function handleClick() {
    startTransition(async () => {
      await addToCart(productId);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    });
  }

  return (
    <button
      type="button"
      disabled={disabled || pending}
      onClick={handleClick}
      className="w-full sm:w-auto bg-wine text-bone px-8 py-3.5 tracking-wide hover:bg-wine-deep transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {disabled
        ? "Sold out"
        : pending
          ? "Adding…"
          : added
            ? "Added to cart ✓"
            : "Add to cart"}
    </button>
  );
}

"use client";

import { useTransition } from "react";
import { updateQuantity, removeFromCart } from "@/app/cart/actions";

export function CartControls({
  itemId,
  quantity,
}: {
  itemId: string;
  quantity: number;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center border border-muted">
        <button
          type="button"
          disabled={pending}
          aria-label="Decrease quantity"
          onClick={() =>
            startTransition(() => updateQuantity(itemId, quantity - 1))
          }
          className="px-3 py-1.5 hover:bg-muted/50 disabled:opacity-50"
        >
          −
        </button>
        <span className="px-4 py-1.5 min-w-[2.5rem] text-center tabular-nums">
          {quantity}
        </span>
        <button
          type="button"
          disabled={pending}
          aria-label="Increase quantity"
          onClick={() =>
            startTransition(() => updateQuantity(itemId, quantity + 1))
          }
          className="px-3 py-1.5 hover:bg-muted/50 disabled:opacity-50"
        >
          +
        </button>
      </div>
      <button
        type="button"
        disabled={pending}
        onClick={() => startTransition(() => removeFromCart(itemId))}
        className="text-sm text-muted-text hover:text-wine underline underline-offset-4 disabled:opacity-50"
      >
        Remove
      </button>
    </div>
  );
}

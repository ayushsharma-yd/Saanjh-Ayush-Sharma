"use client";

import { useState } from "react";

type Props = {
  src: string | null;
  alt: string;
  label?: string;
  className?: string;
};

/**
 * Renders a product photo. If the remote image fails to load (or is missing),
 * it falls back to an on-brand gradient tile with the product name, so the
 * catalogue never shows a broken-image icon.
 */
export function ProductImage({ src, alt, label, className }: Props) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-wine via-wine-deep to-ink ${className ?? ""}`}
        aria-label={alt}
      >
        <span className="font-display italic text-gold-soft text-center px-6 text-lg leading-snug">
          {label ?? "Saanjh"}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src!}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className ?? ""}`}
    />
  );
}

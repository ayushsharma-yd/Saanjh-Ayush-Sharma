import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-site mx-auto px-6 py-28 text-center">
      <p className="eyebrow">Lost the thread</p>
      <h1 className="font-display text-5xl mt-3 text-ink">Page not found</h1>
      <p className="text-muted-text mt-4">
        The piece you were looking for isn&apos;t here.
      </p>
      <Link
        href="/"
        className="inline-block mt-8 bg-wine text-bone px-8 py-3.5 tracking-wide hover:bg-wine-deep transition-colors"
      >
        Return to the collection
      </Link>
    </div>
  );
}

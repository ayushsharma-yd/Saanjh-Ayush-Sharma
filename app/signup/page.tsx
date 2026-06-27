import Link from "next/link";
import { signup } from "@/app/auth/actions";

export const dynamic = "force-dynamic";

export default function SignupPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  return (
    <div className="max-w-md mx-auto px-6 py-20">
      <p className="eyebrow text-center">Join the atelier</p>
      <h1 className="font-display text-4xl text-center mt-2 mb-8 text-ink">
        Create account
      </h1>

      {searchParams.error && (
        <p className="mb-6 bg-wine/10 border border-wine/30 text-wine text-sm px-4 py-3">
          {searchParams.error}
        </p>
      )}

      <form action={signup} className="space-y-5">
        <div>
          <label className="block text-sm mb-1.5 text-muted-text" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full border border-muted bg-paper px-4 py-3 focus:outline-none focus:border-wine"
          />
        </div>
        <div>
          <label
            className="block text-sm mb-1.5 text-muted-text"
            htmlFor="password"
          >
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
            className="w-full border border-muted bg-paper px-4 py-3 focus:outline-none focus:border-wine"
          />
          <p className="text-xs text-muted-text mt-1.5">
            At least 6 characters.
          </p>
        </div>
        <button
          type="submit"
          className="w-full bg-wine text-bone py-3.5 tracking-wide hover:bg-wine-deep transition-colors"
        >
          Create account
        </button>
      </form>

      <p className="text-center text-sm text-muted-text mt-6">
        Already have an account?{" "}
        <Link href="/login" className="text-wine underline underline-offset-4">
          Sign in
        </Link>
      </p>
    </div>
  );
}

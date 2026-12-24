"use client";
import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="shell pt-(--space-xl)">
      <h1 className="text-title">Something went wrong on this page</h1>
      <p className="lead mt-(--space-s)">Your cart is safe. Try the page again, or go back to the shop.</p>
      <div className="mt-(--space-l) flex flex-wrap gap-3">
        <button type="button" className="button button--large" onClick={reset}>
          Try again
        </button>
        <Link href="/shop" className="button button--quiet button--large">
          Go to the shop
        </Link>
      </div>
      {error.digest && <p className="mt-(--space-m) text-caption text-muted">Reference: {error.digest}</p>}
    </div>
  );
}

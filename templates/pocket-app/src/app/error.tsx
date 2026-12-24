"use client";
/* Error state for any page: says what happened and offers a retry. */
import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="shell error-state">
      <h1 className="page-head__title">Something went wrong on this page.</h1>
      <p className="page-head__lead">It was our fault, not yours. Try again, or go back to the home page.</p>
      <div className="not-found__links">
        <button type="button" className="btn btn--ink" onClick={() => reset()}>
          Try again
        </button>
        <Link href="/" className="btn btn--quiet">
          Home page
        </Link>
      </div>
    </div>
  );
}

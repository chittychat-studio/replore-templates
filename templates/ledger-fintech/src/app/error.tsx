"use client";
/* Error state for any page: says what happened, keeps the reader calm, offers a retry. */
import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="shell state-page">
      <div className="state-page__art state-page__art--error" aria-hidden="true">
        <span className="state-bar pot-tax" />
        <span className="state-bar pot-bills" />
        <span className="state-bar pot-pay" />
      </div>
      <div role="alert">
        <p className="kicker">Something went wrong</p>
        <h1 className="page-head__title">This page did not load.</h1>
        <p className="page-head__lead">The fault is ours. Nothing in your account has changed. Try again, or go back to the home page.</p>
        <div className="state-page__links">
          <button type="button" className="btn btn--ink" onClick={() => reset()}>
            Try again
          </button>
          <Link href="/" className="btn btn--quiet">
            Home page
          </Link>
        </div>
      </div>
    </div>
  );
}

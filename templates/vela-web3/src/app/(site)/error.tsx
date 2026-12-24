"use client";

import Link from "next/link";
import { useEffect } from "react";
import { pages } from "@/content/site";

/** Shown when a page in the site throws while rendering. Says what is safe and how to recover. */
export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Replace with your error reporting. Nothing is sent anywhere by default.
    console.error(error);
  }, [error]);

  const copy = pages.error;
  return (
    <section className="shell shell-narrow grid min-h-[70svh] content-center py-(--space-2xl)" role="alert">
      <p className="font-heading text-[clamp(1.25rem,1rem+0.8vw,1.625rem)] font-semibold text-danger">Error</p>
      <h1 className="page-title mt-3 text-[clamp(2.25rem,1.3rem+3.6vw,4rem)]">{copy.title}</h1>
      <p className="intro mt-(--space-s)">{copy.text}</p>
      <div className="mt-(--space-l) flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={() => reset()}>
          {copy.action}
        </button>
        <Link className="btn btn-quiet" href="/">
          Home page
        </Link>
      </div>
      {error.digest ? <p className="mt-(--space-m) text-caption text-muted">Reference: {error.digest}</p> : null}
    </section>
  );
}

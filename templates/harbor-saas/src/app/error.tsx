"use client";

import Link from "next/link";
import { useEffect } from "react";
import { errorPage } from "@/config/site";

/** Any page that throws while rendering lands here, with a retry. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main id="main" tabIndex={-1} className="shell grid min-h-svh place-content-center py-16 outline-none">
      <p className="font-heading text-[1.25rem] font-bold text-danger">Error</p>
      <h1 className="hero-title mt-3 max-w-[14ch]">{errorPage.title}</h1>
      <p className="mt-6 max-w-[44ch] text-intro leading-[1.4]">{errorPage.lead}</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn btn-primary">
          {errorPage.retry}
        </button>
        <Link href={errorPage.home.href} className="btn btn-quiet">
          {errorPage.home.label}
        </Link>
      </div>
    </main>
  );
}

"use client";

import { useEffect } from "react";
import { errorPage, site } from "@/config/site";
import { Alert } from "@/components/ui/icons";

/** Shown when a page in the site throws while rendering. */
export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Replace with your error reporting. Nothing is sent anywhere by default.
    console.error(error);
  }, [error]);

  return (
    <section className="wrap wrap-narrow grid min-h-[70svh] content-center pt-(--header-h) pb-(--space-2xl)">
      <div className="grid size-12 place-items-center rounded-full bg-surface text-danger">
        <Alert size={24} />
      </div>
      <h1 className="mt-6 text-title">{errorPage.title}</h1>
      <p className="mt-4 text-intro text-muted">{errorPage.lead}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={() => reset()}>
          {errorPage.retry}
        </button>
        <a className="btn btn-quiet" href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </div>
      {error.digest ? <p className="mt-6 text-caption text-muted">Reference: {error.digest}</p> : null}
    </section>
  );
}

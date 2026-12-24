import Link from "next/link";
import { notFound as copy } from "@/config/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

/*
  404. Its picture is the product's own idea: a ribbon that leaves a puck and stops short, with
  no agent at the other end. Drawn from the palette, so it suits light and dark.
*/
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="shell grid min-h-[80svh] items-center gap-10 pt-[calc(var(--header-h)+var(--space-l))] pb-(--space-2xl) lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-heading text-[1.25rem] font-normal text-accent-text">404</p>
            <h1 className="hero-title mt-4">{copy.title}</h1>
            <p className="mt-6 max-w-[44ch] text-intro leading-[1.42] text-muted">{copy.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={copy.home.href} className="btn btn-primary">
                {copy.home.label}
              </Link>
              <Link href={copy.agents.href} className="btn btn-quiet">
                {copy.agents.label}
              </Link>
            </div>
          </div>
          <svg viewBox="0 0 600 480" className="w-full lg:col-span-5 lg:col-start-8" aria-hidden="true" focusable="false">
            <path d="M150 300 Q 300 150 470 230" fill="none" stroke="var(--field)" strokeWidth="26" strokeLinecap="round" />
            <path d="M150 300 Q 300 150 470 230" fill="none" stroke="var(--accent)" strokeWidth="28" strokeLinecap="round" pathLength={1} strokeDasharray="0.3 2" strokeDashoffset={-0.7} />
            <circle cx="150" cy="300" r="62" fill="var(--ink)" />
            <circle cx="520" cy="250" r="44" fill="none" stroke="var(--border)" strokeWidth="5" strokeDasharray="10 12" />
          </svg>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

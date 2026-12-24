import Link from "next/link";
import { pages } from "@/content/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { OrbitFallback } from "@/components/orbit-fallback";

export const metadata = { title: "Page not found" };

/** 404, in Vela's own voice: the block you asked for was never produced. */
export default function NotFound() {
  const copy = pages.notFound;
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="shell grid min-h-[78svh] items-center gap-x-12 gap-y-10 py-(--space-2xl) lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-heading text-[clamp(1.25rem,1rem+0.8vw,1.625rem)] font-semibold text-accent-text">404</p>
            <h1 className="page-title mt-3">{copy.title}</h1>
            <p className="intro mt-(--space-m)">{copy.text}</p>
            <Link href={copy.action.href} className="btn btn-primary mt-(--space-l)">
              {copy.action.label}
            </Link>
          </div>
          <div className="lg:col-span-6" aria-hidden="true">
            <div className="scene relative mx-auto w-full max-w-[34rem] opacity-35 [--scene-ratio:5/4]">
              <OrbitFallback />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

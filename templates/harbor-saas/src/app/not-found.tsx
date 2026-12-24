import { notFound as copy } from "@/config/site";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { ButtonLink } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

/** 404, in Harbor's voice: the order is not on the floor. */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="shell grid min-h-[80svh] items-center gap-x-12 gap-y-12 pb-(--space-2xl) pt-[calc(var(--header-h)+var(--space-xl))] lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-heading text-[1.5rem] font-bold text-accent-text">{copy.code}</p>
            <h1 className="hero-title mt-3">{copy.title}</h1>
            <p className="mt-6 max-w-[40ch] text-intro leading-[1.4]">{copy.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={copy.primary.href}>{copy.primary.label}</ButtonLink>
              <ButtonLink href={copy.secondary.href} variant="quiet">
                {copy.secondary.label}
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-5" aria-hidden="true">
            {/* An empty lane: four bays, the third one missing its pallet. */}
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={i === 2 ? "aspect-[3/5] rounded-(--radius-m) bg-surface" : "aspect-[3/5] rounded-(--radius-m) bg-surface-2"}>
                  {i === 2 ? <div className="mx-auto mt-[40%] h-[12%] w-1/2 bg-accent" /> : null}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

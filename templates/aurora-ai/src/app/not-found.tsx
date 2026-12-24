import { notFound as copy } from "@/config/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ButtonLink } from "@/components/ui/button";
import { Mark } from "@/components/ui/logo";

export const metadata = { title: copy.title };

/** 404, in Aurora's own voice: the page is "not in our sources". */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="wrap grid min-h-[80svh] items-center gap-x-10 gap-y-12 pt-[calc(var(--header-h)_+_var(--space-xl))] pb-(--space-2xl) lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-heading text-[clamp(1.25rem,1rem+0.8vw,1.625rem)] font-semibold text-accent-text tabular">{copy.code}</p>
            <h1 className="hero-title mt-3">{copy.title}</h1>
            <p className="mt-6 max-w-[36ch] text-intro leading-[1.4]">{copy.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={copy.primary.href}>
                {copy.primary.label}
              </ButtonLink>
              <ButtonLink href={copy.secondary.href} variant="quiet">
                {copy.secondary.label}
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-6" aria-hidden="true">
            <div className="relative mx-auto grid aspect-square max-w-[30rem] place-items-center rounded-panel bg-surface">
              <Mark className="w-[56%] text-surface-2" dotColor="var(--accent)" />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

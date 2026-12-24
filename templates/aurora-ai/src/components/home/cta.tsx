import { cta } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Mark } from "@/components/ui/logo";

/** The closing field: one whole section in the brand green. */
export function Cta() {
  return (
    <section aria-labelledby="cta-title" className="pb-(--space-3xl)">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-panel bg-field px-6 py-14 text-field-ink sm:px-12 sm:py-20 lg:px-16">
          <div className="relative z-10 max-w-[38rem]">
            <h2 id="cta-title" data-reveal>
              {cta.title}
            </h2>
            <p data-reveal className="mt-6 text-intro leading-[1.4]">
              {cta.lead}
            </p>
            <div data-reveal className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={cta.primary.href} variant="field">
                {cta.primary.label}
              </ButtonLink>
              <ButtonLink href={cta.secondary.href} variant="field-quiet">
                {cta.secondary.label}
              </ButtonLink>
            </div>
          </div>
          <Mark
            dotColor="currentColor"
            className="pointer-events-none absolute -right-[6%] -bottom-[18%] hidden w-[48%] max-w-[36rem] text-field-ink opacity-[0.12] md:block"
          />
        </div>
      </div>
    </section>
  );
}

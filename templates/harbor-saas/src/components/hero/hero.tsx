import { hero } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { FlowScene } from "./flow-scene";

/**
 * First screen at 1440 x 900: headline, intro, both actions and the proof right under them on the
 * left; the ribbon scene with two pieces of the real app over it and the live lane counts on the
 * right, on the page's own ground.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="shell grid items-center gap-x-12 gap-y-10 pb-(--space-2xl) pt-[calc(var(--header-h)+var(--space-xl))] lg:min-h-[min(100svh,58rem)] lg:grid-cols-12 lg:pb-(--space-xl)">
      <div className="hero-in lg:col-span-6">
        <h1 id="hero-title" className="hero-title">
          {hero.title}
        </h1>
        <p className="mt-6 max-w-[40ch] text-intro leading-[1.4] text-ink">{hero.lead}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href={hero.primary.href}>{hero.primary.label}</ButtonLink>
          <ButtonLink href={hero.secondary.href} variant="quiet">
            {hero.secondary.label}
          </ButtonLink>
        </div>
        <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-4">
          {hero.proof.map((p) => (
            <div key={p.label} className="flex flex-col-reverse">
              <dt className="max-w-[22ch] text-caption text-muted">{p.label}</dt>
              <dd className="font-heading text-[1.75rem] font-bold leading-none tracking-[-0.02em]">{p.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-caption text-muted">
          {hero.note} {hero.proofNote}.
        </p>
      </div>
      <div className="lg:col-span-6">
        <FlowScene label={hero.sceneLabel} />
      </div>
    </section>
  );
}

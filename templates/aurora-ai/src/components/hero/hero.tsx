import { hero } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Mark } from "@/components/ui/logo";
import { AuroraField } from "./aurora-field";

/** First screen: the promise on the left, the mark assembling from points on the right. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-[calc(var(--header-h)_+_var(--space-xl))] pb-(--space-xl)">
      <div className="wrap grid items-center gap-x-10 gap-y-10 lg:min-h-[min(calc(100svh_-_var(--header-h)_-_6rem),46rem)] lg:grid-cols-12">
        <div className="hero-in lg:col-span-6">
          <h1 id="hero-title" className="hero-title">
            {hero.title}
          </h1>
          <p className="mt-7 max-w-[36ch] text-intro leading-[1.38]">{hero.lead}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href={hero.primary.href}>
              {hero.primary.label}
            </ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="quiet">
              {hero.secondary.label}
            </ButtonLink>
          </div>
          <p className="mt-5 text-caption text-muted">{hero.note}</p>
        </div>

        <div className="relative mx-auto w-full max-w-[36rem] lg:col-span-6 lg:max-w-none">
          <AuroraField label={hero.sceneLabel} />
          <HeroAnswer />
        </div>
      </div>
    </section>
  );
}

/*
  The answer card is pinned to the mark's right foot: its right edge lines up with the mark's
  right edge (the scene leaves 3% each side) and it overlaps the foot of the leg, so the mark and
  its proof read as one composed object. On phones it sits under the mark with the same overlap.
*/
function HeroAnswer() {
  const c = hero.card;
  return (
    <div
      data-ui
      className="ui ui-panel hero-card relative z-10 mx-auto -mt-[23%] w-[min(100%,24rem)] p-5 shadow-[var(--shadow-overlay)] lg:absolute lg:top-[60%] lg:right-[3%] lg:mt-0 lg:w-[min(25rem,60%)]"
    >
      <p className="flex items-center gap-2 text-[0.8125rem] font-medium ui-muted">
        <Mark className="h-2.5 w-auto text-ink" dotColor="var(--accent-text)" />
        {c.label}
      </p>
      <p className="mt-3 text-[0.9375rem] ui-muted">{c.question}</p>
      <p className="mt-1 font-heading text-[1.5rem] leading-[1.15] font-semibold tracking-[-0.02em]">
        {c.answer}
        {c.sources.map((s) => (
          <span key={s.n} className="cite text-[0.875rem]">
            {s.n}
          </span>
        ))}
      </p>
      <ul className="mt-4 grid gap-1.5">
        {c.sources.map((s) => (
          <li key={s.n} className="flex items-center gap-2.5 rounded-lg bg-surface px-2.5 py-2">
            <span className="cite m-0">{s.n}</span>
            <span className="min-w-0 flex-1 truncate font-medium">{s.name}</span>
            <span className="shrink-0 ui-muted">{s.where}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

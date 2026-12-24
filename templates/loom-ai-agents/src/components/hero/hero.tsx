import Link from "next/link";
import { hero, proof } from "@/config/site";
import { LoomScene } from "./loom-scene";

function formatFigure(f: (typeof proof.figures)[number]) {
  const n = f.decimals ? f.value.toFixed(f.decimals) : String(f.value);
  return `${f.prefix ?? ""}${n}${f.suffix ?? ""}`;
}

/*
  First screen: the promise, the one-paragraph explanation and the two actions on the left, with
  the proof right under the buttons (three figures, counted up by the engine); the crew at work on
  the right, with the run it is playing shown as a live strip of the product under the scene.
  At 1440 x 900 all of it, figures included, sits above the fold.
*/
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-[calc(var(--header-h)+clamp(1.5rem,4vh,3.5rem))] pb-(--space-xl)">
      <div className="shell grid items-center gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="hero-in lg:col-span-6 xl:col-span-5">
          <h1 id="hero-title" className="hero-title">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-[40ch] text-intro leading-[1.42] text-muted">{hero.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href={hero.primary.href} className="btn btn-primary">
              {hero.primary.label}
              <span aria-hidden="true" className="btn-arrow">
                &rarr;
              </span>
            </Link>
            <a href={hero.secondary.href} className="btn btn-quiet">
              {hero.secondary.label}
            </a>
          </div>
          <p className="mt-4 text-caption text-muted">{hero.note}</p>

          <dl aria-label="Weft in numbers" className="hero-figures measure-none mt-8 grid grid-cols-3 gap-x-5 pt-5">
            {proof.figures.map((f) => (
              <div key={f.label} className="flex flex-col-reverse gap-1.5">
                <dt className="text-caption leading-[1.3] text-muted">{f.label}</dt>
                <dd className="font-heading text-[clamp(1.75rem,1.3rem+1.2vw,2.5rem)] leading-none font-normal tracking-[-0.015em]">
                  {f.value > 0 ? (
                    <span data-count data-count-to={f.value} data-count-decimals={f.decimals ?? 0} data-count-suffix={f.suffix ?? ""}>
                      {formatFigure(f)}
                    </span>
                  ) : (
                    formatFigure(f)
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6 xl:col-span-7">
          <LoomScene />
        </div>
      </div>
    </section>
  );
}

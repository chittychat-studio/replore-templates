import Link from "next/link";
import { hero, site } from "@/content/site";
import { OrbitScene } from "../orbit-scene";
import { NetworkPulse } from "./network-pulse";

/*
  First screen at 1440 x 900: the headline, the intro, both actions and the live network panel all
  fit above the fold, with the validator orbit filling the right half on the page's own ground.
  The panel sits straight under the buttons: proof where the decision is made.
*/
export function Hero() {
  return (
    <section className="shell hero" aria-labelledby="hero-title">
      <div className="order-1 min-w-0">
        <h1 id="hero-title" className="hero-title">
          {hero.title}
        </h1>
        <p className="intro mt-(--space-m)">{hero.intro}</p>
        <div className="mt-(--space-l) flex flex-wrap gap-3">
          <Link href={hero.primary.href} className="btn btn-primary">
            {hero.primary.label}
          </Link>
          <Link href={hero.secondary.href} className="btn btn-quiet">
            {hero.secondary.label}
          </Link>
        </div>

        <NetworkPulse />
        <p className="mt-(--space-xs) text-caption text-muted">{site.sampleNote}</p>
      </div>

      <div className="order-2">
        <OrbitScene label={hero.sceneLabel} />
        <p className="mx-auto mt-2 max-w-[34ch] text-center text-caption text-muted" aria-hidden="true">
          {hero.caption}
        </p>
      </div>
    </section>
  );
}

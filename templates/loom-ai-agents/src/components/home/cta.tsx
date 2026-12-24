import Link from "next/link";
import { cta } from "@/config/site";
import { WeaveDraw } from "./weave-draw";

/**
 * Closing call to action, on the ink. The picture is the mark's idea drawn large: warp threads,
 * then the accent weft passing over and under them, drawn in with anime.js as the panel arrives.
 */
export function Cta() {
  return (
    <section aria-labelledby="cta-title" className="pb-(--space-2xl)">
      <div className="shell">
        <div className="relative isolate grid items-center gap-y-10 overflow-hidden rounded-panel bg-ink px-6 py-(--space-2xl) text-bg sm:px-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="cta-title" className="section-title">
              {cta.title}
            </h2>
            <p className="mt-5 max-w-[40ch] text-intro leading-[1.42] opacity-80">{cta.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={cta.primary.href} className="btn btn-primary">
                {cta.primary.label}
                <span aria-hidden="true" className="btn-arrow">
                  &rarr;
                </span>
              </Link>
              <a href={cta.secondary.href} className="btn bg-bg/10 text-bg hover:bg-bg/20">
                {cta.secondary.label}
              </a>
            </div>
          </div>
          <WeaveDraw className="hidden w-full max-w-[22rem] justify-self-end text-bg/30 lg:col-span-4 lg:col-start-9 lg:block" />
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ecosystem, projects } from "@/content/site";
import { ProjectRow } from "../project-row";
import { SampleNote } from "../sample-note";
import { AppDeck } from "./app-deck";

/*
  Featured apps as a card shuffle beside the heading, then the other live apps as rows.
  The deck is the one image-led moment between the spec sheet and the tables further down.
*/
export function EcosystemPreview() {
  const featured = new Set(ecosystem.featured.map((f) => f.name));
  const more = projects.filter((p) => p.status === "Live" && !featured.has(p.name)).slice(0, 4);
  return (
    <section className="shell band" aria-labelledby="eco-title">
      <div className="grid items-center gap-x-12 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="eco-title" className="band-title">
            {ecosystem.title}
          </h2>
          <p className="mt-(--space-m) max-w-[34ch]">{ecosystem.intro}</p>
          <Link href={ecosystem.link.href} className="link-arrow mt-(--space-m)">
            {ecosystem.link.label}
          </Link>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <AppDeck />
        </div>
      </div>

      <ul role="list" className="mt-(--space-2xl) grid gap-1 lg:-mx-[var(--space-s)]" data-reveal-group>
        {more.map((p) => (
          <li key={p.name} data-reveal>
            <ProjectRow p={p} />
          </li>
        ))}
      </ul>
      <SampleNote className="mt-(--space-s)" text="Sample apps, figures and demo photos. Replace them in src/content/site.ts." />
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ecosystem, pages, projects } from "@/content/site";
import { PageIntro } from "@/components/page-intro";
import { EcosystemBrowser } from "@/components/ecosystem-browser";
import { SampleNote } from "@/components/sample-note";
import { MotionRoot } from "@/components/motion-root";

export const metadata: Metadata = { title: pages.ecosystem.title, description: pages.ecosystem.intro };

export default function EcosystemPage() {
  const submit = pages.ecosystem.submit;
  return (
    <>
      <PageIntro title={pages.ecosystem.title} intro={pages.ecosystem.intro} />
      <section className="shell pb-(--space-2xl)" aria-label="Apps">
        <EcosystemBrowser projects={projects} categories={ecosystem.categories} />
        <SampleNote className="mt-(--space-m)" text="Sample apps. Replace them in src/content/site.ts." />
      </section>
      <section className="shell pb-(--space-3xl)" aria-labelledby="submit-title">
        <div className="on-field grid gap-6 rounded-[var(--radius-l)] p-(--space-l) md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <h2 id="submit-title" className="band-title">
              {submit.title}
            </h2>
            <p className="mt-(--space-s) max-w-[48ch] text-field-muted">{submit.text}</p>
          </div>
          <Link href={submit.href} className="btn btn-primary justify-self-start">
            {submit.label}
          </Link>
        </div>
      </section>
      <MotionRoot />
    </>
  );
}

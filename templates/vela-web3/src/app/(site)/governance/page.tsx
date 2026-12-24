import type { Metadata } from "next";
import { pages, proposals } from "@/content/site";
import { PageIntro } from "@/components/page-intro";
import { ProposalList } from "@/components/proposal-list";
import { SampleNote } from "@/components/sample-note";
import { MotionRoot } from "@/components/motion-root";

export const metadata: Metadata = { title: pages.governance.title, description: pages.governance.intro };

export default function GovernancePage() {
  const voting = proposals.filter((p) => p.status === "Voting").length;
  return (
    <>
      <PageIntro
        title={pages.governance.title}
        intro={pages.governance.intro}
        aside={
          <dl className="status-list lg:justify-end">
            <div className="flex flex-col-reverse">
              <dt>Open for voting</dt>
              <dd>{voting}</dd>
            </div>
            <div className="flex flex-col-reverse">
              <dt>Quorum</dt>
              <dd>33%</dd>
            </div>
            <div className="flex flex-col-reverse">
              <dt>Voting period</dt>
              <dd>14 days</dd>
            </div>
          </dl>
        }
      />
      <section className="shell pb-(--space-3xl)" aria-label="Proposals">
        <ProposalList proposals={proposals} />
        <SampleNote className="mt-(--space-m)" text="Sample proposals. Replace them in src/content/site.ts." />
      </section>
      <MotionRoot />
    </>
  );
}

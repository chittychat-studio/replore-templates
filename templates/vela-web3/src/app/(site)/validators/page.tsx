import type { Metadata } from "next";
import { pages, validators } from "@/content/site";
import { PageIntro } from "@/components/page-intro";
import { ValidatorTable } from "@/components/validator-table";
import { SeatMap } from "@/components/seat-map";
import { SampleNote } from "@/components/sample-note";
import { MotionRoot } from "@/components/motion-root";

export const metadata: Metadata = { title: pages.validators.title, description: pages.validators.intro };

export default function ValidatorsPage() {
  return (
    <>
      <PageIntro
        title={pages.validators.title}
        intro={pages.validators.intro}
        aside={<SeatMap label="The validator set" className="lg:ml-auto lg:max-w-[28rem]" />}
      />
      <section className="shell pb-(--space-3xl)" aria-label="All validators">
        <ValidatorTable validators={validators} />
        <SampleNote className="mt-(--space-m)" />
      </section>
      <MotionRoot />
    </>
  );
}

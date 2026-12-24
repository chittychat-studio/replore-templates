import { howItWorks } from "@/config/site";
import { BriefFragment, PermissionsFragment, RulesFragment } from "@/components/fragments/fragments";

/*
  A held stage (the engine's pinned story): the product screen stays in place while the three
  steps scroll past, and changes to match the step in the middle of the screen. Without script,
  every screen shows above its step.
*/
const frames = [BriefFragment, PermissionsFragment, RulesFragment];

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="bg-surface py-(--space-3xl)">
      <div className="shell">
        <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h2 id="how-title" data-reveal className="section-title lg:col-span-6">
            {howItWorks.title}
          </h2>
          <p data-reveal className="text-intro leading-[1.42] text-muted lg:col-span-5 lg:col-start-8">
            {howItWorks.lead}
          </p>
        </div>

        <div className="pinned how-pinned mt-(--space-2xl)" data-pinned>
          <div className="pinned__stage">
            {frames.map((Frame, i) => (
              <figure key={i} data-frame={i} className="mx-auto w-full max-w-[32rem]">
                <Frame />
              </figure>
            ))}
          </div>
          <ol className="pinned__steps">
            {howItWorks.steps.map((s, i) => (
              <li key={s.title} data-step>
                <p className="font-heading text-[1.25rem] font-normal text-accent-text">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-[clamp(1.75rem,1.2rem+1.9vw,2.75rem)] leading-[1.05] tracking-[-0.01em]">{s.title}</h3>
                <p className="mt-4 max-w-[38ch] text-intro leading-[1.45] text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

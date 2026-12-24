import { howItWorks } from "@/config/site";
import { AskFragment, ConnectFragment, ReadingFragment } from "@/components/fragments/fragments";

/*
  A held stage (the engine's pinned story): the product screen stays in place while the three
  steps scroll past, and changes to match the step in the middle of the screen. Order is carried
  by the list itself, not by step numbers. Without script, every screen shows above its step.
*/
const frames = [ConnectFragment, ReadingFragment, AskFragment];

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="bg-surface py-(--space-3xl)">
      <div className="wrap">
        <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h2 id="how-title" data-reveal className="lg:col-span-6">
            {howItWorks.title}
          </h2>
          <p data-reveal className="text-intro leading-[1.4] lg:col-span-5 lg:col-start-8">
            {howItWorks.lead}
          </p>
        </div>

        <div className="pinned how-pinned mt-(--space-2xl)" data-pinned>
          <div className="pinned__stage">
            {frames.map((Frame, i) => (
              <figure key={i} data-frame={i} className="mx-auto w-full max-w-[30rem]">
                <Frame className="bg-bg" />
              </figure>
            ))}
          </div>
          <ol className="pinned__steps">
            {howItWorks.steps.map((s) => (
              <li key={s.title} data-step>
                <h3 className="text-[clamp(1.75rem,1.2rem+1.9vw,2.75rem)] leading-[1.05] tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-4 max-w-[38ch] text-intro leading-[1.45] text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { crewSection } from "@/config/site";
import { BudgetFragment, ThreadFragment } from "@/components/fragments/fragments";
import { AgentDeck } from "./agent-deck";

/*
  The roster as a bento with one lead idea: the agents as a deck you can leaf through (the card
  shuffle), beside the thread they share, then the spend limit that keeps Billing honest. One
  surface, tiles in the ground colour, three different sizes rather than a grid of equal cards.
*/
export function Crew() {
  return (
    <section aria-labelledby="crew-title" className="band">
      <div className="shell">
        <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h2 id="crew-title" data-reveal className="section-title lg:col-span-7">
            {crewSection.title}
          </h2>
          <div data-reveal className="lg:col-span-5">
            <p className="text-intro leading-[1.42] text-muted">{crewSection.lead}</p>
            <Link href="/agents" className="link-quiet mt-4 inline-flex items-center gap-1.5 font-semibold text-accent-text">
              Browse all agents <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>

        <div data-reveal-group className="mt-(--space-xl) grid gap-3 rounded-panel bg-surface p-3 lg:grid-cols-12">
          <div data-reveal className="overflow-hidden rounded-panel bg-surface-2 px-4 pt-6 pb-4 sm:px-6 lg:col-span-5">
            <AgentDeck />
          </div>
          <div data-reveal className="lg:col-span-7">
            <ThreadFragment className="h-full" />
          </div>
          <div data-reveal className="lg:col-span-12">
            <BudgetFragment />
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { pages, type Proposal, type ProposalStatus } from "@/content/site";
import { ProposalRow } from "./proposal-row";
import { EmptyState } from "./empty-state";

type Filter = "All" | ProposalStatus;
const FILTERS: Filter[] = ["All", "Voting", "Passed", "Rejected", "Draft"];

/** Proposals filtered by status; newest first. */
export function ProposalList({ proposals }: { proposals: Proposal[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const sorted = [...proposals].sort((a, b) => b.opened.localeCompare(a.opened));
  const shown = filter === "All" ? sorted : sorted.filter((p) => p.status === filter);
  const count = (f: Filter) => (f === "All" ? proposals.length : proposals.filter((p) => p.status === f).length);

  return (
    <div>
      <div role="group" aria-label="Status" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f} <span className="font-normal opacity-70">{count(f)}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "proposal" : "proposals"} shown
      </p>
      <div className="mt-(--space-l)">
        {shown.length === 0 ? (
          <EmptyState text={pages.governance.empty} action={{ label: "Show all proposals", onClick: () => setFilter("All") }} />
        ) : (
          <ul role="list" className="grid gap-3">
            {shown.map((p) => (
              <li key={p.id}>
                <ProposalRow p={p} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

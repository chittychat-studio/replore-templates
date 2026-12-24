import Link from "next/link";
import type { Proposal } from "@/content/site";
import { formatDay, formatPercent } from "@/lib/format";
import { cn } from "@/lib/cn";

const PILL: Record<Proposal["status"], string> = {
  Voting: "pill pill-live",
  Passed: "pill pill-ok",
  Rejected: "pill pill-bad",
  Draft: "pill",
};

export function ProposalStatusPill({ status }: { status: Proposal["status"] }) {
  return <span className={PILL[status]}>{status}</span>;
}

/** The vote so far: yes in ink, no in the accent, abstain left as the track. */
export function VoteBar({ votes, className }: { votes: Proposal["votes"]; className?: string }) {
  return (
    <div className={cn("vote-bar", className)} aria-hidden="true">
      <span className="vote-yes" style={{ width: `${votes.yes}%` }} />
      <span className="vote-no" style={{ width: `${votes.no}%` }} />
    </div>
  );
}

function voteSummary(p: Proposal) {
  if (p.status === "Draft") return "Open for comments, not yet voting";
  return `${formatPercent(p.votes.yes)} yes, ${formatPercent(p.votes.no)} no, ${formatPercent(p.turnout)} turnout`;
}

/** One proposal as a row that links to its page. */
export function ProposalRow({ p }: { p: Proposal }) {
  const closing = p.status === "Voting" ? `Closes ${formatDay(p.closes)}` : p.status === "Draft" ? `Opened ${formatDay(p.opened)}` : `Closed ${formatDay(p.closes)}`;
  return (
    <Link
      href={`/governance/${p.id}`}
      className="link-quiet grid gap-x-8 gap-y-3 rounded-[var(--radius-l)] bg-surface p-(--space-m) text-ink transition-colors duration-200 hover:bg-surface-2 md:grid-cols-[minmax(0,1fr)_16rem] md:items-center"
    >
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-3 text-caption text-muted">
          <ProposalStatusPill status={p.status} />
          <span>{p.id.toUpperCase()}</span>
          <span>{closing}</span>
        </span>
        <span className="mt-3 block font-heading text-[clamp(1.375rem,1.15rem+0.8vw,1.875rem)] font-semibold leading-[1.15] tracking-[-0.015em]">
          {p.title}
        </span>
      </span>
      <span className="block">
        {p.status === "Draft" ? null : <VoteBar votes={p.votes} />}
        <span className="mt-2 block text-caption text-muted">{voteSummary(p)}</span>
      </span>
    </Link>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { proposals } from "@/content/site";
import { formatDay, formatPercent } from "@/lib/format";
import { ProposalStatusPill, VoteBar } from "@/components/proposal-row";
import { SampleNote } from "@/components/sample-note";
import { MotionRoot } from "@/components/motion-root";

type Params = { id: string };

export const dynamicParams = false;
export function generateStaticParams(): Params[] {
  return proposals.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { id } = await params;
  const p = proposals.find((x) => x.id === id);
  return p ? { title: `${p.id.toUpperCase()}: ${p.title}`, description: p.summary } : {};
}

export default async function ProposalPage({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const p = proposals.find((x) => x.id === id);
  if (!p) notFound();

  const draft = p.status === "Draft";
  const tally = [
    { label: "Yes", value: p.votes.yes, swatch: "bg-ink" },
    { label: "No", value: p.votes.no, swatch: "bg-accent" },
    { label: "Abstain", value: p.votes.abstain, swatch: "bg-surface-2" },
  ];

  return (
    <article className="shell pt-(--space-xl) pb-(--space-3xl)">
      <Link href="/governance" className="link-arrow text-ink">
        All proposals
      </Link>

      <header className="mt-(--space-l) max-w-[52rem]">
        <p className="flex flex-wrap items-center gap-3 text-caption text-muted">
          <ProposalStatusPill status={p.status} />
          <span>{p.id.toUpperCase()}</span>
          <span>Proposed by {p.author}</span>
        </p>
        <h1 className="page-title mt-(--space-s) text-[clamp(2.25rem,1.3rem+3.6vw,4.5rem)]">{p.title}</h1>
        <p className="intro mt-(--space-m) max-w-[44ch]">{p.summary}</p>
      </header>

      <div className="mt-(--space-2xl) grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-[1.5rem] font-semibold tracking-[-0.02em]">The case for it</h2>
          <div className="mt-(--space-s)">
            {p.body.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
          </div>

          <h2 className="mt-(--space-xl) text-[1.5rem] font-semibold tracking-[-0.02em]">What changes</h2>
          <div className="mt-(--space-s) overflow-x-auto" tabIndex={0} role="region" aria-label="Setting changes, scrollable">
            <table className="data-table sm:min-w-[28rem]">
              <caption className="sr-only">Network settings this proposal changes</caption>
              <thead>
                <tr>
                  <th scope="col">Setting</th>
                  <th scope="col">Now</th>
                  <th scope="col">If passed</th>
                </tr>
              </thead>
              <tbody>
                {p.changes.map((c) => (
                  <tr key={c.setting}>
                    <th scope="row">{c.setting}</th>
                    <td>{c.from}</td>
                    <td className="font-semibold">{c.to}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="lg:col-span-5" aria-label="Vote">
          <div className="rounded-[var(--radius-l)] bg-surface p-(--space-m) lg:sticky lg:top-[calc(var(--header-h)+var(--space-m))]">
            <h2 className="text-[1.5rem] font-semibold tracking-[-0.02em]">{draft ? "Not yet voting" : "The vote"}</h2>
            {draft ? (
              <p className="mt-3 text-muted">
                This proposal is open for comments. Voting starts when the author moves it on chain.
              </p>
            ) : (
              <>
                <VoteBar votes={p.votes} className="mt-(--space-s) h-3" />
                <dl className="mt-(--space-s) grid gap-2">
                  {tally.map((t) => (
                    <div key={t.label} className="flex items-center justify-between gap-4">
                      <dt className="flex items-center gap-2">
                        <span className={`size-2.5 rounded-full ${t.swatch}`} aria-hidden="true" />
                        {t.label}
                      </dt>
                      <dd className="font-semibold tabular">{formatPercent(t.value)}</dd>
                    </div>
                  ))}
                  <div className="flex items-center justify-between gap-4">
                    <dt>Turnout (33% needed)</dt>
                    <dd className="font-semibold tabular">{formatPercent(p.turnout)}</dd>
                  </div>
                </dl>
              </>
            )}
            <dl className="mt-(--space-m) grid gap-1 text-caption text-muted">
              <div className="flex justify-between gap-4">
                <dt>Opened</dt>
                <dd>{formatDay(p.opened)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>{p.status === "Voting" || draft ? "Closes" : "Closed"}</dt>
                <dd>{formatDay(p.closes)}</dd>
              </div>
            </dl>
            {p.status === "Voting" ? (
              <Link href="/validators" className="btn btn-primary mt-(--space-m) w-full">
                Choose a validator to vote
              </Link>
            ) : null}
          </div>
          <SampleNote className="mt-(--space-s)" text="Sample proposal and vote figures." />
        </aside>
      </div>
      <MotionRoot />
    </article>
  );
}

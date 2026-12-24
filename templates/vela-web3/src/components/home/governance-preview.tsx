import Link from "next/link";
import { governanceIntro, proposals } from "@/content/site";
import { ProposalRow } from "../proposal-row";

/** What the network is voting on now, and what it decided last. */
export function GovernancePreview() {
  const order = { Voting: 0, Passed: 1, Rejected: 2, Draft: 3 } as const;
  const latest = [...proposals].sort((a, b) => order[a.status] - order[b.status]).slice(0, 3);
  return (
    <section className="shell band" aria-labelledby="gov-title">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div>
          <h2 id="gov-title" className="band-title">
            {governanceIntro.title}
          </h2>
          <p className="mt-(--space-m) max-w-[46ch]">{governanceIntro.intro}</p>
        </div>
        <Link href={governanceIntro.link.href} className="link-arrow">
          {governanceIntro.link.label}
        </Link>
      </div>
      <ul role="list" className="mt-(--space-xl) grid gap-3">
        {latest.map((p) => (
          <li key={p.id}>
            <ProposalRow p={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}

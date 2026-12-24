import Link from "next/link";
import { security } from "@/content/site";
import { formatMonth } from "@/lib/format";
import { SampleNote } from "../sample-note";

/** Audits and the bug bounty, on one tone step up from the ground. */
export function Security() {
  return (
    <section id="security" className="bg-surface band scroll-mt-(--header-h)" aria-labelledby="security-title">
      <div className="shell grid gap-x-12 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="security-title" className="band-title">
            {security.title}
          </h2>
          <p className="mt-(--space-m) max-w-[38ch]">{security.intro}</p>
          <div className="mt-(--space-xl)">
            <p className="font-heading text-[clamp(3rem,1.6rem+5vw,5.5rem)] font-bold leading-[0.9] tracking-[-0.025em]">
              {security.bounty.amount}
            </p>
            <p className="mt-3 max-w-[36ch] text-muted">{security.bounty.text}</p>
            <Link href={security.bounty.link.href} className="link-arrow mt-4">
              {security.bounty.link.label}
            </Link>
          </div>
        </div>
        <div className="min-w-0 lg:col-span-7 lg:pt-3">
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Audit reports, scrollable">
            <table className="data-table min-w-[32rem]">
              <caption className="sr-only">Published audit reports</caption>
              <thead>
                <tr>
                  <th scope="col">Scope</th>
                  <th scope="col">Firm</th>
                  <th scope="col">Findings</th>
                  <th scope="col" className="num">Published</th>
                </tr>
              </thead>
              <tbody>
                {security.audits.map((a) => (
                  <tr key={a.scope}>
                    <th scope="row" className="font-semibold">
                      <a href="#" className="link-quiet text-ink">
                        {a.scope}
                      </a>
                    </th>
                    <td>{a.firm}</td>
                    <td>{a.findings}</td>
                    <td className="num">{formatMonth(a.date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <SampleNote className="mt-(--space-m)" text={security.auditNote} />
        </div>
      </div>
    </section>
  );
}

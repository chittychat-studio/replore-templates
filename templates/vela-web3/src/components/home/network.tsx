import Link from "next/link";
import { network, validators } from "@/content/site";
import { SeatMap } from "../seat-map";
import { ValidatorRow } from "../validator-row";
import { SampleNote } from "../sample-note";

/** The validator set: every seat at a glance on the left, the largest operators on the right. */
export function Network() {
  const total = validators.reduce((sum, v) => sum + v.stake, 0);
  const top = validators.filter((v) => v.status === "active").slice(0, 6);
  return (
    <section className="shell band" aria-labelledby="network-title">
      <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12">
        <h2 id="network-title" className="band-title lg:col-span-7">
          {network.title}
        </h2>
        <p className="text-intro leading-[1.4] lg:col-span-5 lg:max-w-[34ch] lg:self-end">{network.intro}</p>
      </div>

      <div className="mt-(--space-2xl) grid items-start gap-x-12 gap-y-14 lg:grid-cols-12">
        <SeatMap className="lg:col-span-5" label="The validator set" />
        <div className="min-w-0 lg:col-span-7">
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Largest validators, scrollable">
            <table className="data-table min-w-[30rem]">
              <caption className="sr-only">Largest active validators by stake</caption>
              <thead>
                <tr>
                  <th scope="col">Validator</th>
                  <th scope="col" className="num">Stake (VLA)</th>
                  <th scope="col" className="num">Commission</th>
                  <th scope="col" className="num">Uptime, 30 days</th>
                </tr>
              </thead>
              <tbody>
                {top.map((v) => (
                  <ValidatorRow key={v.name} v={v} share={(v.stake / total) * 100} compact />
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-(--space-m) flex flex-wrap items-center justify-between gap-4">
            <Link href={network.link.href} className="link-arrow">
              {network.link.label}
            </Link>
            <SampleNote />
          </div>
        </div>
      </div>
    </section>
  );
}

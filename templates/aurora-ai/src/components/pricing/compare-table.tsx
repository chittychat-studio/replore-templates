import { pricing } from "@/config/site";
import type { CompareValue } from "@/config/types";
import { Check, Minus } from "@/components/ui/icons";

function Cell({ value }: { value: CompareValue }) {
  if (value === true)
    return (
      <>
        <Check size={20} className="text-accent-text" />
        <span className="sr-only">Included</span>
      </>
    );
  if (value === false)
    return (
      <>
        <Minus size={20} className="text-muted opacity-60" />
        <span className="sr-only">Not included</span>
      </>
    );
  return <span>{value}</span>;
}

/** The full comparison as a real table: row headers, column headers, grouped rows. */
export function CompareTable() {
  const tiers = pricing.tiers;
  return (
    <section aria-labelledby="compare-title" className="section">
      <div className="wrap">
        <h2 id="compare-title" data-reveal>
          {pricing.compareTitle}
        </h2>
        <div className="mt-(--space-xl) mx-[calc(var(--gutter)_*_-1)] overflow-x-auto px-(--gutter)" tabIndex={0} role="region" aria-label={pricing.compareTitle}>
          <table className="w-full min-w-[44rem] border-separate border-spacing-0 text-left">
            <caption className="sr-only">Features included in each Aurora plan</caption>
            <thead>
              <tr>
                <td className="w-[40%] pb-4" />
                {tiers.map((t) => (
                  <th key={t.id} scope="col" className="pb-4 align-bottom font-heading text-[1.25rem] font-semibold tracking-[-0.02em]">
                    {t.name}
                    {t.highlight ? <span className="ml-2 inline-block size-2 rounded-full bg-accent align-middle" aria-hidden="true" /> : null}
                  </th>
                ))}
              </tr>
            </thead>
            {pricing.compare.map((g) => (
              <tbody key={g.title}>
                <tr>
                  <th scope="rowgroup" colSpan={4} className="pt-10 pb-3 text-[1.0625rem] font-semibold">
                    {g.title}
                  </th>
                </tr>
                {g.rows.map((r, i) => (
                  <tr key={r.label} className={i % 2 === 0 ? "bg-surface" : undefined}>
                    <th scope="row" className="rounded-l-xl px-4 py-3.5 font-normal">
                      {r.label}
                    </th>
                    {r.values.map((v, j) => (
                      <td key={j} className={j === 2 ? "rounded-r-xl px-4 py-3.5" : "px-4 py-3.5"}>
                        <Cell value={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}

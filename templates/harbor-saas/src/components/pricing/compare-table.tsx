import { Fragment } from "react";
import { plans, pricing } from "@/config/site";

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <span className="font-semibold text-accent-text">Included</span>;
  if (value === false) return <span className="text-muted">Not included</span>;
  return <>{value}</>;
}

export function CompareTable() {
  return (
    <div className="overflow-x-auto">
      <table className="data-table min-w-[40rem] text-[1rem]">
        <caption className="sr-only">{pricing.compareTitle}</caption>
        <thead>
          <tr>
            <td />
            {plans.map((p) => (
              <th key={p.id} scope="col" className="font-heading text-[1.125rem]! text-ink!">
                {p.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pricing.compare.map((g) => (
            <Fragment key={g.title}>
              <tr>
                <th scope="colgroup" colSpan={plans.length + 1} className="pt-8! text-accent-text!">
                  {g.title}
                </th>
              </tr>
              {g.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="font-medium! text-ink!">
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i}>
                      <Cell value={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

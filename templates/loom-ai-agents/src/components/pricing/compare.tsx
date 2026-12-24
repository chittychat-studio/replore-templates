import { pricing } from "@/config/site";

/** Every plan side by side. Scrolls sideways on a phone, with the row names kept in view. */
export function Compare() {
  const names = pricing.plans.map((p) => p.name);
  return (
    <section aria-labelledby="compare-title" className="band">
      <div className="shell">
        <h2 id="compare-title" data-reveal className="section-title">
          {pricing.compareTitle}
        </h2>
        <div className="measure-none mt-(--space-l) overflow-x-auto rounded-panel bg-surface" tabIndex={0} role="region" aria-labelledby="compare-title">
          <table className="w-full min-w-[40rem] text-left">
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 bg-surface px-4 py-4 font-medium text-muted sm:px-5">
                  <span className="sr-only">Feature</span>
                </th>
                {names.map((n, i) => (
                  <th key={n} scope="col" className="px-5 py-4 text-[1.125rem] font-semibold">
                    {n}
                    {pricing.plans[i].featured ? <span className="ml-2 inline-block size-2 rounded-full bg-accent align-middle" aria-hidden="true" /> : null}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pricing.compare.map((row) => (
                <tr key={row.label} className="[&>*]:border-t [&>*]:border-line">
                  <th scope="row" className="sticky left-0 w-40 bg-surface py-3.5 pl-4 pr-3 font-medium sm:w-auto sm:px-5">
                    {row.label}
                  </th>
                  {row.values.map((v, i) => (
                    <td key={i} className="figures px-5 py-3.5">
                      {v === true ? (
                        <span className="text-ink">Yes</span>
                      ) : v === false ? (
                        <span className="text-muted">No</span>
                      ) : (
                        v
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

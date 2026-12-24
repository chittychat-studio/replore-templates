import { proof } from "@/config/site";

/**
 * The customer strip under the hero. The three figures now sit in the hero, right under the
 * buttons; this row names who runs crews and repeats that the figures are samples.
 */
export function Proof() {
  return (
    <section aria-label="Customers" className="pb-(--space-2xl)">
      <div className="shell">
        <div data-reveal className="measure-none flex flex-col gap-5 border-t border-line pt-(--space-l) md:flex-row md:items-center md:gap-10">
          <p className="shrink-0 text-caption font-semibold text-muted">{proof.customersLabel}</p>
          <ul role="list" className="flex flex-wrap items-center gap-x-9 gap-y-4" aria-label="Sample customers">
            {proof.customers.map((c, i) => (
              <li key={c} className="flex items-center gap-2 text-[1.0625rem] font-semibold tracking-[-0.02em] text-muted">
                <Glyph i={i} />
                {c}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-caption text-muted">{proof.note}</p>
      </div>
    </section>
  );
}

/** Small authored wordmark glyphs for the fictional customers: woven squares, each a different pattern. */
function Glyph({ i }: { i: number }) {
  const patterns = [
    "M2 2h6v6H2zM10 10h6v6h-6z",
    "M2 6h14v6H2z",
    "M6 2h6v14H6z",
    "M2 2h14v4H2zM2 12h14v4H2z",
    "M9 1l8 8-8 8-8-8z",
    "M2 2h6v14H2zM10 2h6v6h-6z",
  ];
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      <path d={patterns[i % patterns.length]} fill="currentColor" />
    </svg>
  );
}

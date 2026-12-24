import { proof } from "@/config/site";

/** Three figures under the hero. The final figure is in the HTML; count-up only animates it. */
export function Proof() {
  return (
    <section aria-label="Aurora in numbers" className="pb-(--space-2xl)">
      <div className="wrap">
        <dl data-reveal-group className="grid gap-x-8 gap-y-8 rounded-panel bg-surface px-6 py-8 sm:grid-cols-3 sm:px-10 sm:py-10">
          {proof.stats.map((s) => (
            <div key={s.label} data-reveal className="flex flex-col-reverse gap-2">
              <dt className="max-w-[24ch] text-muted">{s.label}</dt>
              <dd className="font-heading text-[clamp(2.5rem,1.6rem+3vw,4.25rem)] leading-none font-semibold tracking-[-0.045em]">
                <span data-count className="tabular">
                  {s.value}
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-right text-caption text-muted">{proof.note}</p>
      </div>
    </section>
  );
}

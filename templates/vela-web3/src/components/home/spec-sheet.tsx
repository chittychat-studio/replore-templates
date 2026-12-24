import { spec } from "@/content/site";
import { SampleNote } from "../sample-note";

/** The network's numbers as a spec sheet on the field colour: one large figure per line. */
export function SpecSheet() {
  return (
    <section className="on-field band" aria-labelledby="spec-title">
      <div className="shell grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="spec-title" className="band-title">
            {spec.title}
          </h2>
          <p className="mt-(--space-m) max-w-[38ch] text-field-muted">{spec.intro}</p>
        </div>
        <dl className="grid gap-y-(--space-l) lg:col-span-7">
          {spec.rows.map((r) => (
            <div key={r.label} className="grid gap-x-8 gap-y-1 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:items-end">
              <dt className="order-2 pb-[0.4em]">
                <span className="block font-semibold">{r.label}</span>
                <span className="mt-1 block text-caption text-field-muted">{r.note}</span>
              </dt>
              <dd className="order-1 font-heading text-[clamp(3rem,1.6rem+5vw,6rem)] font-bold leading-[0.9] tracking-[-0.025em]">
                {r.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="shell mt-(--space-xl)">
        <SampleNote onField />
      </div>
    </section>
  );
}

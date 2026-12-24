import { guardrails } from "@/config/site";
import { AuditFragment } from "@/components/fragments/fragments";

/** The colour field: indigo by day, linen after dark. The claim the whole product rests on. */
export function Guardrails() {
  return (
    <section id="guardrails" aria-labelledby="guard-title" className="bg-field py-(--space-3xl) text-field-ink">
      <div className="shell grid gap-x-10 gap-y-(--space-xl) lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 id="guard-title" data-reveal className="section-title">
            {guardrails.title}
          </h2>
          <p data-reveal className="mt-6 max-w-[44ch] text-intro leading-[1.42] text-field-muted">
            {guardrails.lead}
          </p>
          <AuditFragment className="mt-(--space-xl) lg:max-w-[32rem]" />
        </div>
        <ul role="list" data-reveal-group className="grid content-start gap-x-8 gap-y-9 sm:grid-cols-2 lg:col-span-5 lg:col-start-8 lg:grid-cols-1">
          {guardrails.points.map((p, i) => (
            <li key={p.title} data-reveal className="grid grid-cols-[auto_1fr] gap-x-4">
              <span className="font-heading text-[1.25rem] leading-[1.3] font-normal text-field-muted">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-[1.375rem] leading-[1.25]">{p.title}</h3>
                <p className="mt-2 text-field-muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

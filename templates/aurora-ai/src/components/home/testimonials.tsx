import { testimonials } from "@/config/site";
import { initials } from "@/lib/format";

/* Sample quotes from fictional people. Replace with real customers who agreed to be quoted. */
export function Testimonials() {
  const [lead, ...rest] = testimonials.items;
  return (
    <section aria-labelledby="quotes-title" className="section">
      <div className="wrap">
        <h2 id="quotes-title" data-reveal className="max-w-[16ch]">
          {testimonials.title}
        </h2>
        <div className="mt-(--space-xl) grid gap-3 lg:grid-cols-12">
          {lead ? (
            <figure data-reveal className="flex flex-col justify-between gap-10 rounded-panel bg-ink p-7 text-bg sm:p-10 lg:col-span-7">
              <blockquote className="font-heading text-[clamp(1.5rem,1.1rem+1.5vw,2.25rem)] leading-[1.18] font-medium tracking-[-0.025em]">
                <p className="max-w-none">{lead.quote}</p>
              </blockquote>
              <Person name={lead.name} role={lead.role} org={lead.org} inverse />
            </figure>
          ) : null}
          <div className="grid gap-3 lg:col-span-5">
            {rest.map((t) => (
              <figure key={t.name} data-reveal className="flex flex-col justify-between gap-8 rounded-panel bg-surface p-7">
                <blockquote className="text-intro leading-[1.4]">
                  <p className="max-w-none">{t.quote}</p>
                </blockquote>
                <Person name={t.name} role={t.role} org={t.org} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Person({ name, role, org, inverse = false }: { name: string; role: string; org: string; inverse?: boolean }) {
  return (
    <figcaption className="flex items-center gap-3.5">
      {/* Portrait placeholder: initials on a tone step. See IMAGES.md, "Testimonial portraits". */}
      <span
        aria-hidden="true"
        className={
          inverse
            ? "grid size-12 shrink-0 place-items-center rounded-full bg-accent font-semibold text-accent-ink"
            : "grid size-12 shrink-0 place-items-center rounded-full bg-surface-2 font-semibold text-ink"
        }
      >
        {initials(name)}
      </span>
      <span className="min-w-0">
        <span className="block font-semibold">{name}</span>
        <span className={inverse ? "block opacity-75" : "block text-muted"}>
          {role}, {org}
        </span>
      </span>
    </figcaption>
  );
}

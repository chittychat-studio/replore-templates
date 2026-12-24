import { testimonials } from "@/config/site";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
}

/** One lead quote set large, two beside it. Portraits are initials until you add photographs. */
export function Testimonials() {
  const [lead, ...rest] = testimonials.items;
  return (
    <section aria-labelledby="quotes-title" className="band">
      <div className="shell">
        <h2 id="quotes-title" data-reveal className="section-title max-w-[16ch]">
          {testimonials.title}
        </h2>
        <div className="mt-(--space-xl) grid gap-3 lg:grid-cols-12">
          <figure data-reveal className="flex flex-col justify-between gap-10 rounded-panel bg-surface p-7 sm:p-9 lg:col-span-7">
            <blockquote className="font-heading text-[clamp(1.5rem,1.1rem+1.5vw,2.25rem)] leading-[1.18] font-normal tracking-[-0.01em] text-balance">
              &ldquo;{lead.quote}&rdquo;
            </blockquote>
            <Person q={lead} accent />
          </figure>
          <div className="grid gap-3 lg:col-span-5">
            {rest.map((q) => (
              <figure key={q.name} data-reveal className="flex flex-col justify-between gap-8 rounded-panel bg-surface p-7">
                <blockquote className="text-[1.125rem] leading-[1.5]">&ldquo;{q.quote}&rdquo;</blockquote>
                <Person q={q} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Person({ q, accent }: { q: (typeof testimonials.items)[number]; accent?: boolean }) {
  return (
    <figcaption className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className={
          accent
            ? "grid size-12 place-items-center rounded-full bg-accent font-semibold text-accent-ink"
            : "grid size-12 place-items-center rounded-full bg-surface-2 font-semibold text-ink"
        }
      >
        {initials(q.name)}
      </span>
      <span>
        <span className="block font-semibold">{q.name}</span>
        <span className="block text-caption text-muted">
          {q.role}, {q.company}
        </span>
      </span>
    </figcaption>
  );
}

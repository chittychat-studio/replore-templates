import { integrations } from "@/config/site";

/*
  Tool kinds set as type, not a grid of icon tiles: the names run on like a line of text in the
  display serif, and the three permission levels every connection gets sit under them as the
  product's own chips. Name the tools you really connect in site.ts.
*/
export function Integrations() {
  const levels = [
    { name: "Read", body: "Look, never change" },
    { name: "Draft", body: "Prepare for a person" },
    { name: "Write", body: "Act, within its limits" },
  ];
  return (
    <section aria-labelledby="tools-title" className="band">
      <div className="shell grid gap-x-10 gap-y-(--space-l) lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="tools-title" data-reveal className="section-title">
            {integrations.title}
          </h2>
          <p data-reveal className="mt-5 text-intro leading-[1.42] text-muted">
            {integrations.lead}
          </p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <ul
            role="list"
            data-reveal
            className="measure-none flex flex-wrap items-baseline gap-x-[0.45em] gap-y-1 font-heading text-[clamp(1.75rem,1.2rem+1.9vw,3rem)] leading-[1.15] tracking-[-0.01em]"
          >
            {integrations.items.map((t, i) => (
              <li key={t.name} className={i % 3 === 1 ? "text-muted" : undefined}>
                {t.name}
                {i < integrations.items.length - 1 ? <span className="text-muted">,</span> : null}
              </li>
            ))}
          </ul>
          <dl data-reveal className="ui mt-(--space-l) grid gap-2 sm:grid-cols-3">
            {levels.map((l) => (
              <div key={l.name} className="rounded-panel bg-surface px-4 py-3">
                <dt>
                  <span className="chip bg-bg">{l.name}</span>
                </dt>
                <dd className="mt-2 text-muted">{l.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

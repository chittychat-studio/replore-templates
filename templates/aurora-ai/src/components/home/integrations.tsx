import { integrations } from "@/config/site";
import { SourceIcon } from "@/components/ui/icons";

export function Integrations() {
  return (
    <section id="integrations" aria-labelledby="integrations-title" className="section">
      <div className="wrap grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)_+_2rem)]">
            <h2 id="integrations-title" data-reveal>
              {integrations.title}
            </h2>
            <p data-reveal className="mt-6 text-intro leading-[1.4]">
              {integrations.lead}
            </p>
          </div>
        </div>
        <ul data-reveal-group className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:col-span-8 lg:gap-x-8 lg:gap-y-12">
          {integrations.items.map((it) => (
            <li key={it.name} data-reveal>
              <span className="grid size-12 place-items-center rounded-full bg-surface text-ink">
                <SourceIcon name={it.icon} size={22} />
              </span>
              <h3 className="mt-4 font-body text-[1.0625rem] font-semibold tracking-normal">{it.name}</h3>
              <p className="mt-1 text-muted">{it.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

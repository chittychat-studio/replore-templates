import type { Faq as FaqItem } from "@/config/types";
import { PlusMinus } from "@/components/ui/icons";

/** Questions and answers as native disclosures: keyboard and screen reader support for free. */
export function Faq({ title, items, id = "faq" }: { title: string; items: FaqItem[]; id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section">
      <div className="wrap grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <h2 id={`${id}-title`} data-reveal className="max-w-[14ch] lg:col-span-4">
          {title}
        </h2>
        <div data-reveal-group className="grid gap-2 lg:col-span-8">
          {items.map((f) => (
            <details key={f.q} data-reveal className="disclosure group rounded-panel bg-surface">
              <summary className="flex min-h-16 items-center justify-between gap-6 rounded-panel px-5 py-4 text-[1.125rem] font-semibold sm:px-7">
                <span>{f.q}</span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-bg transition-colors group-open:bg-accent group-open:text-accent-ink">
                  <PlusMinus size={18} />
                </span>
              </summary>
              <div className="disclosure-body px-5 pb-6 sm:px-7">
                <p className="text-muted">{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

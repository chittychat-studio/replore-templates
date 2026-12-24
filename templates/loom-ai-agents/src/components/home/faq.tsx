import type { Faq as FaqItem } from "@/config/types";
import { PlusMinus } from "@/components/ui/icons";

/** Questions as native disclosures: keyboard and screen reader behaviour come for free. */
export function Faq({ title, items, id = "faq" }: { title: string; items: FaqItem[]; id?: string }) {
  return (
    <section aria-labelledby={`${id}-title`} className="band">
      <div className="shell grid gap-x-10 gap-y-8 lg:grid-cols-12">
        <h2 id={`${id}-title`} data-reveal className="section-title lg:col-span-4">
          {title}
        </h2>
        <div className="grid gap-2 lg:col-span-7 lg:col-start-6">
          {items.map((f) => (
            <details key={f.q} className="disclosure rounded-panel bg-surface">
              <summary className="flex min-h-16 items-center justify-between gap-6 px-5 py-4 text-[1.125rem] font-semibold sm:px-6">
                {f.q}
                <PlusMinus size={20} className="shrink-0 text-muted" />
              </summary>
              <div className="disclosure-body px-5 pb-6 sm:px-6">
                <p className="text-muted">{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

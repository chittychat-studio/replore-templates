import { faq } from "@/content/site";
import { Plus } from "../ui/glyphs";

/** Native details rows: keyboard and screen reader friendly with no script. */
export function Faq() {
  return (
    <section className="shell band" aria-labelledby="faq-title">
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <h2 id="faq-title" className="band-title lg:col-span-4">
          {faq.title}
        </h2>
        <div className="grid gap-2 lg:col-span-8">
          {faq.items.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>
                {item.q}
                <Plus className="faq-plus" size={22} />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import { closing } from "@/content/site";
import { NewsletterForm } from "./newsletter-form";

/** The last ask before the footer: one line, one form. */
export function Closing() {
  return (
    <section className="shell band" aria-labelledby="closing-title">
      <div className="grid items-end gap-x-12 gap-y-10 lg:grid-cols-12">
        <h2 id="closing-title" className="page-title lg:col-span-7">
          {closing.title}
        </h2>
        <div className="on-field rounded-[var(--radius-l)] p-(--space-l) lg:col-span-5">
          <p className="mb-(--space-m) text-intro leading-[1.35]">{closing.intro}</p>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { store } from "@/config/store";

export function SiteFooter() {
  return (
    <footer className="mt-(--space-3xl) overflow-hidden pt-(--space-2xl)">
      <div className="shell grid gap-(--space-xl) md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="text-intro">{store.description.split(". ")[0]}.</p>
          <p className="mt-4 text-caption text-muted">{store.sampleNotice}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7 md:col-start-6">
          {store.footer.columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-copy font-semibold tracking-normal">{col.title}</h2>
              <ul role="list" className="mt-3 space-y-1">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-quiet inline-flex min-h-10 items-center text-muted hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="shell mt-(--space-2xl)">
        <p className="monument select-none text-ink" aria-hidden="true">
          {store.name}
        </p>
        <div className="flex flex-wrap justify-between gap-4 py-6 text-caption text-muted">
          <p>{store.footer.legal}</p>
          <p>
            <a href={`mailto:${store.email}`} className="link-quiet">
              {store.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

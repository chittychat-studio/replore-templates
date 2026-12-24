import Link from "next/link";
import { footer, site } from "@/content/site";

/** A designed close: the link columns, the legal line, then the name at full width. */
export function SiteFooter() {
  return (
    <footer className="on-field overflow-clip pt-(--space-2xl)">
      <div className="shell grid gap-x-8 gap-y-10 md:grid-cols-12">
        <p className="text-intro leading-[1.35] md:col-span-5 md:max-w-[26ch]">{site.description}</p>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-6 md:col-start-7">
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-caption font-semibold text-field-muted">{col.title}</h2>
              <ul role="list" className="mt-3 grid gap-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="link-quiet text-field-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="shell mt-(--space-2xl) flex flex-col gap-2 text-caption text-field-muted sm:flex-row sm:justify-between">
        <p className="measure-none">{footer.legal}</p>
        <p className="measure-none shrink-0">
          © 2026 {footer.copyright}
        </p>
      </div>
      <p className="wordmark-xl shell measure-none mt-(--space-l) translate-y-[0.12em] select-none" aria-hidden="true">
        {site.name.toLowerCase()}
      </p>
    </footer>
  );
}

import Link from "next/link";
import { footer, site } from "@/config/site";
import { Logo } from "./ui/logo";
import { ThemeToggle } from "./theme-toggle";

export function SiteFooter() {
  return (
    <footer className="bg-surface pt-(--space-2xl)">
      <div className="shell">
        <div className="grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-12 md:gap-y-12">
          <div className="col-span-2 md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-[36ch] text-muted">{footer.blurb}</p>
          </div>
          {footer.columns.map((g) => (
            <nav key={g.title} aria-label={g.title} className="md:col-span-2">
              <h2 className="font-body text-copy font-semibold tracking-normal">{g.title}</h2>
              <ul className="mt-2 grid md:mt-4 md:gap-2.5">
                {g.links.map((l) => (
                  <li key={l.href + l.label}>
                    {l.href.startsWith("/") ? (
                      <Link href={l.href} className="link-quiet inline-flex min-h-11 items-center text-muted transition-colors md:min-h-0 hover:text-ink">
                        {l.label}
                      </Link>
                    ) : (
                      <a href={l.href} className="link-quiet inline-flex min-h-11 items-center text-muted transition-colors md:min-h-0 hover:text-ink">
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="md:col-span-1 md:justify-self-end">
            <ThemeToggle className="bg-bg" />
          </div>
        </div>

        <div className="measure-none mt-(--space-2xl) flex flex-col gap-3 pb-8 text-caption text-muted sm:flex-row sm:items-end sm:justify-between">
          <p>{site.sample}</p>
          <p className="shrink-0">&copy; 2026 {site.legal}</p>
        </div>
      </div>
      <p aria-hidden="true" className="monument max-w-none select-none overflow-hidden text-center leading-[0.74] text-surface-2">
        {site.name.toLowerCase()}
      </p>
    </footer>
  );
}

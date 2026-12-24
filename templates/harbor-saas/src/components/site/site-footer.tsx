import Link from "next/link";
import { footer, site } from "@/config/site";
import { Logo } from "@/components/ui/logo";

export function SiteFooter() {
  return (
    <footer className="bg-surface">
      <div className="shell grid grid-cols-2 gap-x-8 gap-y-8 py-(--space-2xl) md:grid-cols-12 md:gap-x-10 md:gap-y-12">
        <div className="col-span-2 md:col-span-5">
          <Logo />
          <p className="mt-4 max-w-[30ch] text-muted">{footer.blurb}</p>
        </div>
        {footer.columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="md:col-span-2">
            <h2 className="font-body text-caption font-semibold tracking-normal text-muted">{col.title}</h2>
            <ul role="list" className="mt-2 grid md:mt-4 md:gap-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith("/") ? (
                    <Link href={l.href} className="link-quiet inline-flex min-h-11 items-center md:min-h-0">
                      {l.label}
                    </Link>
                  ) : (
                    <a href={l.href} className="link-quiet inline-flex min-h-11 items-center md:min-h-0">
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="shell flex flex-col gap-2 pb-8 pt-0 text-caption text-muted sm:flex-row sm:justify-between">
        <p className="measure-none">{site.sampleNote}</p>
        <p className="measure-none">{footer.legal}</p>
      </div>
    </footer>
  );
}

/*
  Footer: a designed close. Link columns, the sample notice, credits, and the name at full width.
*/
import Link from "next/link";
import { site } from "@/config/site";
import { SundialMark } from "@/components/icons";

export function Footer() {
  const f = site.footer;
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <SundialMark size={36} />
            <p>{f.blurb}</p>
          </div>
          <nav className="site-footer__cols" aria-label="Footer">
            {f.columns.map((c) => (
              <div key={c.title}>
                <h2 className="site-footer__heading">{c.title}</h2>
                <ul role="list">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      {l.href.startsWith("/") ? <Link href={l.href}>{l.label}</Link> : <a href={l.href}>{l.label}</a>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        {site.showSampleNotes && <p className="site-footer__sample">{f.sampleNote}</p>}
        <p className="site-footer__legal">
          Copyright 2026 {site.company}. Set in Funnel Display and Funnel Sans (SIL Open Font License). 3D
          phone drawn with three.js (MIT).
        </p>
      </div>
      <p className="monument site-footer__name" aria-hidden="true">
        {site.name}
      </p>
    </footer>
  );
}

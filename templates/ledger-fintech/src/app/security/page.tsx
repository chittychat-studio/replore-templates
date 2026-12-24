import type { Metadata } from "next";
import { site } from "@/config/site";
import { MotionRoot } from "@/components/motion-root";

export const metadata: Metadata = {
  title: "Security",
  description: site.security.lead,
};

export default function SecurityPage() {
  const s = site.security;
  return (
    <>
      <header className="page-head shell">
        <h1 className="page-head__title">{s.title}</h1>
        <p className="page-head__lead">{s.lead}</p>
      </header>

      <div className="shell">
        <ul className="facts" role="list" data-reveal-group>
          {s.facts.map((f, i) => {
            return (
              <li key={f.title} className="fact" data-reveal>
                <span className="fact__no" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="fact__title">{f.title}</h2>
                <p>{f.body}</p>
              </li>
            );
          })}
        </ul>
      </div>

      <section className="section-pad" aria-labelledby="report-title">
        <div className="shell">
          <div className="report band--ink">
            <div>
              <h2 id="report-title" className="section-title">
                {s.report.title}
              </h2>
              <p className="section-lead">{s.report.body}</p>
            </div>
            <a className="btn btn--accent btn--large" href={`mailto:${s.report.email}`}>
              {s.report.email}
            </a>
          </div>
        </div>
      </section>
      <MotionRoot />
    </>
  );
}

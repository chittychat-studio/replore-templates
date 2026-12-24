import type { Metadata } from "next";
import { site } from "@/config/site";
import { PhoneFrame } from "@/components/phone-frame";
import { DownloadCta } from "@/components/download-cta";
import { EyeIcon, ExportIcon, LockIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Features",
  description: site.features.lead,
};

const TRUST_ICONS = [EyeIcon, LockIcon, ExportIcon];

export default function FeaturesPage() {
  const f = site.features;
  return (
    <>
      <header className="shell page-head">
        <h1 className="page-head__title">{f.title}</h1>
        <p className="page-head__lead">{f.lead}</p>
      </header>

      <div className="shell feature-list">
        {f.sections.map((s) => (
          <section key={s.id} id={s.id} className="feature" aria-labelledby={`${s.id}-title`}>
            <div>
              <h2 id={`${s.id}-title`} className="feature__title" data-reveal>
                {s.title}
              </h2>
              <p className="feature__body">{s.body}</p>
              <ul className="points" role="list">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="feature__stage" data-reveal="scale">
              <PhoneFrame screen={s.screen} />
            </div>
          </section>
        ))}
      </div>

      <section className="section surface" aria-labelledby="left-out-title">
        <div className="shell">
          <h2 id="left-out-title" className="section-title">
            {f.leftOutHeading}
          </h2>
          <ul className="left-out" role="list">
            {f.leftOut.map((l) => (
              <li key={l.title}>
                <p className="left-out__title">{l.title}</p>
                <p>{l.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="trust-title">
        <div className="shell">
          <h2 id="trust-title" className="section-title">
            {f.trustHeading}
          </h2>
          <ul className="trust" role="list">
            {f.trust.map((t, i) => {
              const Icon = TRUST_ICONS[i % TRUST_ICONS.length];
              return (
                <li key={t.title}>
                  <h3 className="trust__title">
                    <Icon />
                    {t.title}
                  </h3>
                  <p>{t.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <DownloadCta />
    </>
  );
}

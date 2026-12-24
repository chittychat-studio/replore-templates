import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Changelog",
  description: site.changelog.lead,
};

export default function ChangelogPage() {
  const c = site.changelog;
  return (
    <>
      <header className="shell page-head">
        <h1 className="page-head__title">{c.title}</h1>
        <p className="page-head__lead">{c.lead}</p>
      </header>
      <ol className="shell releases" role="list">
        {c.releases.map((r, i) => (
          <li key={r.version}>
            <article className="release" aria-labelledby={`v${r.version}`}>
              <div>
                <p className="release__version">{r.version}</p>
                <time className="release__date" dateTime={r.dateTime}>
                  {r.date}
                </time>
                {i === 0 && <span className="release__latest">Latest release</span>}
              </div>
              <div>
                <h2 id={`v${r.version}`} className="release__title">
                  <span className="sr-only">Version {r.version}: </span>
                  {r.title}
                </h2>
                {(
                  [
                    ["Added", r.added],
                    ["Improved", r.improved],
                    ["Fixed", r.fixed],
                  ] as const
                )
                  .filter(([, list]) => list.length > 0)
                  .map(([label, list]) => (
                    <div className="release__group" key={label}>
                      <h3>{label}</h3>
                      <ul>
                        {list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </>
  );
}

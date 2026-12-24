/* LegalPage: a starter legal text from site.legal, set for reading. */
import { MotionRoot } from "@/components/motion-root";
import { site } from "@/config/site";

type Doc = { title: string; updated: string; sections: { h: string; p: string }[] };

export function LegalPage({ doc }: { doc: Doc }) {
  return (
    <article className="shell legal">
      <header className="page-head page-head--flush">
        <h1 className="page-head__title">{doc.title}</h1>
        <p className="page-head__lead">Last updated {doc.updated}.</p>
        {site.showSampleNotes && <p className="sample-note">Starter text for a template. Have it rewritten and reviewed before launch.</p>}
      </header>
      {doc.sections.map((s) => (
        <section key={s.h} className="legal__section">
          <h2>{s.h}</h2>
          <p>{s.p}</p>
        </section>
      ))}
      <MotionRoot />
    </article>
  );
}

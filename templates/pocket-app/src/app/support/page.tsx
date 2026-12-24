import type { Metadata } from "next";
import { site } from "@/config/site";
import { SupportSearch } from "@/components/support-search";
import { MailIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Support",
  description: site.support.lead,
};

export default function SupportPage() {
  const s = site.support;
  return (
    <>
      <header className="shell page-head">
        <h1 className="page-head__title">{s.title}</h1>
        <p className="page-head__lead">{s.lead}</p>
      </header>
      <div className="shell support-grid">
        <section aria-label="Answers">
          <SupportSearch />
        </section>
        <aside className="contact" aria-labelledby="contact-title">
          <h2 id="contact-title" className="contact__title">
            {s.contactHeading}
          </h2>
          <p>{s.contactBody}</p>
          <a className="btn btn--ink" href={`mailto:${site.email}`}>
            <MailIcon />
            {site.email}
          </a>
        </aside>
      </div>
    </>
  );
}

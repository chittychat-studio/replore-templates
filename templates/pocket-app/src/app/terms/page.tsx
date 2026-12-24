import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms",
  description: `The terms for using ${site.name}.`,
};

/* Starter terms of use. Edit them for your app and have them reviewed before you publish. */
export default function TermsPage() {
  const l = site.legal;
  return (
    <>
      <header className="shell page-head">
        <h1 className="page-head__title">Terms of use</h1>
        <p className="page-head__lead">
          Last updated <time dateTime={l.updatedDateTime}>{l.updated}</time>.
        </p>
      </header>
      <div className="shell">
        <p className="legal-note">{l.note}</p>
        <article className="prose">
          <p>
            These terms are an agreement between you and {site.company} for using the {site.name} app and this website.
            By using either, you accept them.
          </p>
          <h2>The service</h2>
          <p>
            {site.name} helps you plan spending once a week. It shows information based on the data you link or enter.
            It is not financial advice, and it cannot move money.
          </p>
          <h2>Your account</h2>
          <ul>
            <li>You must be old enough to agree to these terms where you live.</li>
            <li>Keep your device and your account secure. Tell us at once if you think someone else has access.</li>
            <li>You are responsible for the accuracy of anything you enter by hand.</li>
          </ul>
          <h2>Premium</h2>
          <p>
            Premium is a subscription billed by the App Store or Google Play. Their terms cover payment, renewal,
            cancellation and refunds. Prices are shown in the store before you pay.
          </p>
          <h2>Acceptable use</h2>
          <p>Do not misuse the service, try to break its security, or use it for anything unlawful.</p>
          <h2>Availability</h2>
          <p>
            We work to keep {site.name} running but cannot promise it will always be available or free of errors. Bank
            connections depend on third parties and can pause.
          </p>
          <h2>Liability</h2>
          <p>
            To the extent the law allows, we are not liable for indirect losses or for decisions you make based on what
            the app shows. Nothing here limits liability that cannot be limited by law.
          </p>
          <h2>Ending the agreement</h2>
          <p>
            You can delete your account at any time in Settings. We may suspend accounts that break these terms, and will
            tell you why.
          </p>
          <h2>Contact</h2>
          <p>
            Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>, {l.address}.
          </p>
        </article>
      </div>
    </>
  );
}

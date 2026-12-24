import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${site.name} handles your data.`,
};

/* A starter privacy policy. Edit it for your app and have it reviewed before you publish. */
export default function PrivacyPage() {
  const l = site.legal;
  return (
    <>
      <header className="shell page-head">
        <h1 className="page-head__title">Privacy policy</h1>
        <p className="page-head__lead">
          Last updated <time dateTime={l.updatedDateTime}>{l.updated}</time>.
        </p>
      </header>
      <div className="shell">
        <p className="legal-note">{l.note}</p>
        <article className="prose">
          <p>
            This policy explains what {site.name} collects, why, and what you can do about it. {site.company} runs the
            app and this website and is responsible for your data. Our address: {l.address}.
          </p>
          <h2>What we collect</h2>
          <ul>
            <li>Account details: your email address and the check-in day and time you choose.</li>
            <li>
              Transactions from accounts you link, read-only, through a regulated open-banking provider: date, amount,
              merchant name and category.
            </li>
            <li>Things you enter yourself: jars, amounts, notes and hand-added spending.</li>
            <li>Basic diagnostics when the app crashes, without your transactions.</li>
          </ul>
          <h2>What we do not collect</h2>
          <p>
            We do not run advertising or tracking scripts on this website, and the app contains no ad networks. We never
            see your bank login details.
          </p>
          <h2>How we use it</h2>
          <ul>
            <li>To work out your weekly number, look back and jar dates.</li>
            <li>To send the one reminder and the bill alerts you turned on.</li>
            <li>To answer you when you write to support.</li>
          </ul>
          <h2>Who we share it with</h2>
          <p>
            Only the banking provider that fetches your transactions and the hosting company that stores our encrypted
            database. We do not sell data. If the law requires us to share data, we will tell you unless we are not
            allowed to.
          </p>
          <h2>How long we keep it</h2>
          <p>
            While your account is open. When you delete your account, your data is removed from our servers within 30
            days, including backups.
          </p>
          <h2>Your rights</h2>
          <p>
            You can see, export, correct and delete your data at any time from Settings, or by writing to{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>. Depending on where you live, you may also have the right to
            complain to your data protection authority.
          </p>
          <h2>Changes</h2>
          <p>When this policy changes, we update the date above and tell you in the app before the change applies.</p>
        </article>
      </div>
    </>
  );
}

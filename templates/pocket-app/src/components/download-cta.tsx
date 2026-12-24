/*
  DownloadCta: the close of the home page. The page's ink as a field, the store badges, and a
  QR code placeholder for visitors reading on a laptop.
*/
import { site } from "@/config/site";
import { StoreBadges } from "@/components/store-badges";
import { QrPlaceholder } from "@/components/qr-placeholder";
import { SundialMark } from "@/components/icons";

export function DownloadCta() {
  const d = site.download;
  return (
    <section id="download" className="cta" aria-labelledby="download-title">
      <div className="shell cta__grid">
        <div className="cta__copy">
          <SundialMark size={56} className="cta__mark" />
          <h2 id="download-title" className="cta__title">
            {d.heading}
          </h2>
          <p className="cta__lead">{d.lead}</p>
          <StoreBadges className="cta__badges" />
          <p className="cta__req">{d.requirements}</p>
        </div>
        <figure className="cta__qr">
          <QrPlaceholder className="cta__qr-code" label="QR code placeholder for the store page" />
          <figcaption>
            {d.qrLabel}
            {site.showSampleNotes && <span className="cta__qr-note"> Placeholder code, it does not scan yet.</span>}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

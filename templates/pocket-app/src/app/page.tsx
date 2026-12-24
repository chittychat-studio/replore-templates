import Link from "next/link";
import { site } from "@/config/site";
import { Story } from "@/components/story";
import { ScreensCarousel } from "@/components/screens-carousel";
import { Ratings } from "@/components/ratings";
import { PricingPlans } from "@/components/pricing-plans";
import { FaqList } from "@/components/faq";
import { DownloadCta } from "@/components/download-cta";

export default function HomePage() {
  return (
    <>
      <Story />
      <ScreensCarousel />
      <Ratings />

      <section id="pricing" className="section" aria-labelledby="pricing-title">
        <div className="shell plans-section">
          <div className="pricing-head">
            <div>
              <h2 id="pricing-title" className="section-title" data-reveal>
                {site.pricing.heading}
              </h2>
              <p className="section-lead" data-reveal>
                {site.pricing.lead}
              </p>
            </div>
            <Link href="/pricing" className="text-link">
              Compare plans in full
            </Link>
          </div>
          <div className="mt-10">
            <PricingPlans />
          </div>
        </div>
      </section>

      <section className="section section--flush-top" aria-labelledby="faq-title">
        <div className="shell faq-grid">
          <div>
            <h2 id="faq-title" className="section-title" data-reveal>
              Questions, answered
            </h2>
            <p className="section-lead">
              More in <Link href="/support">Support</Link>, or write to{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
          <FaqList items={site.faq.slice(0, 5)} />
        </div>
      </section>

      <DownloadCta />
    </>
  );
}

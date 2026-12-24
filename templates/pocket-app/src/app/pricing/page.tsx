import type { Metadata } from "next";
import { site } from "@/config/site";
import { PricingPlans } from "@/components/pricing-plans";
import { FaqList } from "@/components/faq";

export const metadata: Metadata = {
  title: "Pricing",
  description: site.pricing.lead,
};

export default function PricingPage() {
  const p = site.pricing;
  const premiumFaq = site.faq.filter((q) => q.topic === "Premium");
  return (
    <>
      <header className="shell page-head">
        <h1 className="page-head__title">{p.heading}</h1>
        <p className="page-head__lead">{p.lead}</p>
      </header>

      <section className="shell pb-16" aria-label="Plans">
        <PricingPlans headingLevel={2} />
      </section>

      <section className="section" aria-labelledby="compare-title">
        <div className="shell">
          <h2 id="compare-title" className="section-title">
            Free and Premium, line by line
          </h2>
          <div className="compare-wrap">
            <table className="compare">
              <caption className="sr-only">What each plan includes</caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Free</th>
                  <th scope="col">Premium</th>
                </tr>
              </thead>
              <tbody>
                {p.comparison.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.free}</td>
                    <td>{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--flush-top" aria-labelledby="pricing-faq-title">
        <div className="shell faq-grid">
          <h2 id="pricing-faq-title" className="section-title">
            Billing questions
          </h2>
          <FaqList items={premiumFaq} />
        </div>
      </section>
    </>
  );
}

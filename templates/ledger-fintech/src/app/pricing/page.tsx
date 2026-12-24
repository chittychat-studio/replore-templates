import type { Metadata } from "next";
import { site } from "@/config/site";
import { PricingPlans } from "@/components/pricing-plans";
import { FaqList } from "@/components/faq";
import { MotionRoot } from "@/components/motion-root";

export const metadata: Metadata = {
  title: "Pricing",
  description: site.pricing.lead,
};

export default function PricingPage() {
  const p = site.pricing;
  return (
    <>
      <header className="page-head shell">
        <h1 className="page-head__title">{p.title}</h1>
        <p className="page-head__lead">{p.lead}</p>
      </header>

      <div className="shell">
        <PricingPlans idPrefix="pricing" />
      </div>

      <section className="section-pad" aria-labelledby="compare-title">
        <div className="shell">
          <h2 id="compare-title" className="section-title">
            {p.compareTitle}
          </h2>
          <div className="table-scroll" role="region" aria-labelledby="compare-title" tabIndex={0}>
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Feature</span>
                  </th>
                  {p.compare.columns.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.compare.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    {r.values.map((v, i) => (
                      <td key={i} data-no={v === "No" ? "" : undefined}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-pad section-pad--top0" aria-labelledby="fees-title">
        <div className="shell fees">
          <div>
            <h2 id="fees-title" className="section-title">
              {p.feesTitle}
            </h2>
            <p className="section-lead">{p.feesLead}</p>
          </div>
          <dl className="fees__list">
            {p.fees.map((f) => (
              <div key={f.label} className="fees__row">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-pad section-pad--top0" aria-labelledby="billing-faq">
        <div className="shell faq-wrap">
          <h2 id="billing-faq" className="section-title">
            {p.faqTitle}
          </h2>
          <FaqList items={p.faq} />
        </div>
      </section>
      <MotionRoot />
    </>
  );
}

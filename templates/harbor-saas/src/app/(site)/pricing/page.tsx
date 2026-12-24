import type { Metadata } from "next";
import { pricing } from "@/config/site";
import { PricingPlans } from "@/components/pricing/pricing-plans";
import { CompareTable } from "@/components/pricing/compare-table";
import { Cta, Faq } from "@/components/home/sections";

export const metadata: Metadata = { title: "Pricing", description: pricing.lead };

export default function PricingPage() {
  return (
    <>
      <section aria-labelledby="pricing-title" className="shell pb-(--space-2xl) pt-[calc(var(--header-h)+var(--space-xl))]">
        <div className="hero-in max-w-4xl">
          <h1 id="pricing-title" className="hero-title">
            {pricing.title}
          </h1>
          <p className="mt-6 max-w-[46ch] text-intro leading-[1.4]">{pricing.lead}</p>
        </div>
        <div className="mt-(--space-xl)">
          <PricingPlans />
        </div>
      </section>
      <section aria-labelledby="compare-title" className="shell pb-(--space-2xl)">
        <h2 id="compare-title" className="text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)]">
          {pricing.compareTitle}
        </h2>
        <div className="mt-6">
          <CompareTable />
        </div>
      </section>
      <Faq title="Billing questions" />
      <Cta />
    </>
  );
}

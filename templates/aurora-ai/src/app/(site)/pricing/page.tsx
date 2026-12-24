import type { Metadata } from "next";
import { pricing } from "@/config/site";
import { PricingPlans } from "@/components/pricing/pricing-plans";
import { CompareTable } from "@/components/pricing/compare-table";
import { Faq } from "@/components/home/faq";
import { Cta } from "@/components/home/cta";

export const metadata: Metadata = {
  title: pricing.title,
  description: pricing.lead,
};

export default function PricingPage() {
  return (
    <>
      <section aria-labelledby="pricing-page-title" className="pt-[calc(var(--header-h)_+_var(--space-2xl))] pb-(--space-2xl)">
        <div className="wrap">
          <div className="max-w-[44rem]">
            <h1 id="pricing-page-title" className="hero-title">
              {pricing.title}
            </h1>
            <p className="mt-6 text-intro leading-[1.4]">{pricing.lead}</p>
          </div>
          <div className="mt-(--space-xl)">
            <PricingPlans />
          </div>
        </div>
      </section>
      <CompareTable />
      <Faq id="billing" title={pricing.faqTitle} items={pricing.faq} />
      <Cta />
    </>
  );
}

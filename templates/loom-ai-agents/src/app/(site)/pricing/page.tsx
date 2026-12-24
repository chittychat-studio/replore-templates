import type { Metadata } from "next";
import { pricing } from "@/config/site";
import { Plans } from "@/components/pricing/plans";
import { Compare } from "@/components/pricing/compare";
import { Faq } from "@/components/home/faq";
import { Cta } from "@/components/home/cta";
import { MotionRoot } from "@/components/motion-root";

export const metadata: Metadata = {
  title: "Pricing",
  description: pricing.lead,
};

export default function PricingPage() {
  return (
    <>
      <section aria-labelledby="pricing-page-title" className="pt-[calc(var(--header-h)+var(--space-xl))] pb-(--space-xl)">
        <div className="shell">
          <h1 id="pricing-page-title" className="hero-title max-w-[14ch]">
            {pricing.title}
          </h1>
          <p className="mt-6 max-w-[48ch] text-intro leading-[1.42] text-muted">{pricing.lead}</p>
          <div className="mt-(--space-xl)">
            <Plans />
          </div>
        </div>
      </section>
      <Compare />
      <Faq id="billing-faq" title="Billing questions" items={pricing.faqs} />
      <Cta />
      <MotionRoot />
    </>
  );
}

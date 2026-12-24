import Link from "next/link";
import { pricing } from "@/config/site";
import { TierCards } from "@/components/pricing/tier-cards";

export function PricingTeaser() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section">
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[40rem]">
            <h2 id="pricing-title" data-reveal>
              {pricing.teaserTitle}
            </h2>
            <p data-reveal className="mt-6 text-intro leading-[1.4]">
              {pricing.teaserLead}
            </p>
          </div>
          <Link href={pricing.teaserLink.href} className="link-slide shrink-0 font-semibold text-accent-text">
            {pricing.teaserLink.label}
          </Link>
        </div>
        <div className="mt-(--space-xl)">
          <TierCards billing="monthly" compact />
        </div>
      </div>
    </section>
  );
}

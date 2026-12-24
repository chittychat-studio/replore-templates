import Link from "next/link";
import { pricing } from "@/config/site";
import { Plans } from "@/components/pricing/plans";

export function PricingTeaser() {
  return (
    <section aria-labelledby="pricing-title" className="band">
      <div className="shell">
        <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
          <h2 id="pricing-title" data-reveal className="section-title lg:col-span-6">
            {pricing.title}
          </h2>
          <div data-reveal className="lg:col-span-5 lg:col-start-8">
            <p className="text-intro leading-[1.42] text-muted">{pricing.lead}</p>
            <Link href="/pricing" className="link-quiet mt-4 inline-flex items-center gap-1.5 font-semibold text-accent-text">
              Compare every plan <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
        <div className="mt-(--space-xl)">
          <Plans />
        </div>
      </div>
    </section>
  );
}

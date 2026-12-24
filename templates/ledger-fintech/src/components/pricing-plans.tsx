/*
  PricingPlans: three plans with a monthly and yearly switch that works without script. Two
  native radio buttons sit before the plans; CSS (:has) shows the matching price. Keyboard and
  screen readers get ordinary radio buttons.
*/
import Link from "next/link";
import { site } from "@/config/site";

export function PricingPlans({ idPrefix = "bill" }: { idPrefix?: string }) {
  const p = site.pricing;
  return (
    <div className="plans">
      <fieldset className="seg plans__switch">
        <legend className="sr-only">Billing period</legend>
        <label className="seg__opt">
          <input type="radio" name={`${idPrefix}-period`} value="monthly" defaultChecked />
          <span>Monthly</span>
        </label>
        <label className="seg__opt">
          <input type="radio" name={`${idPrefix}-period`} value="yearly" className="plans__yearly" />
          <span>Yearly, two months free</span>
        </label>
      </fieldset>

      <ul className="plans__grid" role="list">
        {p.plans.map((plan) => (
          <li key={plan.id} className={`plan ${plan.featured ? "plan--featured" : ""}`}>
            <div className="plan__head">
              <h3 className="plan__name">{plan.name}</h3>
              {plan.featured && <span className="chip chip--onfield">Most chosen</span>}
            </div>
            <p className="plan__for">{plan.forWho}</p>
            <p className="plan__price">
              {plan.monthly === 0 ? (
                <span className="plan__amount">Free</span>
              ) : (
                <>
                  <span className="plan__amount price-monthly">${plan.monthly}</span>
                  <span className="plan__amount price-yearly">${plan.yearly}</span>
                  <span className="plan__per">
                    a month<span className="price-yearly">, billed yearly</span>
                  </span>
                </>
              )}
            </p>
            <Link href={`/open-account?plan=${plan.id}`} className={`btn ${plan.featured ? "btn--ink" : "btn--quiet"} plan__cta`}>
              {plan.cta}
            </Link>
            <ul className="plan__points" role="list">
              {plan.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      {site.showSampleNotes && <p className="sample-note">{site.sampleNotes.prices}</p>}
    </div>
  );
}

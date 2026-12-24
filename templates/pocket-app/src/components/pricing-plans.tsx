/*
  PricingPlans: Free and Premium side by side, with a monthly / yearly switch. The switch is two
  real radio buttons and the swap is pure CSS (:has), so it works before and without script.
  The yearly saving and the monthly equivalent are worked out from the two prices.
*/
import { site } from "@/config/site";
import { price } from "@/lib/app-data";
import { Check } from "@/components/icons";

export function PricingPlans({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const { plans, note } = site.pricing;
  const premium = plans.find((p) => p.id === "premium");
  const saving =
    premium && premium.monthly > 0 ? Math.round((1 - premium.yearly / (premium.monthly * 12)) * 100) : 0;
  const PlanHeading = headingLevel === 2 ? "h3" : "h4";

  return (
    <div className="plans">
      <fieldset className="billing">
        <legend className="sr-only">Billing period</legend>
        <label className="billing__option">
          <input type="radio" name="billing" value="monthly" defaultChecked className="billing__input" />
          <span>Monthly</span>
        </label>
        <label className="billing__option">
          <input type="radio" name="billing" value="yearly" className="billing__input billing__input--yearly" />
          <span>
            Yearly{saving > 0 && <span className="billing__save">, save {saving}%</span>}
          </span>
        </label>
      </fieldset>

      <ul className="plans__list" role="list">
        {plans.map((p) => (
          <li key={p.id} className={`plan plan--${p.id}`}>
            <PlanHeading className="plan__name">{p.name}</PlanHeading>
            <p className="plan__price">
              <span className="plan__amount price--monthly">{price(p.monthly)}</span>
              <span className="plan__amount price--yearly">{price(p.yearly)}</span>
              <span className="plan__period">
                {p.monthly === 0 ? (
                  "forever"
                ) : (
                  <>
                    <span className="price--monthly">a month</span>
                    <span className="price--yearly">
                      a year, about {price(Math.floor((p.yearly / 12) * 100) / 100)} a month
                    </span>
                  </>
                )}
              </span>
            </p>
            <p className="plan__summary">{p.summary}</p>
            <ul className="plan__features" role="list">
              {p.features.map((f) => (
                <li key={f}>
                  <Check className="plan__check" />
                  {f}
                </li>
              ))}
            </ul>
            <a className={p.id === "premium" ? "btn btn--sun" : "btn btn--ink"} href="/#download">
              {p.cta}
            </a>
          </li>
        ))}
      </ul>
      <p className="plans__note">{note}</p>
    </div>
  );
}

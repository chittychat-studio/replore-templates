"use client";

import { useState } from "react";
import { pricing } from "@/config/site";
import { TierCards, type Billing } from "./tier-cards";

/** Monthly or yearly: a two-option radio group drawn as a sliding switch. */
export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const options: { value: Billing; label: string }[] = [
    { value: "monthly", label: pricing.billing.monthly },
    { value: "yearly", label: pricing.billing.yearly },
  ];
  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        <div
          role="radiogroup"
          aria-label="Billing period"
          data-value={billing}
          className="billing-switch grid grid-cols-2 rounded-full bg-surface p-1"
        >
          <span className="billing-switch__pill" aria-hidden="true" />
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={billing === o.value}
              onClick={() => setBilling(o.value)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                  e.preventDefault();
                  const next = billing === "monthly" ? "yearly" : "monthly";
                  setBilling(next);
                  const sibling = e.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`[data-option="${next}"]`);
                  sibling?.focus();
                }
              }}
              tabIndex={billing === o.value ? 0 : -1}
              data-option={o.value}
              className="min-h-11 min-w-28 rounded-full px-5 text-[0.9375rem] font-semibold transition-colors duration-200 aria-checked:text-bg"
            >
              {o.label}
            </button>
          ))}
        </div>
        <p className="text-muted">
          Yearly: <span className="font-semibold text-accent-text">{pricing.billing.yearlyNote}</span>
        </p>
      </div>
      <div className="mt-(--space-l)">
        <TierCards billing={billing} />
      </div>
    </>
  );
}

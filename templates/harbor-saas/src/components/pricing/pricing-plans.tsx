"use client";

import { useState } from "react";
import { plans, pricing } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { formatMoney } from "@/lib/format";
import { cn } from "@/lib/cn";
import { vars } from "@/lib/vars";

type Billing = "monthly" | "yearly";

/** Three plans with a monthly and yearly switch. The featured plan sits on the field colour. */
export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("yearly");
  const options: Billing[] = ["monthly", "yearly"];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        <div className="segmented" role="group" aria-label="Billing period" style={vars({ "--segments": 2, "--index": options.indexOf(billing) })}>
          <span className="segmented__pill" aria-hidden="true" />
          {options.map((o) => (
            <button key={o} type="button" aria-pressed={billing === o} onClick={() => setBilling(o)}>
              {o === "monthly" ? pricing.monthlyLabel : pricing.yearlyLabel}
            </button>
          ))}
        </div>
        <span className="chip chip-plain bg-accent-wash text-accent-text">{pricing.yearlyNote}</span>
      </div>

      <ul role="list" className="mt-8 grid gap-3 lg:grid-cols-3">
        {plans.map((p) => {
          const price = billing === "monthly" ? p.monthly : p.yearly;
          return (
            <li key={p.id} className={cn("flex flex-col rounded-panel p-6 sm:p-8", p.featured ? "band-field" : "bg-surface")}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-heading text-[1.5rem] font-bold tracking-[-0.015em]">{p.name}</h3>
                {p.featured ? <span className="chip chip-plain bg-field-ink text-field">{pricing.featuredLabel}</span> : null}
              </div>
              <p className={cn("mt-2", p.featured ? "opacity-80" : "text-muted")}>{p.blurb}</p>
              <p className="mt-8 flex items-baseline gap-2">
                <span key={`${p.id}-${billing}`} className="arrive font-heading text-[3.25rem] font-bold leading-none tracking-[-0.025em]">
                  {price === null ? pricing.customPrice : formatMoney(price)}
                </span>
              </p>
              <p className={cn("mt-2 text-caption", p.featured ? "opacity-80" : "text-muted")}>
                {p.unit}
                {price !== null && billing === "yearly" ? ", billed yearly" : ""}
              </p>
              <ButtonLink href={p.cta.href} variant={p.featured ? "primary" : "ink"} className="mt-8 w-full">
                {p.cta.label}
              </ButtonLink>
              <ul role="list" className="mt-8 grid gap-3">
                {p.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className={cn("mt-[0.55em] size-2 shrink-0", p.featured ? "bg-current" : "bg-accent")} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

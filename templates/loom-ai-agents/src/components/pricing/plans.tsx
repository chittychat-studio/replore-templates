"use client";

import Link from "next/link";
import { useState } from "react";
import { pricing } from "@/config/site";
import type { Plan } from "@/config/types";
import { cn, formatCount } from "@/lib/cn";

type Period = "monthly" | "yearly";

/** Monthly or yearly (a two-option radio group drawn as a sliding switch), then the three plans. */
export function Plans() {
  const [period, setPeriod] = useState<Period>("monthly");
  const options: { value: Period; label: string }[] = [
    { value: "monthly", label: pricing.monthlyLabel },
    { value: "yearly", label: pricing.yearlyLabel },
  ];
  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        <div role="radiogroup" aria-label="Billing period" data-value={period} className="segmented grid grid-cols-2 rounded-panel bg-surface p-1">
          <span className="segmented__block" aria-hidden="true" />
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={period === o.value}
              tabIndex={period === o.value ? 0 : -1}
              data-option={o.value}
              onClick={() => setPeriod(o.value)}
              onKeyDown={(e) => {
                if (["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].includes(e.key)) {
                  e.preventDefault();
                  const next = period === "monthly" ? "yearly" : "monthly";
                  setPeriod(next);
                  e.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`[data-option="${next}"]`)?.focus();
                }
              }}
              className="min-h-11 min-w-28 rounded-panel px-5 text-[0.9375rem] font-semibold transition-colors duration-200 aria-checked:text-bg"
            >
              {o.label}
            </button>
          ))}
        </div>
        <p className="text-muted">
          Yearly: <span className="font-semibold text-accent-text">{pricing.yearlyNote}</span>
        </p>
      </div>

      <ul role="list" className="mt-(--space-l) grid gap-3 lg:grid-cols-3">
        {pricing.plans.map((p) => (
          <PlanCard key={p.id} plan={p} period={period} />
        ))}
      </ul>
    </>
  );
}

function PlanCard({ plan, period }: { plan: Plan; period: Period }) {
  const price = period === "monthly" ? plan.monthly : plan.yearly;
  const external = !plan.cta.href.startsWith("/");
  const ctaClass = cn("btn mt-8 w-full", plan.featured ? "btn-primary" : "btn-ink");
  return (
    <li
      className={cn(
        "flex flex-col rounded-panel p-7",
        plan.featured ? "bg-ink text-bg" : "bg-surface text-ink",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[1.5rem]">{plan.name}</h3>
        {plan.featured ? <span className="chip chip-accent">Most teams</span> : null}
      </div>
      <p className={cn("mt-2", plan.featured ? "text-bg/75" : "text-muted")}>{plan.blurb}</p>

      <p className="mt-8 flex items-baseline gap-2" aria-live="polite">
        {price === null ? (
          <span className="font-heading text-[3rem] leading-none font-normal tracking-[-0.015em]">Let&rsquo;s talk</span>
        ) : (
          <>
            <span key={`${plan.id}-${period}`} className="arrive font-heading text-[3.5rem] leading-none font-normal tracking-[-0.015em]">
              {pricing.currency}
              {formatCount(price)}
            </span>
            <span className={plan.featured ? "text-bg/75" : "text-muted"}>{price === 0 ? "free" : "a month"}</span>
          </>
        )}
      </p>
      <p className={cn("mt-2 text-caption", plan.featured ? "text-bg/75" : "text-muted")}>
        {plan.priceNote}
        {price && period === "yearly" ? ", billed yearly" : ""}
      </p>

      {external ? (
        <a href={plan.cta.href} className={ctaClass}>
          {plan.cta.label}
        </a>
      ) : (
        <Link href={plan.cta.href} className={ctaClass}>
          {plan.cta.label}
          <span aria-hidden="true" className="btn-arrow">&rarr;</span>
        </Link>
      )}

      <ul role="list" className="mt-8 grid gap-3">
        {plan.includes.map((i) => (
          <li key={i} className="flex items-start gap-3">
            <span aria-hidden="true" className={cn("mt-[0.6em] size-1.5 shrink-0 rounded-[1px] bg-current", plan.featured ? "text-bg" : "text-accent-text")} />
            {i}
          </li>
        ))}
      </ul>
    </li>
  );
}

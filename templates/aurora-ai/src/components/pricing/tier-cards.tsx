import { pricing } from "@/config/site";
import type { Tier } from "@/config/types";
import { ButtonLink } from "@/components/ui/button";
import { Check } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

export type Billing = "monthly" | "yearly";

function price(t: Tier, billing: Billing) {
  const v = billing === "yearly" ? t.yearly : t.monthly;
  if (v === null) return { amount: "Custom", unit: t.unit };
  if (v === 0) return { amount: "$0", unit: t.unit };
  return { amount: `$${v}`, unit: billing === "yearly" ? `${t.unit}, billed yearly` : t.unit };
}

/** The three plans. Used on the home page (compact) and the pricing page (with the switch). */
export function TierCards({ billing, compact = false }: { billing: Billing; compact?: boolean }) {
  return (
    <ul data-reveal-group className="grid gap-3 lg:grid-cols-3">
      {pricing.tiers.map((t) => {
        const p = price(t, billing);
        const hi = !!t.highlight;
        return (
          <li
            key={t.id}
            data-reveal
            className={cn(
              "flex flex-col rounded-panel p-7 sm:p-8",
              hi ? "bg-ink text-bg" : "bg-surface text-ink",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <h3 className="text-[1.5rem]">{t.name}</h3>
              {t.badge ? (
                <span className="rounded-full bg-accent px-3 py-1 text-[0.8125rem] font-semibold text-accent-ink">{t.badge}</span>
              ) : null}
            </div>
            <p className={cn("mt-2", hi ? "opacity-80" : "text-muted")}>{t.summary}</p>

            <p className="mt-7 flex flex-wrap items-baseline gap-x-2">
              <span
                key={`${t.id}-${billing}`}
                className="arrive font-heading text-[3.25rem] leading-none font-semibold tracking-[-0.045em] tabular"
              >
                {p.amount}
              </span>
              <span className={cn("text-caption", hi ? "opacity-80" : "text-muted")}>{p.unit}</span>
            </p>

            <ButtonLink
              href={t.cta.href}
              variant={hi ? "primary" : "ink"}
              className="mt-7 w-full"
            >
              {t.cta.label}
            </ButtonLink>

            <ul className={cn("mt-8 grid gap-3", compact && "mt-7")}>
              {(compact ? t.features.slice(0, 4) : t.features).map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check size={18} className={cn("mt-[0.2em] shrink-0", !hi && "text-accent-text")} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}

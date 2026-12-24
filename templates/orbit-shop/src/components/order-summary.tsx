"use client";
import { useId, useState } from "react";
import { ProductArt } from "@/components/art";
import { store } from "@/config/store";
import { applyPromo, removePromo } from "@/lib/cart";
import { variantLabel } from "@/lib/catalog";
import { formatMoney, formatMoneyExact } from "@/lib/format";
import type { Totals } from "@/lib/pricing";

/** Promo code entry. Sample codes live in store.promoCodes; check real ones on the server. */
export function PromoForm({ applied }: { applied: Totals["promo"] }) {
  const id = useId();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  if (applied) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p>
          <span className="font-semibold">{applied.code}</span> <span className="text-muted">{applied.label}</span>
        </p>
        <button type="button" className="link-quiet min-h-11 font-semibold underline underline-offset-4" onClick={removePromo}>
          Remove code
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="form-field"
      onSubmit={(e) => {
        e.preventDefault();
        if (!code.trim()) {
          setError("Enter a code first.");
          return;
        }
        if (applyPromo(code)) {
          setCode("");
          setError("");
        } else {
          setError(`"${code.trim().toUpperCase()}" is not a code we recognise. Check the spelling, or try SAMPLE10.`);
        }
      }}
    >
      <label htmlFor={`${id}-promo`}>Promo code</label>
      <div className="flex gap-2">
        <input
          id={`${id}-promo`}
          className="input uppercase"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            if (error) setError("");
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-promo-error` : undefined}
        />
        <button type="submit" className="button button--quiet">
          Apply
        </button>
      </div>
      {error && (
        <p id={`${id}-promo-error`} className="form-field__error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

interface Props {
  totals: Totals;
  /** Show the item list (checkout) or only the sums (cart page). */
  showItems?: boolean;
  promo?: boolean;
  children?: React.ReactNode;
}

export function OrderSummary({ totals, showItems = false, promo = true, children }: Props) {
  return (
    <aside aria-labelledby="summary-title" className="grid gap-(--space-m) bg-surface p-(--space-m)">
      <h2 id="summary-title" className="text-intro">
        Order summary
      </h2>
      {showItems && (
        <ul role="list" className="grid gap-4">
          {totals.lines.map(({ line, product, colour, total }) => (
            <li key={line.key} className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-center gap-3">
              <span className="relative block aspect-[4/5] bg-bg">
                <ProductArt kind={product.art} colour={colour.hex} trim={colour.trim} className="h-full w-full" />
                <span className="absolute -top-2 -right-2 grid h-6 min-w-6 place-items-center rounded-full bg-ink px-1 text-[0.75rem] font-semibold text-bg tabular-nums">
                  <span className="sr-only">Quantity </span>
                  {line.qty}
                </span>
              </span>
              <span className="min-w-0">
                <span className="block font-semibold [overflow-wrap:anywhere]">{product.name}</span>
                <span className="block text-caption text-muted">{variantLabel(product, line.colour, line.size)}</span>
              </span>
              <span className="tabular-nums">{formatMoney(total)}</span>
            </li>
          ))}
        </ul>
      )}
      {promo && <PromoForm applied={totals.promo} />}
      <dl className="grid gap-2">
        <div className="flex justify-between gap-4">
          <dt>Subtotal</dt>
          <dd className="tabular-nums">{formatMoneyExact(totals.subtotal)}</dd>
        </div>
        {totals.discount > 0 && (
          <div className="flex justify-between gap-4 text-accent-text">
            <dt>Discount{totals.promo ? `, ${totals.promo.code}` : ""}</dt>
            <dd className="tabular-nums">-{formatMoneyExact(totals.discount)}</dd>
          </div>
        )}
        <div className="flex justify-between gap-4">
          <dt>Shipping</dt>
          <dd className="text-right tabular-nums">
            {totals.shipping === null
              ? totals.freeShippingRemaining === 0
                ? "Free"
                : `From ${formatMoney(store.shippingMethods[0].price)}`
              : totals.shipping === 0
                ? "Free"
                : formatMoneyExact(totals.shipping)}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>Tax</dt>
          <dd className="text-right text-muted">Worked out at payment</dd>
        </div>
        <div className="mt-2 flex items-baseline justify-between gap-4 text-intro font-semibold">
          <dt>Total</dt>
          <dd className="tabular-nums">{formatMoneyExact(totals.total)}</dd>
        </div>
      </dl>
      {totals.freeShippingRemaining > 0 && (
        <p className="text-caption text-muted">
          Add {formatMoney(totals.freeShippingRemaining)} more for free standard shipping.
        </p>
      )}
      {children}
    </aside>
  );
}

"use client";
/*
  Checkout in three steps: contact and address, shipping, payment.
  The payment step is a PLACEHOLDER for Stripe Checkout. This template collects no card details
  and takes no payment; "Place sample order" only writes a sample order to sessionStorage and
  shows the confirmation page. See README, "Connecting Stripe later".
*/
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import { CheckIcon, ChevronDownIcon } from "@/components/icons";
import { OrderSummary } from "@/components/order-summary";
import { useToday } from "@/components/product/delivery-estimate";
import { store, type ShippingMethod } from "@/config/store";
import { clearCart, useCart, useCartReady } from "@/lib/cart";
import { variantLabel } from "@/lib/catalog";
import { deliveryWindow } from "@/lib/delivery";
import { formatDay, formatMoney } from "@/lib/format";
import { orderNumber, saveOrder } from "@/lib/order";
import { computeTotals, shippingCost } from "@/lib/pricing";

type Step = 0 | 1 | 2;
const STEPS = ["Contact and address", "Shipping", "Payment"] as const;

interface Address {
  email: string;
  firstName: string;
  lastName: string;
  line1: string;
  line2: string;
  city: string;
  region: string;
  postcode: string;
  country: string;
  phone: string;
}

const EMPTY: Address = {
  email: "",
  firstName: "",
  lastName: "",
  line1: "",
  line2: "",
  city: "",
  region: "",
  postcode: "",
  country: store.countries[0],
  phone: "",
};

type Errors = Partial<Record<keyof Address, string>>;

function validate(a: Address): Errors {
  const e: Errors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a.email.trim())) e.email = "Enter an email address like name@example.com, for your receipt.";
  if (!a.firstName.trim()) e.firstName = "Enter your first name.";
  if (!a.lastName.trim()) e.lastName = "Enter your last name.";
  if (!a.line1.trim()) e.line1 = "Enter the street address.";
  if (!a.city.trim()) e.city = "Enter the town or city.";
  if (!a.postcode.trim()) e.postcode = "Enter the postcode or ZIP code.";
  return e;
}

function Field({
  id,
  label,
  error,
  hint,
  className = "",
  ...input
}: React.InputHTMLAttributes<HTMLInputElement> & { id: string; label: string; error?: string; hint?: string }) {
  const describedBy = [error ? `${id}-error` : "", hint ? `${id}-hint` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div className={`form-field ${className}`}>
      <label htmlFor={id}>{label}</label>
      <input id={id} className="input" aria-invalid={Boolean(error)} aria-describedby={describedBy} {...input} />
      {hint && (
        <p id={`${id}-hint`} className="form-field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="form-field__error">
          {error}
        </p>
      )}
    </div>
  );
}

export function CheckoutFlow() {
  const id = useId();
  const router = useRouter();
  const ready = useCartReady();
  const cart = useCart();
  const today = useToday();
  const [step, setStep] = useState<Step>(0);
  const [address, setAddress] = useState<Address>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [methodId, setMethodId] = useState<string>(store.shippingMethods[0].id);
  const [placing, setPlacing] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const method = (store.shippingMethods.find((m) => m.id === methodId) ?? store.shippingMethods[0]) as ShippingMethod;
  const totals = computeTotals(cart.lines, cart.promo, step >= 1 ? method : null);
  const merchandise = totals.subtotal - totals.discount;

  const set = (k: keyof Address) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setAddress((a) => ({ ...a, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  function go(next: Step) {
    setStep(next);
    // Move focus to the new step's heading so keyboard and screen reader users land on it.
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  function windowText(m: ShippingMethod) {
    if (!today) return m.detail;
    const w = deliveryWindow(m, new Date(today));
    return `Arrives ${formatDay(w.from)} to ${formatDay(w.to)}`;
  }

  if (!ready) {
    return (
      <div className="shell grid gap-(--space-xl) lg:grid-cols-12" aria-busy="true" aria-label="Loading checkout">
        <div className="grid gap-4 lg:col-span-7">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="skeleton h-14" />
          ))}
        </div>
        <div className="skeleton h-96 lg:col-span-4 lg:col-start-9" />
      </div>
    );
  }

  if (totals.count === 0 && !placing) {
    return (
      <div className="shell">
        <div className="grid justify-items-start gap-(--space-s) bg-surface p-(--space-xl)">
          <p className="text-title">Nothing to check out yet.</p>
          <p className="lead">Your cart is empty. Add the set or an accessory and come back.</p>
          <Link href="/shop" className="button button--large mt-2">
            Browse the shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="shell grid gap-(--space-xl) lg:grid-cols-12">
      <div className="lg:col-span-7">
        <ol role="list" className="grid grid-cols-3 gap-1" aria-label="Checkout steps">
          {STEPS.map((label, i) => {
            const done = i < step;
            const current = i === step;
            return (
              <li
                key={label}
                aria-current={current ? "step" : undefined}
                className={`flex min-h-12 items-center gap-2 px-3 text-caption font-semibold ${current ? "bg-ink text-bg" : done ? "bg-surface-2" : "bg-surface text-muted"}`}
              >
                {done && <CheckIcon size={16} className="shrink-0" />}
                <span>{label}</span>
                {done && <span className="sr-only">, done</span>}
              </li>
            );
          })}
        </ol>

        {step === 0 && (
          <form
            noValidate
            className="mt-(--space-l) grid gap-(--space-m)"
            onSubmit={(e) => {
              e.preventDefault();
              const found = validate(address);
              setErrors(found);
              const first = Object.keys(found)[0];
              if (first) {
                document.getElementById(`${id}-${first}`)?.focus();
                return;
              }
              go(1);
            }}
          >
            <h2 ref={headingRef} tabIndex={-1} className="text-intro outline-none">
              Contact and address
            </h2>
            {Object.keys(errors).some((k) => errors[k as keyof Address]) && (
              <p role="alert" className="bg-surface p-4 font-semibold text-danger">
                Some details are missing. Check the fields marked below.
              </p>
            )}
            <Field id={`${id}-email`} label="Email" type="email" autoComplete="email" inputMode="email" value={address.email} onChange={set("email")} error={errors.email} hint="For your receipt and delivery updates." />
            <div className="grid gap-(--space-m) sm:grid-cols-2">
              <Field id={`${id}-firstName`} label="First name" autoComplete="given-name" value={address.firstName} onChange={set("firstName")} error={errors.firstName} />
              <Field id={`${id}-lastName`} label="Last name" autoComplete="family-name" value={address.lastName} onChange={set("lastName")} error={errors.lastName} />
            </div>
            <Field id={`${id}-line1`} label="Street address" autoComplete="address-line1" value={address.line1} onChange={set("line1")} error={errors.line1} />
            <Field id={`${id}-line2`} label="Flat, suite or floor (optional)" autoComplete="address-line2" value={address.line2} onChange={set("line2")} />
            <div className="grid gap-(--space-m) sm:grid-cols-3">
              <Field id={`${id}-city`} label="Town or city" autoComplete="address-level2" value={address.city} onChange={set("city")} error={errors.city} />
              <Field id={`${id}-region`} label="State or county (optional)" autoComplete="address-level1" value={address.region} onChange={set("region")} />
              <Field id={`${id}-postcode`} label="Postcode or ZIP" autoComplete="postal-code" value={address.postcode} onChange={set("postcode")} error={errors.postcode} />
            </div>
            <div className="grid gap-(--space-m) sm:grid-cols-2">
              <div className="form-field">
                <label htmlFor={`${id}-country`}>Country</label>
                <div className="select-wrap">
                  <select id={`${id}-country`} className="input" autoComplete="country-name" value={address.country} onChange={set("country")}>
                    {store.countries.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                  <ChevronDownIcon size={16} />
                </div>
              </div>
              <Field id={`${id}-phone`} label="Phone (optional)" type="tel" autoComplete="tel" value={address.phone} onChange={set("phone")} hint="Only for the courier, if they cannot find you." />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link href="/cart" className="link-go min-h-11">
                Back to cart
              </Link>
              <button type="submit" className="button button--large">
                Continue to shipping
              </button>
            </div>
          </form>
        )}

        {step === 1 && (
          <form
            noValidate
            className="mt-(--space-l) grid gap-(--space-m)"
            onSubmit={(e) => {
              e.preventDefault();
              go(2);
            }}
          >
            <h2 ref={headingRef} tabIndex={-1} className="text-intro outline-none">
              Shipping
            </h2>
            <AddressRecap address={address} onChange={() => go(0)} />
            <fieldset className="m-0 grid gap-2 border-0 p-0">
              <legend className="mb-2 p-0 font-semibold">Shipping method</legend>
              {store.shippingMethods.map((m) => {
                const cost = shippingCost(m as ShippingMethod, merchandise);
                return (
                  <label
                    key={m.id}
                    className="flex min-h-16 cursor-pointer items-center gap-4 bg-surface px-4 py-3 has-[:checked]:bg-ink has-[:checked]:text-bg has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus"
                  >
                    <input
                      type="radio"
                      name={`${id}-method`}
                      value={m.id}
                      checked={methodId === m.id}
                      onChange={() => setMethodId(m.id)}
                      className="h-5 w-5 shrink-0 accent-current"
                    />
                    <span className="grid flex-1">
                      <span className="font-semibold">{m.name}</span>
                      <span className="text-caption opacity-85">{windowText(m as ShippingMethod)}</span>
                    </span>
                    <span className="font-semibold tabular-nums">{cost === 0 ? "Free" : formatMoney(cost)}</span>
                  </label>
                );
              })}
            </fieldset>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button type="button" className="link-go min-h-11" onClick={() => go(0)}>
                Back
              </button>
              <button type="submit" className="button button--large">
                Continue to payment
              </button>
            </div>
          </form>
        )}

        {step === 2 && (
          <div className="mt-(--space-l) grid gap-(--space-m)">
            <h2 ref={headingRef} tabIndex={-1} className="text-intro outline-none">
              Payment
            </h2>
            <AddressRecap address={address} onChange={() => go(0)} />
            <div className="flex flex-wrap items-center justify-between gap-3 bg-surface px-4 py-3">
              <p>
                <span className="font-semibold">{method.name} shipping.</span> <span className="text-muted">{windowText(method)}.</span>
              </p>
              <button type="button" className="link-quiet min-h-11 font-semibold underline underline-offset-4" onClick={() => go(1)}>
                Change
              </button>
            </div>

            {/* PLACEHOLDER: Stripe Checkout connects here. No card fields, no payment code. */}
            <section aria-labelledby={`${id}-pay`} className="grid gap-3 bg-field p-(--space-m) text-field-ink">
              <h3 id={`${id}-pay`} className="text-intro">
                Placeholder: Stripe Checkout connects here
              </h3>
              <p>
                In your store, this step hands over to Stripe Checkout, which takes the card, Apple Pay or Google Pay and works
                out the tax. This template collects no card details and charges nothing. The README explains how to connect it.
              </p>
            </section>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button type="button" className="link-go min-h-11" onClick={() => go(1)}>
                Back
              </button>
              <button
                type="button"
                className="button button--large"
                disabled={placing}
                onClick={() => {
                  setPlacing(true);
                  const w = deliveryWindow(method, new Date());
                  saveOrder({
                    number: orderNumber(),
                    placedAt: new Date().toISOString(),
                    email: address.email.trim(),
                    name: `${address.firstName.trim()} ${address.lastName.trim()}`,
                    address: [
                      address.line1,
                      address.line2,
                      [address.city, address.region, address.postcode].filter((s) => s.trim()).join(", "),
                      address.country,
                    ].filter((s) => s.trim()),
                    method: { name: method.name, detail: method.detail },
                    lines: totals.lines.map((l) => ({
                      name: l.product.name,
                      variant: variantLabel(l.product, l.line.colour, l.line.size),
                      qty: l.line.qty,
                      total: l.total,
                    })),
                    subtotal: totals.subtotal,
                    discount: totals.discount,
                    shipping: totals.shipping ?? 0,
                    total: totals.total,
                    arrives: `${formatDay(w.from)} to ${formatDay(w.to)}`,
                  });
                  clearCart();
                  router.push("/checkout/confirmation");
                }}
              >
                {placing ? "Placing order" : `Place sample order, ${formatMoney(totals.total)}`}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:col-span-5 lg:col-start-8 lg:self-start">
        <OrderSummary totals={totals} showItems />
      </div>
    </div>
  );
}

function AddressRecap({ address, onChange }: { address: Address; onChange: () => void }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 bg-surface px-4 py-3">
      <p>
        <span className="font-semibold">
          {address.firstName} {address.lastName}
        </span>
        , {address.line1}
        {address.line2 ? `, ${address.line2}` : ""}, {address.city} {address.postcode}, {address.country}.{" "}
        <span className="text-muted [overflow-wrap:anywhere]">{address.email}</span>
      </p>
      <button type="button" className="link-quiet min-h-11 font-semibold underline underline-offset-4" onClick={onChange}>
        Change
      </button>
    </div>
  );
}

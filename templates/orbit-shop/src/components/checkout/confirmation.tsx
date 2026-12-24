"use client";
import Link from "next/link";
import { CheckIcon } from "@/components/icons";
import { formatMoney, formatMoneyExact } from "@/lib/format";
import { useLastOrder } from "@/lib/order";

export function Confirmation() {
  const order = useLastOrder();

  if (order === undefined) {
    return (
      <div className="shell grid gap-4" aria-busy="true" aria-label="Loading your order">
        <div className="skeleton h-16 w-2/3" />
        <div className="skeleton h-6 w-1/2" />
        <div className="skeleton mt-6 h-64" />
      </div>
    );
  }

  if (order === null) {
    return (
      <div className="shell">
        <h1 className="text-title">No recent order</h1>
        <p className="lead mt-(--space-s)">
          Order confirmations show here straight after checkout. If you placed an order, the receipt is in your email.
        </p>
        <div className="mt-(--space-l) flex flex-wrap gap-3">
          <Link href="/shop" className="button button--large">
            Browse the shop
          </Link>
          <Link href="/shipping-returns" className="button button--quiet button--large">
            Shipping and returns
          </Link>
        </div>
      </div>
    );
  }

  const firstName = order.name.split(" ")[0] || "there";

  return (
    <div className="shell grid gap-(--space-xl) lg:grid-cols-12">
      <div className="lg:col-span-6">
        <p className="enter grid h-14 w-14 place-items-center bg-accent text-accent-ink" aria-hidden="true">
          <CheckIcon size={28} />
        </p>
        <h1 className="enter mt-(--space-m) text-title" style={{ "--i": 1 } as React.CSSProperties}>
          Thank you, {firstName}.
        </h1>
        <p className="lead enter mt-(--space-s)" style={{ "--i": 2 } as React.CSSProperties}>
          Order {order.number} is in. It should arrive {order.arrives}.
        </p>
        <p className="mt-(--space-s)">
          A receipt is on its way to <span className="font-semibold [overflow-wrap:anywhere]">{order.email}</span>.
        </p>
        <p className="mt-(--space-m) bg-surface p-4 text-caption">
          Sample order: this template took no payment and sent no email. With Stripe connected, this page shows the paid order.
        </p>
        <div className="mt-(--space-l) flex flex-wrap gap-3">
          <Link href="/shop" className="button button--large">
            Keep shopping
          </Link>
          <Link href="/shipping-returns" className="button button--quiet button--large">
            Shipping and returns
          </Link>
        </div>
      </div>

      <section aria-labelledby="receipt-title" className="grid content-start gap-(--space-m) bg-surface p-(--space-m) lg:col-span-5 lg:col-start-8">
        <h2 id="receipt-title" className="text-intro">
          Order {order.number}
        </h2>
        <ul role="list" className="grid gap-3">
          {order.lines.map((l, i) => (
            <li key={i} className="flex justify-between gap-4">
              <span>
                <span className="font-semibold">
                  {l.qty} x {l.name}
                </span>
                {l.variant && <span className="block text-caption text-muted">{l.variant}</span>}
              </span>
              <span className="tabular-nums">{formatMoney(l.total)}</span>
            </li>
          ))}
        </ul>
        <dl className="grid gap-2">
          <div className="flex justify-between gap-4">
            <dt>Subtotal</dt>
            <dd className="tabular-nums">{formatMoneyExact(order.subtotal)}</dd>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between gap-4 text-accent-text">
              <dt>Discount</dt>
              <dd className="tabular-nums">-{formatMoneyExact(order.discount)}</dd>
            </div>
          )}
          <div className="flex justify-between gap-4">
            <dt>{order.method.name} shipping</dt>
            <dd className="tabular-nums">{order.shipping === 0 ? "Free" : formatMoneyExact(order.shipping)}</dd>
          </div>
          <div className="mt-2 flex justify-between gap-4 text-intro font-semibold">
            <dt>Total</dt>
            <dd className="tabular-nums">{formatMoneyExact(order.total)}</dd>
          </div>
        </dl>
        <div>
          <h3 className="text-copy font-semibold tracking-normal">Delivering to</h3>
          <address className="mt-1 not-italic">
            {order.name}
            {order.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </div>
      </section>
    </div>
  );
}

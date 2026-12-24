"use client";
import Link from "next/link";
import { CartLineItem } from "@/components/cart-line";

import { OrderSummary } from "@/components/order-summary";
import { useShop } from "@/components/shop-provider";
import { useCart, useCartReady } from "@/lib/cart";
import { plural } from "@/lib/format";
import { computeTotals } from "@/lib/pricing";

export function CartView() {
  const ready = useCartReady();
  const cart = useCart();
  const { announce } = useShop();
  const totals = computeTotals(cart.lines, cart.promo);

  if (!ready) {
    return (
      <div className="shell grid gap-(--space-xl) lg:grid-cols-12" aria-busy="true" aria-label="Loading your cart">
        <div className="grid gap-6 lg:col-span-7">
          {[0, 1].map((i) => (
            <div key={i} className="grid grid-cols-[8rem_1fr] gap-4">
              <div className="skeleton aspect-[4/5]" />
              <div className="grid content-start gap-2">
                <div className="skeleton h-5 w-1/2" />
                <div className="skeleton h-4 w-1/3" />
              </div>
            </div>
          ))}
        </div>
        <div className="skeleton h-80 lg:col-span-4 lg:col-start-9" />
      </div>
    );
  }

  if (totals.count === 0) {
    return (
      <div className="shell">
        <div className="grid justify-items-start gap-(--space-s) bg-surface p-(--space-xl)">
          <p className="text-title">Your cart is empty.</p>
          <p className="lead">Start with the set. The filters, tumblers and tools are made to go with it.</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link href="/products/pleat-set" className="button button--large">
              See the Pleat set
            </Link>
            <Link href="/shop" className="button button--quiet button--large">
              Browse the shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="shell grid gap-(--space-xl) lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="text-muted">{plural(totals.count, "item", "items")}</p>
        <ul role="list" className="mt-(--space-m) grid gap-(--space-l)" aria-label="Items in your cart">
          {totals.lines.map((item) => (
            <CartLineItem key={item.line.key} item={item} onChange={announce} />
          ))}
        </ul>
        <Link href="/shop" className="link-go mt-(--space-l) min-h-11">
          Keep shopping
        </Link>
      </div>
      <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:col-span-5 lg:col-start-8 lg:self-start">
        <OrderSummary totals={totals}>
          <Link href="/checkout" className="button button--block button--large">
            Check out
          </Link>
        </OrderSummary>
      </div>
    </div>
  );
}

"use client";
/*
  The cart drawer: a native modal <dialog>, so focus is held inside it, Escape closes it and the
  page behind is inert. It slides in from the right (globals.css, .drawer) and gives focus back
  to whatever opened it when it closes.
*/
import Link from "next/link";
import { useEffect, useRef } from "react";
import { CartLineItem } from "@/components/cart-line";
import { CloseIcon } from "@/components/icons";
import { useShop } from "@/components/shop-provider";
import { store } from "@/config/store";
import { useCart } from "@/lib/cart";
import { formatMoney, plural } from "@/lib/format";
import { computeTotals } from "@/lib/pricing";

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const cart = useCart();
  const totals = computeTotals(cart.lines, cart.promo);
  const { announce } = useShop();

  // Keep the dialog element in step with the open state.
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const reached = totals.freeShippingRemaining === 0;
  const progress = Math.min(1, (store.freeShippingThreshold - totals.freeShippingRemaining) / store.freeShippingThreshold);

  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-labelledby="cart-title"
      onClose={onClose}
      onClick={(e) => {
        // A click on the backdrop lands on the dialog itself.
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center justify-between gap-4 px-6 pt-5 pb-4">
          <h2 id="cart-title" className="text-intro">
            Your cart {totals.count > 0 && <span className="text-muted tabular-nums">({totals.count})</span>}
          </h2>
          <button type="button" className="icon-button icon-button--surface" onClick={onClose} aria-label="Close cart">
            <CloseIcon />
          </button>
        </header>

        {totals.count === 0 ? (
          <div className="flex flex-1 flex-col justify-center gap-5 px-6 pb-16">
            <p className="text-intro">Your cart is empty.</p>
            <p className="text-muted">The set is the place to start. Everything else is made to go with it.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/products/pleat-set" className="button" onClick={onClose}>
                See the Pleat set
              </Link>
              <Link href="/shop" className="button button--quiet" onClick={onClose}>
                Browse the shop
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="px-6 pb-4">
              <p className="text-caption" aria-live="polite">
                {reached ? "Your order ships free." : `Add ${formatMoney(totals.freeShippingRemaining)} more for free shipping.`}
              </p>
              <div className="meter mt-2" aria-hidden="true">
                <span style={{ transform: `scaleX(${progress})` }} />
              </div>
            </div>
            <ul role="list" className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-6 py-2" aria-label="Items in your cart">
              {totals.lines.map((item) => (
                <CartLineItem key={item.line.key} item={item} compact onNavigate={onClose} onChange={announce} />
              ))}
            </ul>
            <footer className="space-y-4 bg-surface px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <dl className="space-y-1">
                <div className="flex justify-between gap-4">
                  <dt>Subtotal, {plural(totals.count, "item", "items")}</dt>
                  <dd className="font-semibold tabular-nums">{formatMoney(totals.subtotal)}</dd>
                </div>
                {totals.discount > 0 && totals.promo && (
                  <div className="flex justify-between gap-4 text-accent-text">
                    <dt>{totals.promo.code}</dt>
                    <dd className="tabular-nums">-{formatMoney(totals.discount)}</dd>
                  </div>
                )}
              </dl>
              <p className="text-caption text-muted">Shipping and tax are worked out at checkout.</p>
              <div className="grid gap-2">
                <Link href="/checkout" className="button button--block button--large" onClick={onClose}>
                  Check out
                </Link>
                <Link href="/cart" className="button button--quiet button--block" onClick={onClose}>
                  View cart
                </Link>
              </div>
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}

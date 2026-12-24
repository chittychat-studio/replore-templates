"use client";
/*
  The last placed order, kept in sessionStorage so the confirmation page can show it.
  SAMPLE ONLY: no payment is taken and nothing is sent anywhere. When Stripe Checkout is
  connected (see README), the confirmation page reads the Stripe session instead.
*/
import { useSyncExternalStore } from "react";

export interface PlacedOrder {
  number: string;
  placedAt: string;
  email: string;
  name: string;
  address: string[];
  method: { name: string; detail: string };
  lines: { name: string; variant: string; qty: number; total: number }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  arrives: string;
}

const KEY = "pleat-last-order";
const noop = () => () => {};

export function saveOrder(order: PlacedOrder) {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(order));
  } catch {
    /* blocked storage: the confirmation page shows its empty state */
  }
}

function readRaw(): string {
  try {
    return window.sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

/** undefined while rendering on the server, null when there is no order, else the order. */
export function useLastOrder(): PlacedOrder | null | undefined {
  const raw = useSyncExternalStore(noop, readRaw, () => undefined);
  if (raw === undefined) return undefined;
  if (!raw) return null;
  try {
    const o = JSON.parse(raw) as PlacedOrder;
    return typeof o?.number === "string" && Array.isArray(o.lines) ? o : null;
  } catch {
    return null;
  }
}

export function orderNumber(): string {
  return `PL-${Math.floor(10000 + Math.random() * 90000)}`;
}

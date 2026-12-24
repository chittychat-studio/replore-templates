"use client";
/*
  The cart: kept in localStorage, shared by every component through useSyncExternalStore, and
  kept in step across tabs by the storage event. The server always renders an empty cart, then
  the browser shows the saved one, so there is no hydration mismatch.
  Prices are never stored: each render prices the lines from src/config/store.ts.
*/
import { useSyncExternalStore } from "react";
import { getProduct } from "@/lib/catalog";
import { findPromo, lineKey, MAX_QTY, type CartLine } from "@/lib/pricing";

export interface CartState {
  lines: CartLine[];
  promo: string | null;
}

const KEY = "pleat-cart-v1";
const EMPTY: CartState = { lines: [], promo: null };

let state: CartState | null = null;
const listeners = new Set<() => void>();
let storageBound = false;

function clampQty(n: unknown): number {
  const v = Math.floor(Number(n));
  return Number.isFinite(v) ? Math.min(MAX_QTY, Math.max(1, v)) : 1;
}

// Saved data is untrusted: drop lines for products, colours or sizes that no longer exist.
function sanitize(raw: unknown): CartState {
  if (!raw || typeof raw !== "object") return EMPTY;
  const r = raw as { lines?: unknown; promo?: unknown };
  const lines: CartLine[] = [];
  if (Array.isArray(r.lines)) {
    for (const item of r.lines) {
      if (!item || typeof item !== "object") continue;
      const { slug, colour, size, qty } = item as Record<string, unknown>;
      if (typeof slug !== "string" || typeof colour !== "string") continue;
      const product = getProduct(slug);
      if (!product || !product.colours.some((c) => c.id === colour)) continue;
      const sizeId = typeof size === "string" ? size : null;
      if (product.sizes?.length ? !product.sizes.some((s) => s.id === sizeId) : sizeId !== null) continue;
      const key = lineKey(slug, colour, sizeId);
      const existing = lines.find((l) => l.key === key);
      if (existing) existing.qty = clampQty(existing.qty + clampQty(qty));
      else lines.push({ key, slug, colour, size: sizeId, qty: clampQty(qty) });
    }
  }
  const promo = typeof r.promo === "string" && findPromo(r.promo) ? r.promo : null;
  return { lines, promo };
}

function read(): CartState {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? sanitize(JSON.parse(raw)) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function emit() {
  for (const l of Array.from(listeners)) l();
}

function write(next: CartState) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage full or blocked: the cart still works for this visit */
  }
  emit();
}

function onStorage(e: StorageEvent) {
  if (e.key !== KEY) return;
  state = read();
  emit();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!storageBound) {
    window.addEventListener("storage", onStorage);
    storageBound = true;
  }
  return () => {
    listeners.delete(cb);
    if (!listeners.size && storageBound) {
      window.removeEventListener("storage", onStorage);
      storageBound = false;
    }
  };
}

function getSnapshot(): CartState {
  if (state === null) state = read();
  return state;
}

function getServerSnapshot(): CartState {
  return EMPTY;
}

/** The current cart. Empty during server rendering and the first client render. */
export function useCart(): CartState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** True once the browser's saved cart has been read (false on the server). */
export function useCartReady(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

export function addItem(slug: string, colour: string, size: string | null, qty = 1) {
  const cur = getSnapshot();
  const key = lineKey(slug, colour, size);
  const found = cur.lines.find((l) => l.key === key);
  const lines = found
    ? cur.lines.map((l) => (l.key === key ? { ...l, qty: clampQty(l.qty + qty) } : l))
    : [...cur.lines, { key, slug, colour, size, qty: clampQty(qty) }];
  write({ ...cur, lines });
}

export function setQty(key: string, qty: number) {
  const cur = getSnapshot();
  if (qty < 1) {
    removeItem(key);
    return;
  }
  write({ ...cur, lines: cur.lines.map((l) => (l.key === key ? { ...l, qty: clampQty(qty) } : l)) });
}

export function removeItem(key: string) {
  const cur = getSnapshot();
  write({ ...cur, lines: cur.lines.filter((l) => l.key !== key) });
}

/** Applies a promo code. Returns false (and changes nothing) when the code is unknown. */
export function applyPromo(code: string): boolean {
  const promo = findPromo(code);
  if (!promo) return false;
  write({ ...getSnapshot(), promo: promo.code });
  return true;
}

export function removePromo() {
  write({ ...getSnapshot(), promo: null });
}

export function clearCart() {
  write(EMPTY);
}

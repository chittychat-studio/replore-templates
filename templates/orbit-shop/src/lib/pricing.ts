import { store, type Product, type Colour, type Size, type ShippingMethod } from "@/config/store";
import { getColour, getProduct, getSize, unitPrice } from "@/lib/catalog";

export interface CartLine {
  /** slug|colour|size, so the same variant always lands on one line */
  key: string;
  slug: string;
  colour: string;
  size: string | null;
  qty: number;
}

export interface PricedLine {
  line: CartLine;
  product: Product;
  colour: Colour;
  size: Size | null;
  unit: number;
  total: number;
}

export interface Totals {
  lines: PricedLine[];
  count: number;
  subtotal: number;
  discount: number;
  promo: { code: string; label: string; percentOff: number } | null;
  /** null until a shipping method is chosen (cart page shows an estimate instead) */
  shipping: number | null;
  total: number;
  /** cents still needed for free standard shipping, 0 once reached */
  freeShippingRemaining: number;
}

export const MAX_QTY = 10;

export function lineKey(slug: string, colour: string, size: string | null): string {
  return [slug, colour, size ?? "-"].join("|");
}

export function findPromo(code: string | null | undefined) {
  if (!code) return null;
  const wanted = code.trim().toUpperCase();
  return store.promoCodes.find((p) => p.code === wanted) ?? null;
}

export function shippingCost(method: ShippingMethod, merchandise: number): number {
  if (method.freeOverThreshold && merchandise >= store.freeShippingThreshold) return 0;
  return method.price;
}

export function computeTotals(lines: readonly CartLine[], promoCode: string | null, method?: ShippingMethod | null): Totals {
  const priced: PricedLine[] = [];
  for (const line of lines) {
    const product = getProduct(line.slug);
    if (!product) continue;
    const unit = unitPrice(product, line.size);
    priced.push({ line, product, colour: getColour(product, line.colour), size: getSize(product, line.size), unit, total: unit * line.qty });
  }
  const subtotal = priced.reduce((s, l) => s + l.total, 0);
  const promo = findPromo(promoCode);
  const discount = promo ? Math.round((subtotal * promo.percentOff) / 100) : 0;
  const merchandise = subtotal - discount;
  const shipping = method ? shippingCost(method, merchandise) : null;
  return {
    lines: priced,
    count: priced.reduce((s, l) => s + l.line.qty, 0),
    subtotal,
    discount,
    promo: promo ? { code: promo.code, label: promo.label, percentOff: promo.percentOff } : null,
    shipping,
    total: merchandise + (shipping ?? 0),
    freeShippingRemaining: Math.max(0, store.freeShippingThreshold - merchandise),
  };
}

"use client";
import Link from "next/link";
import { ProductArt } from "@/components/art";
import { QtyStepper } from "@/components/qty-stepper";
import { formatMoney } from "@/lib/format";
import { variantLabel } from "@/lib/catalog";
import { removeItem, setQty } from "@/lib/cart";
import type { PricedLine } from "@/lib/pricing";

interface Props {
  item: PricedLine;
  /** Drawer layout: smaller art, tighter rhythm. */
  compact?: boolean;
  onNavigate?: () => void;
  onChange?: (message: string) => void;
}

export function CartLineItem({ item, compact = false, onNavigate, onChange }: Props) {
  const { product, line, colour, unit, total } = item;
  const variant = variantLabel(product, line.colour, line.size);
  return (
    <li className={`grid items-start gap-x-4 gap-y-3 ${compact ? "grid-cols-[4.5rem_minmax(0,1fr)]" : "grid-cols-[6rem_minmax(0,1fr)] sm:grid-cols-[8rem_minmax(0,1fr)_auto]"}`}>
      <Link
        href={`/products/${product.slug}`}
        onClick={onNavigate}
        className="block aspect-[4/5] overflow-hidden bg-surface"
        tabIndex={-1}
        aria-hidden="true"
      >
        <ProductArt kind={product.art} colour={colour.hex} trim={colour.trim} className="h-full w-full" />
      </Link>
      <div className="min-w-0">
        <p className="font-semibold leading-snug">
          <Link href={`/products/${product.slug}`} onClick={onNavigate} className="link-quiet [overflow-wrap:anywhere]">
            {product.name}
          </Link>
        </p>
        {variant && <p className="text-caption text-muted">{variant}</p>}
        <p className="text-caption text-muted tabular-nums">{formatMoney(unit)} each</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <QtyStepper
            value={line.qty}
            size={compact ? "small" : "default"}
            label={product.name}
            onChange={(n) => {
              setQty(line.key, n);
              onChange?.(`${product.name}: quantity ${n}`);
            }}
          />
          <button
            type="button"
            className="link-quiet min-h-11 px-1 text-caption font-semibold underline underline-offset-4"
            onClick={() => {
              removeItem(line.key);
              onChange?.(`Removed ${product.name} from your cart`);
            }}
          >
            Remove
          </button>
        </div>
        <p className={`mt-2 font-semibold tabular-nums ${compact ? "" : "sm:hidden"}`}>{formatMoney(total)}</p>
      </div>
      {!compact && <p className="hidden text-right font-semibold tabular-nums sm:block">{formatMoney(total)}</p>}
    </li>
  );
}

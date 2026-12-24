"use client";
import Link from "next/link";
import { ProductArt } from "@/components/art";
import { PlusIcon } from "@/components/icons";
import { Rating } from "@/components/rating";
import { useShop } from "@/components/shop-provider";
import type { Product } from "@/config/store";
import { addItem } from "@/lib/cart";
import { fromPrice, hasPriceRange } from "@/lib/catalog";
import { formatMoney } from "@/lib/format";

export function ProductCard({ product, headingLevel = "h3" }: { product: Product; headingLevel?: "h2" | "h3" }) {
  const { openCart, announce } = useShop();
  const first = product.colours[0];
  const Heading = headingLevel;
  const price = `${hasPriceRange(product) ? "From " : ""}${formatMoney(fromPrice(product))}`;

  return (
    <article className="tile relative flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-surface">
        <ProductArt kind={product.art} colour={first.hex} trim={first.trim} className="tile-art h-full w-full" />
        {product.stock !== "in" && (
          <p className="absolute top-3 left-3 bg-bg px-2 py-1 text-caption font-semibold">
            {product.stock === "out" ? "Sold out" : (product.stockNote ?? "Low stock")}
          </p>
        )}
        {product.stock !== "out" && (
          <button
            type="button"
            className="icon-button absolute right-3 bottom-3 z-10 bg-bg"
            aria-label={`Add ${product.name} to cart`}
            onClick={() => {
              addItem(product.slug, first.id, product.sizes?.[0]?.id ?? null, 1);
              announce(`Added ${product.name} to your cart`);
              openCart();
            }}
          >
            <PlusIcon />
          </button>
        )}
      </div>
      <div className="mt-3 flex flex-1 flex-col gap-1">
        <Heading className="text-copy leading-snug font-semibold tracking-normal">
          {/* The link covers the whole card; the add button sits above it. */}
          <Link href={`/products/${product.slug}`} className="link-quiet after:absolute after:inset-0">
            {product.name}
          </Link>
        </Heading>
        <p className="text-caption text-muted">{product.short}</p>
        <div className="mt-1 flex items-center justify-between gap-3">
          <p className="font-semibold tabular-nums">{price}</p>
          {product.colours.length > 1 && (
            <ul role="list" className="flex gap-1" aria-label={`${product.colours.length} colours`}>
              {product.colours.map((c) => (
                <li
                  key={c.id}
                  className="h-3 w-3 rounded-full"
                  style={{ background: c.hex, boxShadow: "inset 0 0 0 1px color-mix(in srgb, var(--ink) 25%, transparent)" }}
                >
                  <span className="sr-only">{c.name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="flex items-center gap-2 text-caption text-muted">
          <Rating value={product.rating.average} size={13} />
          <span className="tabular-nums">{product.rating.count} reviews</span>
        </p>
      </div>
    </article>
  );
}

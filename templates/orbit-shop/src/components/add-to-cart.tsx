"use client";
import { useEffect, useRef, useState } from "react";
import { CheckIcon } from "@/components/icons";
import { useShop } from "@/components/shop-provider";
import type { Product } from "@/config/store";
import { addItem } from "@/lib/cart";
import { variantLabel } from "@/lib/catalog";

interface Props {
  product: Product;
  colourId: string;
  sizeId: string | null;
  qty?: number;
  /** Button text, e.g. "Add to cart, $68". */
  label: string;
  className?: string;
  /** Open the cart drawer after adding (default true). */
  openDrawer?: boolean;
}

export function AddToCartButton({ product, colourId, sizeId, qty = 1, label, className = "", openDrawer = true }: Props) {
  const { openCart, announce } = useShop();
  const [added, setAdded] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (product.stock === "out") {
    return (
      <button type="button" className={`button ${className}`} disabled>
        Sold out
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`button ${className}`}
      onClick={() => {
        addItem(product.slug, colourId, sizeId, qty);
        const variant = variantLabel(product, colourId, sizeId);
        announce(`Added ${qty > 1 ? `${qty} of ` : ""}${product.name}${variant ? `, ${variant},` : ""} to your cart`);
        setAdded(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setAdded(false), 1600);
        if (openDrawer) openCart();
      }}
    >
      <span className="swap">
        <span data-hidden={added}>{label}</span>
        <span data-hidden={!added} aria-hidden={!added}>
          <CheckIcon size={18} /> Added
        </span>
      </span>
    </button>
  );
}

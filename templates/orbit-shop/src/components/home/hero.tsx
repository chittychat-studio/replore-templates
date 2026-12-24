"use client";
/*
  Home hero: the product, the price and the action on the first screen. Choosing a glaze or a
  size here recolours and resizes the live 3D set, and the button adds exactly what is shown.
*/
import Link from "next/link";
import { useState } from "react";
import { AddToCartButton } from "@/components/add-to-cart";

import { ProductViewer } from "@/components/product-viewer";
import { VariantPicker } from "@/components/variant-picker";
import { home } from "@/config/store";
import { getColour, getSize, heroProduct, unitPrice } from "@/lib/catalog";
import { formatMoney } from "@/lib/format";

export function HomeHero() {
  const product = heroProduct();
  const [colourId, setColourId] = useState(product.colours[0].id);
  const [sizeId, setSizeId] = useState<string | null>(product.sizes?.[0]?.id ?? null);
  const colour = getColour(product, colourId);
  const size = getSize(product, sizeId);
  const price = unitPrice(product, sizeId);

  return (
    <section
      aria-labelledby="hero-title"
      className="shell grid grid-cols-[minmax(0,1fr)] gap-x-(--space-xl) gap-y-(--space-l) pt-(--space-m) pb-(--space-2xl) lg:grid-cols-12 lg:grid-rows-[auto_1fr]"
    >
      <div className="lg:col-span-5 lg:row-start-1 lg:pt-(--space-xl)">
        <h1 id="hero-title" className="display enter text-(length:--text-hero-split)">
          {home.hero.title}
        </h1>
        <p className="lead enter mt-(--space-m)" style={{ "--i": 1 } as React.CSSProperties}>
          {home.hero.lead}
        </p>
      </div>

      <ProductViewer
        className="enter [--scene-ratio:1/1] sm:[--scene-ratio:5/4] lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:[--scene-ratio:1/1] xl:[--scene-ratio:6/5]"
        ground="surface"
        variant={{ glaze: colour.hex, collar: colour.trim, roughness: colour.roughness, scale: size?.scale ?? 1 }}
        label={`${product.name} in ${colour.name} glaze, ${size?.name.toLowerCase() ?? ""} size, on a plinth.`}
      />

      <div className="enter grid content-end gap-(--space-m) lg:col-span-5 lg:row-start-2" style={{ "--i": 2 } as React.CSSProperties}>
        <VariantPicker
          product={product}
          colourId={colourId}
          sizeId={sizeId}
          onColour={setColourId}
          onSize={setSizeId}
          compact
        />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <AddToCartButton
            product={product}
            colourId={colourId}
            sizeId={sizeId}
            label={`Add to cart, ${formatMoney(price)}`}
            className="button--large"
          />
          <Link href={home.hero.secondary.href} className="link-go min-h-11">
            {home.hero.secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

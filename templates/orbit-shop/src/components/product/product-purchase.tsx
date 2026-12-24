"use client";
/*
  Product page body: the gallery on the left (the live 3D set for the hero product, drawn views
  for everything), and the purchase panel on the right. One variant state drives both, so the
  3D set and every drawing recolour as soon as a glaze is picked.
*/
import { useState } from "react";
import { AddToCartButton } from "@/components/add-to-cart";
import { ProductArt, type ArtView } from "@/components/art";
import { CheckIcon, PlusIcon } from "@/components/icons";
import { DeliveryEstimate } from "@/components/product/delivery-estimate";
import { ProductViewer } from "@/components/product-viewer";
import { QtyStepper } from "@/components/qty-stepper";
import { Rating } from "@/components/rating";
import { VariantPicker } from "@/components/variant-picker";
import { store, type Product } from "@/config/store";
import { getColour, getSize, unitPrice } from "@/lib/catalog";
import { formatMoney, plural } from "@/lib/format";

interface View {
  id: string;
  label: string;
  art: ArtView | "3d";
}

function viewsFor(product: Product): View[] {
  if (product.hero) {
    return [
      { id: "3d", label: "Turn it in 3D", art: "3d" },
      { id: "front", label: "Side view", art: "front" },
      { id: "top", label: "The pleats from above", art: "top" },
      { id: "detail", label: "Collar and handle, close up", art: "detail" },
    ];
  }
  return [
    { id: "front", label: "Front view", art: "front" },
    { id: "detail", label: "Close up", art: "detail" },
  ];
}

export function ProductPurchase({ product }: { product: Product }) {
  const [colourId, setColourId] = useState(product.colours[0].id);
  const [sizeId, setSizeId] = useState<string | null>(product.sizes?.[0]?.id ?? null);
  const [qty, setQty] = useState(1);
  const views = viewsFor(product);
  const [viewId, setViewId] = useState(views[0].id);
  const view = views.find((v) => v.id === viewId) ?? views[0];

  const colour = getColour(product, colourId);
  const size = getSize(product, sizeId);
  const price = unitPrice(product, sizeId);
  const sold = product.stock === "out";

  return (
    <div className="shell grid gap-(--space-xl) pt-(--space-m) lg:grid-cols-12">
      {/* Gallery */}
      <div className="lg:col-span-7">
        <div className="relative overflow-hidden bg-surface" id="product-view">
          {view.art === "3d" ? (
            <ProductViewer
              className="[--scene-ratio:4/5]"
              ground="surface"
              variant={{ glaze: colour.hex, collar: colour.trim, roughness: colour.roughness, scale: size?.scale ?? 1 }}
              label={`${product.name} in ${colour.name}${size ? `, ${size.name.toLowerCase()}` : ""}. You can turn it.`}
              controls={false}
            />
          ) : (
            <figure className="m-0">
              <ProductArt kind={product.art} colour={colour.hex} trim={colour.trim} view={view.art} className="aspect-[4/5] w-full" />
              <figcaption className="sr-only">
                {product.name} in {colour.name}: {view.label.toLowerCase()}.
              </figcaption>
            </figure>
          )}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <ul role="list" className="flex gap-2" aria-label="Views">
            {views.map((v) => (
              <li key={v.id}>
                <button
                  type="button"
                  aria-pressed={v.id === view.id}
                  aria-controls="product-view"
                  aria-label={v.label}
                  onClick={() => setViewId(v.id)}
                  className="group relative block h-20 w-16 overflow-hidden bg-surface transition-transform duration-150 active:scale-95 sm:h-24 sm:w-20"
                >
                  <ProductArt
                    kind={product.art}
                    colour={colour.hex}
                    trim={colour.trim}
                    view={v.art === "3d" ? "front" : v.art}
                    className="h-full w-full"
                  />
                  {v.art === "3d" && (
                    <span className="absolute bottom-1 left-1 bg-bg px-1 text-[0.75rem] font-semibold">3D</span>
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-ink transition-transform duration-200 group-aria-pressed:scale-x-100"
                  />
                </button>
              </li>
            ))}
          </ul>
          {view.art === "3d" && <p className="text-caption text-muted">Drag the set to turn it.</p>}
        </div>
      </div>

      {/* Purchase panel */}
      <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:col-span-5 lg:self-start">
        <h1 className="text-title">{product.name}</h1>
        <p className="mt-2 text-muted">{product.short}</p>
        <a href="#reviews" className="link-quiet mt-3 inline-flex min-h-10 items-center gap-2 text-caption">
          <Rating value={product.rating.average} />
          <span>
            {product.rating.average.toFixed(1)}, {plural(product.rating.count, "review", "reviews")}
          </span>
        </a>
        <p className="mt-(--space-s) font-heading text-[clamp(1.75rem,1.4rem+1vw,2.25rem)] font-medium tabular-nums">
          {formatMoney(price)}
          {qty > 1 && <span className="ml-3 text-copy font-normal text-muted">{formatMoney(price * qty)} for {qty}</span>}
        </p>
        <p className="mt-(--space-s)">{product.description}</p>

        <div className="mt-(--space-m)">
          <VariantPicker product={product} colourId={colourId} sizeId={sizeId} onColour={setColourId} onSize={setSizeId} />
        </div>

        <div className="mt-(--space-m) flex flex-wrap items-stretch gap-3">
          {!sold && <QtyStepper value={qty} onChange={setQty} label={product.name} />}
          <AddToCartButton
            product={product}
            colourId={colourId}
            sizeId={sizeId}
            qty={qty}
            label={`Add to cart, ${formatMoney(price * qty)}`}
            className="button--large flex-1"
          />
        </div>

        <div className="mt-(--space-s) grid gap-3">
          {product.stock === "in" && (
            <p className="flex items-center gap-3 text-accent-text">
              <CheckIcon className="shrink-0" /> In stock
            </p>
          )}
          {product.stock === "low" && <p className="font-semibold text-danger">{product.stockNote ?? "Low stock"}</p>}
          {sold ? (
            <p>
              Sold out for now.{" "}
              <a href={`mailto:${store.email}?subject=${encodeURIComponent(`Tell me when the ${product.name} is back`)}`} className="font-semibold">
                Email us
              </a>{" "}
              and we will tell you when it is back.
            </p>
          ) : (
            <DeliveryEstimate />
          )}
        </div>

        <ul role="list" className="mt-(--space-m) grid gap-2">
          {product.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3">
              <CheckIcon size={18} className="mt-1 shrink-0 text-accent-text" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="accordion mt-(--space-m)">
          {product.details.map((d) => (
            <details key={d.title}>
              <summary>
                {d.title}
                <PlusIcon />
              </summary>
              <div className="accordion__body">
                <p>{d.body}</p>
              </div>
            </details>
          ))}
          <details>
            <summary>
              Specifications
              <PlusIcon />
            </summary>
            <div className="accordion__body">
              <table className="spec-table">
                <caption className="sr-only">Specifications of the {product.name}</caption>
                <tbody>
                  {product.specs.map((s) => (
                    <tr key={s.label}>
                      <th scope="row">{s.label}</th>
                      <td>{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}

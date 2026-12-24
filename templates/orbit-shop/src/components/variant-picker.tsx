"use client";
/* Colour and size, as native radio groups (arrow keys move between options). */
import { useId } from "react";
import type { Product } from "@/config/store";
import { formatMoney } from "@/lib/format";
import { getColour } from "@/lib/catalog";

interface Props {
  product: Product;
  colourId: string;
  sizeId: string | null;
  onColour: (id: string) => void;
  onSize: (id: string) => void;
  /** Hide size details (the hero uses a shorter form). */
  compact?: boolean;
}

export function VariantPicker({ product, colourId, sizeId, onColour, onSize, compact = false }: Props) {
  const id = useId();
  const colour = getColour(product, colourId);
  const colourWord = product.art === "set" || product.art === "tumblers" ? "Glaze" : "Colour";
  const sizes = product.sizes ?? [];

  return (
    <div className="grid gap-5">
      {product.colours.length > 1 ? (
        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-1 p-0">
            <span className="font-semibold">{colourWord}:</span> <span>{colour.name}</span>
          </legend>
          <div className="-ml-1.5 flex flex-wrap gap-1">
            {product.colours.map((c) => (
              <label key={c.id} className="swatch" title={c.name}>
                <input
                  type="radio"
                  name={`${id}-colour`}
                  value={c.id}
                  checked={c.id === colour.id}
                  onChange={() => onColour(c.id)}
                  aria-label={c.name}
                />
                <span className="swatch__dot" style={{ "--swatch": c.hex } as React.CSSProperties} />
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <p>
          <span className="font-semibold">{colourWord}:</span> {colour.name}
        </p>
      )}

      {sizes.length > 0 && (
        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-2 p-0 font-semibold">Size</legend>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => {
              const checked = s.id === (sizeId ?? sizes[0].id);
              return (
                <label key={s.id} className="chip">
                  <input type="radio" name={`${id}-size`} value={s.id} checked={checked} onChange={() => onSize(s.id)} />
                  <span>
                    {s.name}
                    {!compact && <span className="opacity-80">, {s.detail}</span>}
                    {s.priceDelta > 0 && <span className="tabular-nums opacity-80"> +{formatMoney(s.priceDelta)}</span>}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}
    </div>
  );
}

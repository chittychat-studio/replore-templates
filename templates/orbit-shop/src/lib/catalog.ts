import { products, type Colour, type Product, type Size } from "@/config/store";

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function heroProduct(): Product {
  return products.find((p) => p.hero) ?? products[0];
}

export function getColour(product: Product, id: string | null | undefined): Colour {
  return product.colours.find((c) => c.id === id) ?? product.colours[0];
}

export function getSize(product: Product, id: string | null | undefined): Size | null {
  if (!product.sizes?.length) return null;
  return product.sizes.find((s) => s.id === id) ?? product.sizes[0];
}

/** Price of one unit for a size, in cents. */
export function unitPrice(product: Product, sizeId: string | null | undefined): number {
  return product.price + (getSize(product, sizeId)?.priceDelta ?? 0);
}

/** The lowest price a product sells for, for "from $68" labels. */
export function fromPrice(product: Product): number {
  const deltas = product.sizes?.map((s) => s.priceDelta) ?? [0];
  return product.price + Math.min(...deltas);
}

export function hasPriceRange(product: Product): boolean {
  const deltas = product.sizes?.map((s) => s.priceDelta) ?? [0];
  return new Set(deltas).size > 1;
}

/** "Celadon, four-cup" style label for a chosen variant. */
export function variantLabel(product: Product, colourId: string, sizeId: string | null): string {
  const parts: string[] = [];
  if (product.colours.length > 1) parts.push(getColour(product, colourId).name);
  const size = getSize(product, sizeId);
  if (size) parts.push(size.name.toLowerCase());
  return parts.join(", ");
}

export function relatedProducts(slug: string, count = 4): Product[] {
  return products.filter((p) => p.slug !== slug).sort((a, b) => a.featured - b.featured).slice(0, count);
}

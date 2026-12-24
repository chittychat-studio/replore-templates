"use client";
/*
  Shop index: filter by category, price and stock, and sort. The choices live in the URL
  (?category=tools&sort=price-asc), so a filtered view can be shared or bookmarked.
*/
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useId } from "react";
import { ChevronDownIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { categories, products, type Category } from "@/config/store";
import { fromPrice } from "@/lib/catalog";
import { plural } from "@/lib/format";

const PRICES = [
  { id: "all", label: "Any price" },
  { id: "under-40", label: "Under $40", test: (c: number) => c < 4000 },
  { id: "40-80", label: "$40 to $80", test: (c: number) => c >= 4000 && c <= 8000 },
  { id: "over-80", label: "Over $80", test: (c: number) => c > 8000 },
] as const;

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price, low to high" },
  { id: "price-desc", label: "Price, high to low" },
  { id: "rating", label: "Highest rated" },
  { id: "name", label: "Name, A to Z" },
] as const;

export function ShopBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const id = useId();

  const catParam = params.get("category");
  const category = categories.some((c) => c.id === catParam) ? (catParam as Category) : null;
  const price = PRICES.find((p) => p.id === params.get("price")) ?? PRICES[0];
  const sort = SORTS.find((s) => s.id === params.get("sort")) ?? SORTS[0];
  const inStock = params.get("stock") === "in";

  function update(changes: Record<string, string | null>) {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(changes)) {
      if (v === null || v === "" || v === "all" || v === "featured") next.delete(k);
      else next.set(k, v);
    }
    const q = next.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  }

  let list = products.filter((p) => {
    if (category && p.category !== category) return false;
    if ("test" in price && !price.test(fromPrice(p))) return false;
    if (inStock && p.stock === "out") return false;
    return true;
  });
  list = [...list].sort((a, b) => {
    switch (sort.id) {
      case "price-asc":
        return fromPrice(a) - fromPrice(b);
      case "price-desc":
        return fromPrice(b) - fromPrice(a);
      case "rating":
        return b.rating.average - a.rating.average;
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return a.featured - b.featured;
    }
  });

  const active = (category ? 1 : 0) + (price.id !== "all" ? 1 : 0) + (inStock ? 1 : 0);

  return (
    <div className="shell">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div role="group" aria-label="Category" className="flex flex-wrap gap-2">
          <button type="button" className="chip" aria-pressed={!category} onClick={() => update({ category: null })}>
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className="chip"
              aria-pressed={category === c.id}
              onClick={() => update({ category: category === c.id ? null : c.id })}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <div className="form-field">
            <label htmlFor={`${id}-price`}>Price</label>
            <div className="select-wrap">
              <select id={`${id}-price`} className="input min-w-40" value={price.id} onChange={(e) => update({ price: e.target.value })}>
                {PRICES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
              <ChevronDownIcon size={16} />
            </div>
          </div>
          <div className="form-field">
            <label htmlFor={`${id}-sort`}>Sort by</label>
            <div className="select-wrap">
              <select id={`${id}-sort`} className="input min-w-48" value={sort.id} onChange={(e) => update({ sort: e.target.value })}>
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
              <ChevronDownIcon size={16} />
            </div>
          </div>
          <label className="chip">
            <input type="checkbox" checked={inStock} onChange={(e) => update({ stock: e.target.checked ? "in" : null })} />
            In stock only
          </label>
        </div>
      </div>

      <div className="mt-(--space-m) flex flex-wrap items-center justify-between gap-3">
        <p className="text-muted" role="status" aria-live="polite">
          {plural(list.length, "product", "products")}
          {active > 0 && `, ${plural(active, "filter", "filters")} on`}
        </p>
        {active > 0 && (
          <button
            type="button"
            className="link-quiet min-h-11 font-semibold underline underline-offset-4"
            onClick={() => router.replace(sort.id === "featured" ? pathname : `${pathname}?sort=${sort.id}`, { scroll: false })}
          >
            Clear filters
          </button>
        )}
      </div>

      {list.length ? (
        <ul role="list" className="mt-(--space-m) grid grid-cols-2 gap-x-(--space-s) gap-y-(--space-l) lg:grid-cols-3">
          {list.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-(--space-m) grid justify-items-start gap-4 bg-surface p-(--space-l)">
          <p className="text-intro">Nothing matches those filters.</p>
          <p className="text-muted">Try another price range, or show sold-out products too.</p>
          <button type="button" className="button" onClick={() => router.replace(pathname, { scroll: false })}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}

/** Shown while the URL is read on first load: the same frame, in tone blocks. */
export function ShopSkeleton() {
  return (
    <div className="shell" aria-hidden="true">
      <div className="flex gap-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="skeleton h-11 w-24" />
        ))}
      </div>
      <div className="mt-(--space-m) grid grid-cols-2 gap-x-(--space-s) gap-y-(--space-l) lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i}>
            <div className="skeleton aspect-[4/5]" />
            <div className="skeleton mt-3 h-5 w-2/3" />
            <div className="skeleton mt-2 h-4 w-1/3" />
          </div>
        ))}
      </div>
    </div>
  );
}

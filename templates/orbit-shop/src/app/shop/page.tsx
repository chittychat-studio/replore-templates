import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopBrowser, ShopSkeleton } from "@/components/shop-browser";

export const metadata: Metadata = {
  title: "Shop",
  description: "The Pleat set and everything that goes with it: filters, tumblers, a kettle, a scale and a grinder.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <>
      <header className="shell pt-(--space-l) pb-(--space-l)">
        <h1 className="text-title">Shop</h1>
        <p className="lead mt-(--space-s)">The set, and the few things that make it better.</p>
      </header>
      <Suspense fallback={<ShopSkeleton />}>
        <ShopBrowser />
      </Suspense>
    </>
  );
}

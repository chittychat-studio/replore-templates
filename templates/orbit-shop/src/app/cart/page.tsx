import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";

export const metadata: Metadata = {
  title: "Your cart",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <>
      <header className="shell pt-(--space-l) pb-(--space-l)">
        <h1 className="text-title">Your cart</h1>
      </header>
      <CartView />
    </>
  );
}

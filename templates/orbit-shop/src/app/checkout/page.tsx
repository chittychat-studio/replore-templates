import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/checkout/checkout-flow";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <>
      <header className="shell pt-(--space-l) pb-(--space-l)">
        <h1 className="text-title">Checkout</h1>
        <p className="mt-(--space-2xs) text-muted">Sample store: the payment step is a placeholder and nothing is charged.</p>
      </header>
      <CheckoutFlow />
    </>
  );
}

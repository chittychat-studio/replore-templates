import type { Metadata } from "next";
import { Confirmation } from "@/components/checkout/confirmation";

export const metadata: Metadata = {
  title: "Order confirmed",
  robots: { index: false, follow: false },
};

export default function ConfirmationPage() {
  return (
    <div className="pt-(--space-xl)">
      <Confirmation />
    </div>
  );
}

"use client";
/*
  "Order today, arrives Tue, Oct 28 to Thu, Oct 30." Dates depend on the visitor's day, so they
  are worked out in the browser; the server (and a static build) shows the plain promise instead.
*/
import { useSyncExternalStore } from "react";
import { TruckIcon } from "@/components/icons";
import { store, type ShippingMethod } from "@/config/store";
import { deliveryWindow } from "@/lib/delivery";
import { formatDay, formatMoney } from "@/lib/format";

const never = () => () => {};

/** Today's date as a string in the browser, null on the server. Stable within a day. */
export function useToday(): string | null {
  return useSyncExternalStore(never, () => new Date().toDateString(), () => null);
}

export function DeliveryEstimate({ method = store.shippingMethods[0] }: { method?: ShippingMethod }) {
  const today = useToday();
  let text: string;
  if (today) {
    const { from, to } = deliveryWindow(method, new Date(today));
    text = `Order today, arrives ${formatDay(from)} to ${formatDay(to)} with ${method.name.toLowerCase()} shipping.`;
  } else {
    text = `Packed within ${store.processingDays} working day, then ${method.detail.toLowerCase()} with ${method.name.toLowerCase()} shipping.`;
  }
  return (
    <p className="flex items-start gap-3">
      <TruckIcon className="mt-0.5 shrink-0" />
      <span>
        {text}{" "}
        <span className="text-muted">Free over {formatMoney(store.freeShippingThreshold)}.</span>
      </span>
    </p>
  );
}

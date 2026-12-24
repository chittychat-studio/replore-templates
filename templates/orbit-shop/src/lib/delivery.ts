import { store, type ShippingMethod } from "@/config/store";

/** Adds working days (Monday to Friday) to a date. Public holidays are not counted. */
export function addWorkingDays(from: Date, days: number): Date {
  const d = new Date(from);
  let left = days;
  while (left > 0) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) left -= 1;
  }
  return d;
}

/** Earliest and latest arrival for a method, counting the packing day first. */
export function deliveryWindow(method: ShippingMethod, now = new Date()): { from: Date; to: Date } {
  const shipped = addWorkingDays(now, store.processingDays);
  return { from: addWorkingDays(shipped, method.minDays), to: addWorkingDays(shipped, method.maxDays) };
}

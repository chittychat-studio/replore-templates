import { site } from "@/config/site";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: site.currency, maximumFractionDigits: 0 });
const whole = new Intl.NumberFormat("en-US");

/** 4820 -> "$4,820". */
export function formatMoney(n: number): string {
  return money.format(n);
}

/** 1084 -> "1,084". */
export function formatNumber(n: number): string {
  return whole.format(n);
}

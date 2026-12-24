/* Content types for src/config/site.ts. A missing or misspelt field fails `npm run typecheck`. */

export interface Link {
  label: string;
  href: string;
}

export interface Stat {
  /** The figure as it should read, for example "38%". count-up reads the number from it. */
  value: string;
  label: string;
}

export interface Feature {
  id: "queue" | "waves" | "cutoff" | "exceptions" | "channels" | "keys";
  title: string;
  body: string;
  /** Small pieces of the interface set under a smaller cell, such as shortcuts or wave names. */
  detail?: string[];
}

export interface Step {
  title: string;
  body: string;
}

export interface Quote {
  text: string;
  name: string;
  role: string;
  company: string;
}

export interface Plan {
  id: string;
  name: string;
  blurb: string;
  /** Monthly price per site in whole currency units; null means "talk to us". */
  monthly: number | null;
  /** Price per month when billed yearly. */
  yearly: number | null;
  unit: string;
  cta: Link;
  featured?: boolean;
  includes: string[];
}

export interface CompareRow {
  label: string;
  /** One value per plan, in plan order. true shows a tick, false a dash, a string shows as text. */
  values: Array<boolean | string>;
}

export interface CompareGroup {
  title: string;
  rows: CompareRow[];
}

export interface Faq {
  q: string;
  a: string;
}

export type Stage = "received" | "picking" | "packed" | "dispatched" | "held";

export interface OrderEvent {
  at: string;
  stage: Stage;
  text: string;
  by: string;
}

export interface Order {
  id: string;
  customer: string;
  channel: "Storefront" | "Wholesale portal" | "EDI" | "Marketplace" | "Phone";
  site: string;
  lines: number;
  units: number;
  stage: Stage;
  /** Carrier cut-off, 24 hour clock, today. */
  cutoff: string;
  carrier: string;
  value: number;
  priority?: boolean;
  /** Present when the order is held: why. */
  issue?: string;
  events: OrderEvent[];
}

export interface Lane {
  stage: Stage;
  label: string;
  count: number;
  /** Change against the same hour yesterday, as shown, for example "+12". */
  delta: string;
  /** The last seven hours, oldest first, drawn as a small trend line. */
  trend: number[];
}

export interface Exception {
  order: string;
  title: string;
  owner: string;
  age: string;
}

export interface Member {
  name: string;
  email: string;
  role: "Owner" | "Supervisor" | "Picker" | "Viewer";
  site: string;
}

/* Content types for src/config/site.ts. A missing or misspelt field fails `npm run typecheck`. */

export type Link = { label: string; href: string };

export type Team = "Support" | "Finance" | "Operations" | "Sales" | "Engineering";

/** One agent in the scene and the hero caption. Order matches src/lib/weave.ts. */
export type CrewMember = { name: string; role: string };

export type HeroStep = { from: string; to: string; text: string };

export type Figure = { value: number; prefix?: string; suffix?: string; decimals?: number; label: string };

/** One step of a sample run in the live demo or on an agent page. */
export type RunStep = {
  agent: string;
  action: string;
  /** A tool call shown under the step, written like the product's own log. */
  tool?: string;
  /** Seconds, as shown in the log. */
  seconds: number;
  /** Optional: the step fails once and is retried (shows the error state). */
  retry?: string;
};

export type DemoTask = {
  id: string;
  label: string;
  request: string;
  from: string;
  steps: RunStep[];
  /** Present when the run stops for a person; absent when policy lets it finish alone. */
  approval?: { title: string; detail: string; rule: string; approve: string; sendBack: string };
  done: string;
  returned?: string;
};

export type Permission = "read" | "draft" | "write";

export type AgentTool = { name: string; permission: Permission };

export type Agent = {
  slug: string;
  name: string;
  team: Team;
  summary: string;
  description: string;
  tools: AgentTool[];
  signOff: string;
  medianTime: string;
  runsPerWeek: number;
  handsTo: string[];
  sample: { request: string; steps: RunStep[]; outcome: string };
  guardrails: string[];
};

export type Plan = {
  id: string;
  name: string;
  blurb: string;
  monthly: number | null;
  yearly: number | null;
  priceNote: string;
  cta: Link;
  featured?: boolean;
  includes: string[];
};

export type CompareRow = { label: string; values: Array<string | boolean> };

export type Quote = { quote: string; name: string; role: string; company: string };

export type Faq = { q: string; a: string };

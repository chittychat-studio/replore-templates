/*
  Types for src/config/site.ts. Every piece of copy on the site is typed here, so a missing field
  or a misspelt key fails the typecheck instead of shipping an empty slot.
*/

export type Link = { label: string; href: string };

export type IconName =
  | "drive"
  | "wiki"
  | "chat"
  | "mail"
  | "ticket"
  | "code"
  | "crm"
  | "mic"
  | "sheet"
  | "pdf"
  | "globe"
  | "plug";

/** One source document in the sample workspace used by the live demo. */
export type DemoSource = {
  id: string;
  name: string;
  kind: "PDF" | "DOC" | "CSV" | "WIKI";
  meta: string;
};

/** A passage inside a source: what a citation opens. */
export type DemoPassage = {
  id: string;
  sourceId: string;
  location: string;
  text: string;
  /** The words inside `text` that the answer relied on; shown highlighted. */
  highlight: string;
};

/** An answer is a run of text and citation markers, so citations sit inside sentences. */
export type AnswerPart = { text: string } | { cite: string };

export type DemoQuestion = {
  id: string;
  question: string;
  /** null means the answer is not in the sources: the demo shows the "not found" state. */
  answer: AnswerPart[] | null;
  notFound?: { message: string; suggestion: string };
};

export type Stat = { value: string; label: string; countTo?: number; decimals?: number; suffix?: string; prefix?: string };

export type Customer = { name: string; glyph: "arc" | "grid" | "wave" | "leaf" | "ring" | "bars"; style: "heavy" | "light" | "caps" | "wide" };

export type Feature = {
  id: "citations" | "files" | "unknown" | "permissions" | "contradictions" | "chat";
  title: string;
  body: string;
};

export type Step = { title: string; body: string };

export type Integration = { icon: IconName; name: string; detail: string };

export type Testimonial = { quote: string; name: string; role: string; org: string };

export type Tier = {
  id: "starter" | "team" | "enterprise";
  name: string;
  /** Price per person per month; null for a custom quote, 0 for free. */
  monthly: number | null;
  yearly: number | null;
  unit: string;
  summary: string;
  features: string[];
  cta: Link;
  highlight?: boolean;
  badge?: string;
};

export type CompareValue = boolean | string;
export type CompareRow = { label: string; values: [CompareValue, CompareValue, CompareValue]; note?: string };
export type CompareGroup = { title: string; rows: CompareRow[] };

export type Faq = { q: string; a: string };

export type ChangeKind = "new" | "improved" | "fixed";
export type ChangelogEntry = {
  version: string;
  date: string; // ISO date, shown in the reader's locale format
  title: string;
  summary: string;
  changes: { kind: ChangeKind; text: string }[];
  /** Optional product fragment drawn under the summary. */
  visual?: "contradiction" | "thread" | "transcript";
};

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "code"; lang: string; code: string }
  | { type: "figure"; cover: CoverArt; caption: string };

/** Covers are drawn in SVG from the palette (see components/blog/cover.tsx), not photographs. */
export type CoverArt = "passages" | "threshold" | "silence" | "fork" | "stack";

export type Author = { name: string; role: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readMinutes: number;
  author: Author;
  cover: CoverArt;
  featured?: boolean;
  body: PostBlock[];
};

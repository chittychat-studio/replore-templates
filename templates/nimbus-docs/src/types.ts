/*
  types.ts: the shape of everything in src/content.ts. Read this for every field.

  Inline text (any field typed `Inline`) understands three marks and nothing else:
    `code`            inline code
    **words**         strong
    [label](/href)    a link (site paths or full https:// URLs)
  Everything else is printed as written, so a stray < or & is safe.
*/

export type Inline = string;

/** Languages the code blocks highlight. Add any language Shiki knows. */
export type Lang = "ts" | "tsx" | "js" | "bash" | "json" | "diff" | "text";

export interface CodeSample {
  lang: Lang;
  code: string;
  /** Shown in the block's bar, usually a file name. */
  title?: string;
}

export type Block =
  | { type: "p"; text: Inline }
  | { type: "h2"; text: string; id?: string }
  | { type: "h3"; text: string; id?: string }
  | { type: "list"; items: Inline[]; ordered?: boolean }
  | ({ type: "code" } & CodeSample)
  /** Code in tabs. Blocks with the same `group` switch together and the choice is remembered. */
  | { type: "tabs"; group?: string; items: { label: string; lang: Lang; code: string }[] }
  | { type: "callout"; tone: "note" | "tip" | "warning" | "danger"; title?: string; text: Inline }
  | { type: "steps"; items: { title: string; text?: Inline; code?: CodeSample }[] }
  | { type: "table"; head: string[]; rows: Inline[][] }
  | { type: "params"; title?: string; items: Param[] }
  | { type: "cards"; items: { title: string; text: string; href: string }[] };

export interface Param {
  name: string;
  type: string;
  required?: boolean;
  default?: string;
  text: Inline;
}

export interface Section {
  id: string;
  title: string;
}

export interface DocPage {
  /** URL part after /docs/. The empty string is /docs/ itself. */
  slug: string;
  title: string;
  /** One sentence. Used under the title, in search results and in the meta description. */
  description: string;
  /** A Section id; the order of pages in `docs` is the order in the sidebar. */
  section: string;
  /** ISO date, shown as "Last updated". */
  updated: string;
  /** Optional short tag in the sidebar, for example "New". */
  badge?: string;
  blocks: Block[];
}

export interface Release {
  version: string;
  date: string;
  title: string;
  summary: Inline;
  changes: { kind: "Added" | "Changed" | "Fixed" | "Deprecated"; text: Inline }[];
}

export interface Link {
  label: string;
  href: string;
}

/*
  content.ts: every word, link and code sample on the site. Edit this file; you should not need
  to touch a page or component to change content. Types and inline marks: see src/types.ts.

  SAMPLE CONTENT. Nimbus, its package `@nimbus/sync`, its API, people and figures are fictional,
  written so you see every page at real density. Replace them with your own product, then set
  `site.sample` to false to remove the sample notice in the footer.
*/
import type { DocPage, Link, Release, Section } from "./types";

/* Site ------------------------------------------------------------------------------------ */

export const site = {
  /** Shows the sample notice in the footer while true. */
  sample: true,
  name: "Nimbus",
  /** The small tag after the name in the header. */
  tag: "Docs",
  description:
    "Guides, concepts and the full API for Nimbus, the sync engine that keeps TypeScript apps working offline and in step across devices.",
  /** The version picker. The first entry is the current one. Links can point anywhere. */
  versions: [
    { label: "v2.4 (latest)", href: "/docs/" },
    { label: "v1.9", href: "/docs/migrating-from-v1/" },
  ] as Link[],
  nav: [
    { label: "Docs", href: "/docs/" },
    { label: "Guides", href: "/docs/offline-mode/" },
    { label: "API", href: "/docs/client-api/" },
    { label: "Changelog", href: "/changelog/" },
  ] as Link[],
  /** Where "Edit this page" points. {slug} is replaced with the page slug ("index" for /docs/). */
  editUrl: "https://example.com/nimbus/docs/edit/main/{slug}.md",
  sourceLink: { label: "Source", href: "https://example.com/nimbus" } as Link,
  install: "npm install @nimbus/sync",
  footer: {
    columns: [
      {
        title: "Docs",
        links: [
          { label: "Quick start", href: "/docs/quick-start/" },
          { label: "Core concepts", href: "/docs/documents/" },
          { label: "Client API", href: "/docs/client-api/" },
          { label: "CLI", href: "/docs/cli/" },
        ],
      },
      {
        title: "Community",
        links: [
          { label: "Discussions", href: "https://example.com/nimbus/discussions" },
          { label: "Chat server", href: "https://example.com/nimbus/chat" },
          { label: "Office hours", href: "https://example.com/nimbus/office-hours" },
        ],
      },
      {
        title: "Project",
        links: [
          { label: "Changelog", href: "/changelog/" },
          { label: "Status", href: "https://example.com/nimbus/status" },
          { label: "Security", href: "https://example.com/nimbus/security" },
        ],
      },
    ] as { title: string; links: Link[] }[],
    legal: "Nimbus is released under the MIT licence. Docs content under CC BY 4.0.",
  },
};

/* Home ------------------------------------------------------------------------------------ */

export const home = {
  title: "Nimbus documentation",
  headline: "From first sync to production.",
  lead:
    "Guides, concepts and the full API for Nimbus, the sync engine that keeps TypeScript apps working offline and in step across every device.",
  searchLabel: "Search the docs",
  primary: { label: "Start the quick start", href: "/docs/quick-start/" } as Link,
  /** The proof row under the actions: a figure and what it counts. */
  proof: [
    { value: "v2.4", label: "latest, updated 21 October 2026" },
    { value: "12", label: "guides and references" },
    { value: "48", label: "API methods, every one with an example" },
  ],

  /** The docs-shell preview under the hero: which page it shows and what it searches for. */
  preview: {
    title: "Every page reads like this one",
    text: "A sidebar by section, the article, and a rail that marks where you are. Search answers from any page with Ctrl K, and lands on the exact heading.",
    page: "quick-start",
    query: "offline",
    link: { label: "Open the quick start", href: "/docs/quick-start/" } as Link,
  },

  start: {
    title: "Start here",
    intro: "Four ways in, depending on how much you already know.",
    items: [
      { n: "01", title: "Quick start", text: "Install, connect and sync your first document in about five minutes.", href: "/docs/quick-start/", meta: "5 min" },
      { n: "02", title: "Core concepts", text: "Documents, sync and how Nimbus settles two edits made at once.", href: "/docs/documents/", meta: "3 pages" },
      { n: "03", title: "Guides", text: "Offline mode, sign-in and moving an app across from version 1.", href: "/docs/offline-mode/", meta: "3 guides" },
      { n: "04", title: "Reference", text: "Every method, every CLI command and every configuration field.", href: "/docs/client-api/", meta: "48 methods" },
    ],
  },

  frameworks: {
    title: "Pick your stack",
    intro: "One client, the same API everywhere. Each page starts from a working app.",
    items: [
      { short: "Re", name: "React", note: "Hooks for documents and presence", href: "/docs/quick-start/" },
      { short: "Vu", name: "Vue", note: "Composables with reactive documents", href: "/docs/quick-start/" },
      { short: "Sv", name: "Svelte", note: "Stores that follow every change", href: "/docs/quick-start/" },
      { short: "RN", name: "React Native", note: "SQLite storage for offline phones", href: "/docs/offline-mode/" },
      { short: "No", name: "Node", note: "Server writes and background jobs", href: "/docs/client-api/" },
      { short: "JS", name: "Plain JavaScript", note: "No framework, about 14 kB gzipped", href: "/docs/installation/" },
    ],
  },

  example: {
    title: "A synced document in twelve lines",
    text:
      "Open a document, change it, and every other tab and device that has it open sees the change. Close the laptop lid and keep editing: the edits wait in local storage and go out when the network is back.",
    link: { label: "Read how sync works", href: "/docs/sync/" } as Link,
  },

  popular: {
    title: "Most read this month",
    items: [
      { title: "Conflict resolution", section: "Core concepts", href: "/docs/conflicts/", minutes: 7 },
      { title: "Offline mode", section: "Guides", href: "/docs/offline-mode/", minutes: 6 },
      { title: "Authentication", section: "Guides", href: "/docs/authentication/", minutes: 5 },
      { title: "Client API", section: "Reference", href: "/docs/client-api/", minutes: 12 },
      { title: "Migrating from v1", section: "Guides", href: "/docs/migrating-from-v1/", minutes: 8 },
    ],
  },

  help: {
    title: "Can't find what you need?",
    text: "Ask in Discussions and someone from the team or the community usually answers within a day.",
    links: [
      { label: "Ask in Discussions", href: "https://example.com/nimbus/discussions" },
      { label: "Join office hours", href: "https://example.com/nimbus/office-hours" },
      { label: "Check service status", href: "https://example.com/nimbus/status" },
    ] as Link[],
  },
};

/** The code sample on the home page, in two flavours. */
export const homeExample = [
  {
    label: "TypeScript",
    lang: "ts" as const,
    code: `import { createClient } from "@nimbus/sync";

const nimbus = createClient({ project: "field-notes" });

type Note = { title: string; body: string; done: boolean };
const note = nimbus.doc<Note>("notes/welcome");

note.subscribe((value) => render(value));

await note.update((draft) => {
  draft.title = "Packing list for Saturday";
});`,
  },
  {
    label: "React",
    lang: "tsx" as const,
    code: `import { useDoc } from "@nimbus/sync/react";

type Note = { title: string; body: string; done: boolean };

export function NoteTitle({ id }: { id: string }) {
  const [note, update] = useDoc<Note>(\`notes/\${id}\`);
  if (!note) return <p>Loading note</p>;
  return (
    <input
      value={note.title}
      onChange={(e) => update((d) => { d.title = e.target.value; })}
    />
  );
}`,
  },
];

/* Search ---------------------------------------------------------------------------------- */

export const search = {
  placeholder: "Search guides, concepts and the API",
  /** Shown before anything is typed. */
  suggestions: [
    { label: "Quick start", href: "/docs/quick-start/" },
    { label: "Conflict resolution", href: "/docs/conflicts/" },
    { label: "createClient", href: "/docs/client-api/#createclient" },
    { label: "Offline mode", href: "/docs/offline-mode/" },
  ] as Link[],
  loading: "Loading the search index",
  empty: (q: string) => `Nothing matches "${q}".`,
  emptyHint: "Check the spelling, try a shorter word, or browse the sections below.",
  error: "Search could not load. Check your connection and try again.",
  retry: "Try again",
};

/* Feedback -------------------------------------------------------------------------------- */

export const feedback = {
  question: "Was this page helpful?",
  yes: "Yes",
  no: "No",
  commentLabel: "What were you looking for? (optional)",
  submit: "Send feedback",
  sending: "Sending",
  thanks: "Thank you. Every note is read by the docs team.",
  failed: "That did not send. Your note is still here; try again.",
  /**
   * POST endpoint that receives { page, helpful, comment } as JSON. Leave empty for demo mode:
   * the form then shows the sending and sent states without sending anything.
   */
  endpoint: "",
};

/* 404 ------------------------------------------------------------------------------------- */

export const notFound = {
  title: "This page drifted off",
  text: "The link may be old, or the page moved in the version 2 reorganisation. Search usually finds it.",
  links: [
    { label: "Docs home", href: "/docs/" },
    { label: "Quick start", href: "/docs/quick-start/" },
    { label: "Changelog", href: "/changelog/" },
  ] as Link[],
};

/* Changelog ------------------------------------------------------------------------------- */

export const changelogIntro = {
  title: "Changelog",
  lead: "Every release of `@nimbus/sync`, newest first. Breaking changes only happen in major versions.",
};

export const releases: Release[] = [
  {
    version: "2.4.0",
    date: "2026-10-21",
    title: "Presence for every document",
    summary: "See who else has a document open, and where their cursor is, with one call.",
    changes: [
      { kind: "Added", text: "`doc.presence` with `set`, `subscribe` and `others`. See [Sync and presence](/docs/sync/#presence)." },
      { kind: "Added", text: "`useOthers()` hook in `@nimbus/sync/react`." },
      { kind: "Changed", text: "Reconnect backoff now caps at 30 seconds instead of 60." },
      { kind: "Fixed", text: "A document opened twice in the same tab no longer subscribes twice." },
    ],
  },
  {
    version: "2.3.2",
    date: "2026-09-30",
    title: "Smaller offline queue",
    summary: "Queued edits for the same field are merged before they are stored.",
    changes: [
      { kind: "Changed", text: "The offline queue stores one entry per field instead of one per keystroke." },
      { kind: "Fixed", text: "Safari private windows fall back to memory storage instead of throwing." },
      { kind: "Fixed", text: "`nimbus logs --follow` keeps running after a token refresh." },
    ],
  },
  {
    version: "2.3.0",
    date: "2026-09-02",
    title: "Custom merge rules",
    summary: "Decide per field how two edits made at the same time are settled.",
    changes: [
      { kind: "Added", text: "`merge` option on `nimbus.doc()`. See [Conflict resolution](/docs/conflicts/#custom-rules)." },
      { kind: "Added", text: "`counter()` and `set()` field helpers." },
      { kind: "Deprecated", text: "`lastWriteWins: true`. Use `merge: { \"*\": \"last-write\" }`." },
    ],
  },
  {
    version: "2.2.0",
    date: "2026-07-15",
    title: "React Native storage",
    summary: "Documents survive app restarts on phones, stored in SQLite.",
    changes: [
      { kind: "Added", text: "`sqliteStorage()` adapter for React Native." },
      { kind: "Changed", text: "`createClient` waits for storage before reporting `ready`." },
    ],
  },
  {
    version: "2.0.0",
    date: "2026-04-08",
    title: "Version 2",
    summary: "A new client, typed documents and a 40% smaller bundle. Read the [migration guide](/docs/migrating-from-v1/).",
    changes: [
      { kind: "Added", text: "Typed documents: `nimbus.doc<T>()`." },
      { kind: "Changed", text: "`connect()` is now `createClient()` and no longer opens a socket until a document is used." },
      { kind: "Changed", text: "Paths use slashes: `notes/welcome` instead of `notes.welcome`." },
      { kind: "Fixed", text: "Large documents no longer block the main thread while they load." },
    ],
  },
];

/* Docs ------------------------------------------------------------------------------------ */

export const sections: Section[] = [
  { id: "start", title: "Getting started" },
  { id: "concepts", title: "Core concepts" },
  { id: "guides", title: "Guides" },
  { id: "reference", title: "Reference" },
];

export const docs: DocPage[] = [
  /* Getting started ------------------------------------------------------------------- */
  {
    slug: "",
    section: "start",
    title: "Introduction",
    description: "What Nimbus is, what it does for your app, and where to go next.",
    updated: "2026-10-21",
    blocks: [
      { type: "p", text: "Nimbus keeps a piece of your app's data, a **document**, the same on every device that has it open. Edits apply locally first, so the interface never waits for the network, and Nimbus sends them to everyone else in the background. When two people change the same thing at once, Nimbus settles it the same way on every device." },
      { type: "p", text: "You use it from the browser, from React Native and from Node, with one API. There is no schema to deploy and no server code to write for the common cases." },
      { type: "h2", text: "What you can build" },
      { type: "list", items: [
        "Notes, documents and boards that several people edit at the same time.",
        "Forms and checklists that keep working on a train with no signal.",
        "Settings and drafts that follow a person from their phone to their laptop.",
        "Live cursors and \"who is here\" indicators with [presence](/docs/sync/#presence).",
      ] },
      { type: "h2", text: "How it fits together" },
      { type: "p", text: "Your app talks to a **client** created with `createClient`. The client keeps a local copy of every document you open, in memory and in storage, and a single connection to your Nimbus project. The project stores the shared copy and passes changes between clients." },
      { type: "callout", tone: "note", title: "Sample documentation", text: "Nimbus is a fictional product used to show this template at real density. Replace everything in `src/content.ts` with your own docs." },
      { type: "h2", text: "Where to go next" },
      { type: "cards", items: [
        { title: "Quick start", text: "A working synced app in about five minutes.", href: "/docs/quick-start/" },
        { title: "Documents", text: "Paths, types and what a document can hold.", href: "/docs/documents/" },
        { title: "Client API", text: "Every method on the client and on a document.", href: "/docs/client-api/" },
      ] },
    ],
  },
  {
    slug: "quick-start",
    section: "start",
    title: "Quick start",
    description: "Install Nimbus, connect a project and sync your first document in about five minutes.",
    updated: "2026-10-18",
    blocks: [
      { type: "p", text: "By the end of this page you will have two browser tabs showing the same note, with edits in one appearing in the other as you type." },
      { type: "callout", tone: "tip", title: "Before you start", text: "You need Node.js 18 or later and a free Nimbus project. Run `npx nimbus login` once if you have not signed in on this machine." },
      { type: "h2", text: "Set up the project" },
      { type: "steps", items: [
        { title: "Install the client", text: "Add the package to an existing app, or to a fresh Vite project.", code: { lang: "bash", code: "npm install @nimbus/sync" } },
        { title: "Create a project", text: "This writes `nimbus.config.ts` with your project id. Commit it; it holds no secrets.", code: { lang: "bash", code: "npx nimbus init field-notes" } },
        { title: "Create the client", text: "Make one client for the whole app and import it wherever you need a document.", code: { lang: "ts", title: "src/nimbus.ts", code: `import { createClient } from "@nimbus/sync";
import config from "../nimbus.config";

export const nimbus = createClient(config);` } },
        { title: "Open a document and render it", text: "`subscribe` calls you with the current value straight away, and again after every change from anywhere.", code: { lang: "ts", title: "src/main.ts", code: `import { nimbus } from "./nimbus";

const note = nimbus.doc<{ title: string }>("notes/welcome");
const input = document.querySelector("input")!;

note.subscribe((value) => {
  if (value && document.activeElement !== input) input.value = value.title;
});

input.addEventListener("input", () => {
  note.update((draft) => { draft.title = input.value; });
});` } },
      ] },
      { type: "h2", text: "Run it" },
      { type: "tabs", group: "pm", items: [
        { label: "npm", lang: "bash", code: "npm run dev" },
        { label: "pnpm", lang: "bash", code: "pnpm dev" },
        { label: "yarn", lang: "bash", code: "yarn dev" },
      ] },
      { type: "p", text: "Open the local address in two tabs and type in one. The other tab follows within a frame or two. Turn off the network in your browser's developer tools, keep typing, and turn it back on: the edits arrive in order." },
      { type: "h2", text: "What just happened" },
      { type: "list", ordered: true, items: [
        "`update` changed the local copy at once and queued the change.",
        "The client sent the change over its one connection to your project.",
        "The project passed it to the other tab, whose `subscribe` callback ran.",
      ] },
      { type: "p", text: "Next, read [Documents](/docs/documents/) to learn what a document can hold, or jump to [Offline mode](/docs/offline-mode/) if your app needs to work without a network." },
    ],
  },
  {
    slug: "installation",
    section: "start",
    title: "Installation",
    description: "Package managers, bundlers, runtime support and the size Nimbus adds to your app.",
    updated: "2026-09-30",
    blocks: [
      { type: "h2", text: "Install the package" },
      { type: "tabs", group: "pm", items: [
        { label: "npm", lang: "bash", code: "npm install @nimbus/sync" },
        { label: "pnpm", lang: "bash", code: "pnpm add @nimbus/sync" },
        { label: "yarn", lang: "bash", code: "yarn add @nimbus/sync" },
      ] },
      { type: "p", text: "The package ships ES modules and TypeScript types. It has no peer dependencies; the React, Vue and Svelte bindings are separate entry points of the same package." },
      { type: "h2", text: "Entry points" },
      { type: "table", head: ["Import", "What it gives you", "Size (gzip)"], rows: [
        ["`@nimbus/sync`", "The client, documents, presence", "14.2 kB"],
        ["`@nimbus/sync/react`", "`useDoc`, `useOthers`, `NimbusProvider`", "1.1 kB"],
        ["`@nimbus/sync/vue`", "`useDoc`, `useOthers`", "0.9 kB"],
        ["`@nimbus/sync/svelte`", "`docStore`, `othersStore`", "0.7 kB"],
        ["`@nimbus/sync/native`", "`sqliteStorage` for React Native", "2.3 kB"],
      ] },
      { type: "h2", text: "Supported runtimes" },
      { type: "list", items: [
        "Browsers released in the last two years: Chrome, Edge, Firefox and Safari 16.4 and later.",
        "Node.js 18, 20 and 22, for server writes and scripts.",
        "React Native 0.74 and later, with Hermes.",
      ] },
      { type: "callout", tone: "warning", title: "Server rendering", text: "Create the client in code that runs in the browser. On the server, use the Node client with a service token instead, as shown in [Authentication](/docs/authentication/#server-writes)." },
    ],
  },

  /* Core concepts --------------------------------------------------------------------- */
  {
    slug: "documents",
    section: "concepts",
    title: "Documents",
    description: "Paths, types, what a document can hold, and how big it can grow.",
    updated: "2026-10-02",
    blocks: [
      { type: "p", text: "A document is a JSON value with a path, such as `notes/welcome` or `boards/q4/cards/1842`. Everything that syncs in Nimbus is a document." },
      { type: "h2", text: "Paths" },
      { type: "p", text: "Paths are made of segments separated by slashes. A segment can hold letters, digits, dashes and underscores, up to 120 characters. Paths are case sensitive." },
      { type: "code", lang: "ts", code: `nimbus.doc("notes/welcome");             // fine
nimbus.doc("teams/north/boards/q4");     // fine, any depth
nimbus.doc("notes/Welcome Note");        // throws: spaces are not allowed` },
      { type: "h2", text: "Typed documents" },
      { type: "p", text: "Pass a type to `doc` and every `update`, `subscribe` and `get` is checked against it. The type is for your editor only; Nimbus does not validate the shape at run time unless you add a [schema](/docs/configuration/#schemas)." },
      { type: "code", lang: "ts", title: "src/types.ts", code: `export type Card = {
  title: string;
  column: "todo" | "doing" | "done";
  votes: number;
  tags: string[];
};

const card = nimbus.doc<Card>("boards/q4/cards/1842");` },
      { type: "h2", text: "Limits" },
      { type: "table", head: ["Limit", "Value", "What happens at the limit"], rows: [
        ["Document size", "1 MB of JSON", "`update` rejects with `DocumentTooLarge`"],
        ["Path length", "512 characters", "`doc` throws `InvalidPath`"],
        ["Open documents per client", "2,000", "The least recently used are closed"],
        ["Updates per second per document", "60", "Updates are batched, none are lost"],
      ] },
      { type: "callout", tone: "tip", text: "Keep documents small and focused. A board with 400 cards syncs faster as 400 card documents than as one board document." },
    ],
  },
  {
    slug: "sync",
    section: "concepts",
    title: "Sync and presence",
    description: "How changes travel between devices, what ready means, and who else is here.",
    updated: "2026-10-21",
    badge: "New",
    blocks: [
      { type: "p", text: "Every client keeps one connection to your project. Opening a document subscribes the connection to it; closing the last reference unsubscribes." },
      { type: "h2", text: "The life of an update" },
      { type: "steps", items: [
        { title: "Applied locally", text: "The local copy changes and every `subscribe` callback in this tab runs, before the function returns." },
        { title: "Queued", text: "The change is written to the offline queue in storage, so a closed tab or a crash does not lose it." },
        { title: "Sent and confirmed", text: "The project accepts the change, gives it a place in the document's history and confirms it. `update` resolves here." },
        { title: "Delivered", text: "Every other client with the document open receives the change and runs its callbacks." },
      ] },
      { type: "h2", text: "Ready" },
      { type: "p", text: "`doc.ready` resolves once the document has a value you can trust: from storage when offline, or from the project when online. Rendering before `ready` shows `undefined`." },
      { type: "h2", text: "Presence", id: "presence" },
      { type: "p", text: "Presence is a small value per person, such as a name and a cursor position, that is shared with everyone who has the same document open. It is not stored: it disappears when the person leaves." },
      { type: "code", lang: "ts", code: `const card = nimbus.doc("boards/q4/cards/1842");

card.presence.set({ name: "Sample User", field: "title" });

card.presence.subscribe((others) => {
  showAvatars(others.map((o) => o.name));
});` },
      { type: "callout", tone: "note", text: "Presence updates are throttled to 20 per second per client. Send the cursor position as often as you like; only the latest one is sent." },
    ],
  },
  {
    slug: "conflicts",
    section: "concepts",
    title: "Conflict resolution",
    description: "What happens when two people change the same thing at the same time, and how to change it.",
    updated: "2026-09-02",
    blocks: [
      { type: "p", text: "Two edits conflict when they were made without seeing each other, usually because one device was offline. Nimbus settles every conflict the same way on every device, so everyone ends up with the same document without a merge dialog." },
      { type: "h2", text: "The default rules" },
      { type: "table", head: ["Value", "Rule", "Example"], rows: [
        ["Different fields", "Both edits are kept", "One person renames a card while another moves it"],
        ["The same text field", "Characters are merged", "Two people type in the same title"],
        ["The same number or flag", "The later edit wins", "Two people tick and untick the same box"],
        ["List items", "Inserts are kept, in order", "Two people add tags at the same time"],
      ] },
      { type: "h2", text: "Custom rules", id: "custom-rules" },
      { type: "p", text: "Use the `merge` option to change the rule for a field. Rules apply to the field and everything inside it." },
      { type: "code", lang: "ts", code: `import { counter, set } from "@nimbus/sync";

const card = nimbus.doc<Card>("boards/q4/cards/1842", {
  merge: {
    votes: counter(),      // +1 from two people makes +2, not +1
    tags: set(),           // no duplicates, removals win
    "*": "last-write",     // everything else: the later edit wins
  },
});` },
      { type: "callout", tone: "warning", title: "Change rules before launch", text: "Changing a field's rule later only affects new edits. Pick rules for counters and sets before people start using the field." },
      { type: "h2", text: "Seeing a conflict happen" },
      { type: "p", text: "Pass `onConflict` to log or show what was settled. It runs on the device that receives the second edit." },
      { type: "code", lang: "ts", code: `nimbus.doc("notes/welcome", {
  onConflict({ path, kept, dropped }) {
    console.info(\`Kept \${kept} at \${path}, dropped \${dropped}\`);
  },
});` },
    ],
  },

  /* Guides ---------------------------------------------------------------------------- */
  {
    slug: "offline-mode",
    section: "guides",
    title: "Offline mode",
    description: "Keep your app working with no network, and tell people what is waiting to sync.",
    updated: "2026-09-30",
    blocks: [
      { type: "p", text: "Offline support is on by default in the browser: documents are stored in IndexedDB and edits wait in a queue. This guide covers what to show people while they are offline, and how to store more." },
      { type: "h2", text: "Show the connection state" },
      { type: "p", text: "`nimbus.status` is `online`, `connecting` or `offline`, and `nimbus.pending` is the number of edits waiting to be confirmed." },
      { type: "code", lang: "ts", code: `nimbus.onStatus(({ status, pending }) => {
  badge.textContent =
    status === "offline" ? \`Offline, \${pending} changes saved on this device\` :
    pending > 0 ? "Saving" : "All changes saved";
});` },
      { type: "h2", text: "Open documents ahead of time" },
      { type: "p", text: "A document is only available offline if this device has opened it before. Call `preload` for the documents someone is likely to need, for example the ten most recent notes, when the app starts." },
      { type: "code", lang: "ts", code: `await nimbus.preload(recentIds.map((id) => \`notes/\${id}\`));` },
      { type: "h2", text: "React Native" },
      { type: "p", text: "Phones keep their data in SQLite. Pass the storage adapter when you create the client." },
      { type: "code", lang: "ts", code: `import { createClient } from "@nimbus/sync";
import { sqliteStorage } from "@nimbus/sync/native";

export const nimbus = createClient({ ...config, storage: sqliteStorage() });` },
      { type: "callout", tone: "danger", title: "Clearing site data", text: "If someone clears their browser data while edits are still queued, those edits are lost. Show the pending count so people know when it is safe." },
    ],
  },
  {
    slug: "authentication",
    section: "guides",
    title: "Authentication",
    description: "Sign people in with your own auth provider and decide who can read and write each document.",
    updated: "2026-08-19",
    blocks: [
      { type: "p", text: "Nimbus does not manage accounts. Your app signs people in as it already does, and gives Nimbus a short-lived token that says who they are." },
      { type: "h2", text: "Pass a token" },
      { type: "code", lang: "ts", code: `export const nimbus = createClient({
  ...config,
  auth: async () => {
    const res = await fetch("/api/nimbus-token");
    return (await res.json()).token;
  },
});` },
      { type: "p", text: "The client calls `auth` when it connects and again shortly before the token expires. Return `null` to stay signed out." },
      { type: "h2", text: "Rules" },
      { type: "p", text: "Rules in `nimbus.config.ts` decide who can read and write each path. `{user}` is the id from the token." },
      { type: "code", lang: "ts", title: "nimbus.config.ts", code: `export default defineConfig({
  project: "field-notes",
  rules: {
    "notes/{user}/**": { read: "owner", write: "owner" },
    "boards/{board}/**": { read: "member", write: "member" },
    "public/**": { read: "anyone", write: "nobody" },
  },
});` },
      { type: "h2", text: "Server writes", id: "server-writes" },
      { type: "p", text: "Scripts and servers use a service token from the dashboard. Keep it in an environment variable; never ship it to a browser." },
      { type: "code", lang: "ts", code: `const server = createClient({ ...config, token: process.env.NIMBUS_SERVICE_TOKEN });` },
    ],
  },
  {
    slug: "migrating-from-v1",
    section: "guides",
    title: "Migrating from v1",
    description: "The four changes that matter when moving an app from Nimbus 1.9 to 2.x.",
    updated: "2026-04-08",
    blocks: [
      { type: "p", text: "Most apps move across in under an hour. Version 1 documents are read by version 2 without any change on the server." },
      { type: "h2", text: "1. connect becomes createClient" },
      { type: "code", lang: "diff", code: `- import { connect } from "nimbus-client";
- const nimbus = await connect({ project: "field-notes" });
+ import { createClient } from "@nimbus/sync";
+ const nimbus = createClient({ project: "field-notes" });` },
      { type: "h2", text: "2. Paths use slashes" },
      { type: "p", text: "`notes.welcome` becomes `notes/welcome`. Version 2 reads the old form with a warning until version 3." },
      { type: "h2", text: "3. update takes a draft" },
      { type: "code", lang: "diff", code: `- note.set({ ...note.get(), title: "New title" });
+ note.update((draft) => { draft.title = "New title"; });` },
      { type: "h2", text: "4. Listeners return a function" },
      { type: "p", text: "`subscribe` returns the function that stops it. `note.off()` is gone." },
      { type: "callout", tone: "tip", text: "Run `npx nimbus migrate --check` to list every place in your code that still uses a version 1 call." },
    ],
  },

  /* Reference ------------------------------------------------------------------------- */
  {
    slug: "client-api",
    section: "reference",
    title: "Client API",
    description: "Every method on the client and on a document, with parameters and return values.",
    updated: "2026-10-21",
    blocks: [
      { type: "p", text: "Everything here is exported from `@nimbus/sync`. Types are included in the package." },
      { type: "h2", text: "createClient", id: "createclient" },
      { type: "code", lang: "ts", code: `function createClient(options: ClientOptions): NimbusClient` },
      { type: "params", title: "ClientOptions", items: [
        { name: "project", type: "string", required: true, text: "The project id from `nimbus.config.ts`." },
        { name: "auth", type: "() => Promise<string | null>", text: "Returns a token for the signed-in person. See [Authentication](/docs/authentication/)." },
        { name: "storage", type: "Storage", default: "indexedDbStorage()", text: "Where documents and the offline queue live on this device." },
        { name: "region", type: "\"eu\" | \"us\" | \"ap\"", default: "\"eu\"", text: "Must match the project's region." },
        { name: "debug", type: "boolean", default: "false", text: "Logs every message to the console." },
      ] },
      { type: "h2", text: "nimbus.doc", id: "doc" },
      { type: "code", lang: "ts", code: `doc<T>(path: string, options?: DocOptions<T>): NimbusDoc<T>` },
      { type: "params", title: "DocOptions", items: [
        { name: "merge", type: "MergeRules<T>", text: "Per-field conflict rules. See [Custom rules](/docs/conflicts/#custom-rules)." },
        { name: "initial", type: "T", text: "Written if the document does not exist yet." },
        { name: "onConflict", type: "(event: ConflictEvent) => void", text: "Runs after a conflict was settled on this device." },
      ] },
      { type: "h2", text: "NimbusDoc" },
      { type: "table", head: ["Member", "Returns", "Description"], rows: [
        ["`get()`", "`T | undefined`", "The current local value."],
        ["`update(fn)`", "`Promise<void>`", "Changes a draft; resolves when the project confirms."],
        ["`subscribe(fn)`", "`() => void`", "Runs now and after every change; returns the stop function."],
        ["`ready`", "`Promise<void>`", "Resolves once the value can be trusted."],
        ["`presence`", "`Presence`", "See [Presence](/docs/sync/#presence)."],
        ["`close()`", "`void`", "Releases this reference."],
      ] },
      { type: "h2", text: "Errors" },
      { type: "table", head: ["Name", "When"], rows: [
        ["`InvalidPath`", "A path segment has a character outside letters, digits, dashes and underscores."],
        ["`DocumentTooLarge`", "An update would take the document over 1 MB."],
        ["`NotAllowed`", "The rules do not let this person write here. The local change is rolled back."],
      ] },
    ],
  },
  {
    slug: "cli",
    section: "reference",
    title: "CLI",
    description: "Commands for creating projects, running locally, deploying rules and reading logs.",
    updated: "2026-09-30",
    blocks: [
      { type: "p", text: "The CLI is included in the package. Run it with `npx nimbus`, or add scripts to `package.json`." },
      { type: "table", head: ["Command", "What it does"], rows: [
        ["`nimbus login`", "Signs this machine in through the browser."],
        ["`nimbus init <name>`", "Creates a project and writes `nimbus.config.ts`."],
        ["`nimbus dev`", "Runs a local project on port 4510 with the same rules."],
        ["`nimbus deploy`", "Checks and uploads the rules in `nimbus.config.ts`."],
        ["`nimbus logs [--follow]`", "Prints recent requests, rejections and conflicts."],
        ["`nimbus migrate --check`", "Lists version 1 calls in your code."],
      ] },
      { type: "h2", text: "Deploying rules" },
      { type: "code", lang: "bash", code: `$ npx nimbus deploy
Checking 3 rules against 214 sample paths
Rules deployed to field-notes (eu) in 1.2 s` },
      { type: "callout", tone: "warning", text: "`nimbus deploy` refuses rules that would lock every person out of a path they could write before. Pass `--force` only when that is what you want." },
    ],
  },
  {
    slug: "configuration",
    section: "reference",
    title: "Configuration",
    description: "Every field in nimbus.config.ts.",
    updated: "2026-08-19",
    blocks: [
      { type: "p", text: "`nimbus.config.ts` is read by the CLI and by `createClient`. It holds no secrets and belongs in version control." },
      { type: "params", items: [
        { name: "project", type: "string", required: true, text: "The project id." },
        { name: "region", type: "\"eu\" | \"us\" | \"ap\"", default: "\"eu\"", text: "Where documents are stored. Fixed once the project exists." },
        { name: "rules", type: "Record<string, Rule>", text: "Read and write rules by path pattern. See [Authentication](/docs/authentication/)." },
        { name: "schemas", type: "Record<string, Schema>", text: "Optional run-time checks by path pattern." },
        { name: "retention", type: "string", default: "\"30d\"", text: "How long document history is kept, from `\"7d\"` to `\"365d\"`." },
      ] },
      { type: "h2", text: "Schemas", id: "schemas" },
      { type: "p", text: "A schema rejects updates whose result does not match. It runs on the project, so it also protects you from old app versions." },
      { type: "code", lang: "ts", code: `schemas: {
  "boards/{board}/cards/{card}": {
    title: { type: "string", max: 200 },
    column: { enum: ["todo", "doing", "done"] },
    votes: { type: "number", min: 0 },
  },
},` },
    ],
  },
];

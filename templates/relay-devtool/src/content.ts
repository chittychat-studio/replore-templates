/*
  content.ts: every word, number and link on the site lives here. Edit this one file to make the
  template yours: the product name, the hero, the code samples, the plans and prices, the docs
  pages, the changelog and the status history.

  Everything below describes Tern, a fictional webhooks relay. All figures, customer names,
  incidents and dates are sample content, marked as such on the pages that show them.

  Inline text supports two small marks: `code` and [link text](/path/).
*/

/* Site ------------------------------------------------------------------------------------ */

export const site = {
  name: "Tern",
  /** Shown after the name in the browser tab on the home page. */
  tagline: "Webhooks that always land",
  description:
    "Tern is a webhooks relay. It receives every event your providers send, retries until your endpoint answers, and replays any event on demand.",
  url: "https://tern.example",
  apiHost: "api.tern.example",
  primaryCta: { label: "Start free", href: "/docs/quickstart/" },
  signIn: { label: "Sign in", href: "/docs/" },
  nav: [
    { label: "Docs", href: "/docs/" },
    { label: "Pricing", href: "/pricing/" },
    { label: "Changelog", href: "/changelog/" },
    { label: "Status", href: "/status/" },
  ],
  footer: {
    line: "Webhooks received, retried and replayed. One URL, no lost events.",
    groups: [
      {
        title: "Product",
        links: [
          { label: "Pricing", href: "/pricing/" },
          { label: "Changelog", href: "/changelog/" },
          { label: "Status", href: "/status/" },
        ],
      },
      {
        title: "Docs",
        links: [
          { label: "Quickstart", href: "/docs/quickstart/" },
          { label: "Verify signatures", href: "/docs/signatures/" },
          { label: "Retries and backoff", href: "/docs/retries/" },
          { label: "Replay events", href: "/docs/replay/" },
        ],
      },
    ],
    legal: "Sample site. Tern is a fictional product made for this template.",
  },
};

/* Code samples shared by the hero and the quickstart ------------------------------------ */

export type Lang = "bash" | "js" | "py" | "json" | "http" | "text";
export interface Sample { label: string; lang: Lang; code: string }

export const createDestination: Sample[] = [
  {
    label: "curl",
    lang: "bash",
    code: `curl https://api.tern.example/v1/destinations \\
  -u "$TERN_KEY:" \\
  -d url=https://ostler.example/hooks \\
  -d source=billing \\
  -d retry.max_attempts=12`,
  },
  {
    label: "Node",
    lang: "js",
    code: `import { Tern } from "@tern/node";

const key = process.env.TERN_KEY;
const tern = new Tern(key);

await tern.destinations.create({
  url: "https://ostler.example/hooks",
  source: "billing",
  retry: { maxAttempts: 12 },
});`,
  },
  {
    label: "Python",
    lang: "py",
    code: `import os
from tern import Tern

tern = Tern(os.environ["TERN_KEY"])

tern.destinations.create(
    url="https://ostler.example/hooks",
    source="billing",
    retry={"max_attempts": 12},
)`,
  },
];

/* Home ------------------------------------------------------------------------------------ */

export const hero = {
  title: "Webhooks that always land",
  lead:
    "Tern receives every webhook your providers send, retries until your endpoint answers, and replays any event you ask for. One URL per source, nothing dropped.",
  secondary: { label: "Read the quickstart", href: "/docs/quickstart/" },
  note: "Free for 100,000 events a month. No card needed.",
  consoleTitle: "Create a destination",
  terminal: {
    command: "tern listen --port 3000",
    /** The sample stream the hero terminal plays, in order, then loops. status 0 means a timeout. */
    events: [
      { source: "billing", type: "invoice.paid", status: 200, ms: 38 },
      { source: "git", type: "push", status: 200, ms: 52 },
      { source: "shop", type: "orders/create", status: 503, ms: 0, retryIn: "4s" },
      { source: "billing", type: "charge.refunded", status: 200, ms: 41 },
      { source: "crm", type: "contact.updated", status: 200, ms: 47 },
      { source: "shop", type: "orders/create", status: 200, ms: 61, attempt: 2 },
      { source: "git", type: "pull_request", status: 200, ms: 44 },
      { source: "mail", type: "bounce", status: 0, ms: 0, retryIn: "8s" },
      { source: "billing", type: "invoice.created", status: 200, ms: 36 },
      { source: "mail", type: "bounce", status: 200, ms: 58, attempt: 2 },
    ],
  },
};

export const band = {
  caption:
    "Every dot that lights is a sample event crossing the relay. Held events pulse in place until their endpoint answers, then carry on.",
  legend: [
    { title: "Your providers send", text: "Tern answers in milliseconds and keeps a copy." },
    { title: "Tern holds and retries", text: "Backoff with jitter for up to three days." },
    { title: "Your endpoint receives", text: "Signed, in order per source, exactly as sent." },
  ],
};

/** Proof figures. The first three sit under the hero buttons with their short labels. */
export const proof = {
  note: "Sample figures. Replace them in src/content.ts with your own.",
  heroNote: "Sample figures",
  items: [
    { value: "38 ms", short: "median first attempt", label: "median time from receipt to first delivery attempt" },
    { value: "99.99%", short: "ingest uptime, 90 days", label: "ingest uptime over the last 90 days" },
    { value: "0", short: "events lost since launch", label: "events lost since launch" },
    { value: "3 days", short: "of automatic retries", label: "of automatic retries before an event is parked" },
  ],
};

export const features = {
  title: "Four jobs, done properly",
  intro:
    "Webhooks fail in boring ways: a deploy restarts your server, a provider sends a burst, a handler throws. Tern sits in front and takes the boring failures off your hands.",
  items: [
    {
      id: "receive",
      title: "Receive on one URL",
      text:
        "Each source gets its own URL. Tern checks the provider's signature, answers 202 at once and stores the raw request, headers and all, so slow handlers never cause provider timeouts.",
      points: ["Signature checks for 40 common providers", "Answers in under 50 ms", "Raw body kept byte for byte"],
    },
    {
      id: "retry",
      title: "Retry until it lands",
      text:
        "When your endpoint is down, Tern backs off and tries again, for up to three days. A failing destination is paused before it drowns, and resumes by itself when it recovers.",
      points: ["Exponential backoff with jitter", "Per-destination rate limits", "Automatic pause and resume"],
    },
    {
      id: "replay",
      title: "Replay anything",
      text:
        "Every event is kept for 30 days. Send one again by id, or a whole window by time and filter, to production or to a staging URL while you fix a bug.",
      points: ["Replay by id, time range or filter", "Point a replay at any destination", "Dry runs show what would be sent"],
    },
    {
      id: "inspect",
      title: "See every attempt",
      text:
        "Search payloads, follow one event through every attempt, and read the exact response your server gave. Alerts go to the channel your team already watches.",
      points: ["Full-text search on payloads", "Request and response for each attempt", "Alerts by email or webhook"],
    },
  ],
  /* The small interface fragments beside each feature. */
  receiveHeaders: [
    ["POST", "/s/billing_7Qx2"],
    ["tern-signature", "verified"],
    ["content-length", "2,184 bytes"],
    ["answered", "202 in 11 ms"],
  ],
  retryAttempts: [
    { at: "14:02:14", result: "503", note: "Service unavailable" },
    { at: "14:02:18", result: "503", note: "Next try in 8s" },
    { at: "14:02:26", result: "timeout", note: "Next try in 16s" },
    { at: "14:02:42", result: "200", note: "Delivered on attempt 4" },
  ],
  replayCommand: `tern replay \\
  --source shop \\
  --since "2026-10-21 09:00" \\
  --until "2026-10-21 09:40" \\
  --to https://staging.ostler.example/hooks`,
  replayResult: "Queued 1,284 events for staging. Dry run: off.",
  inspectQuery: "type:orders/create status:5xx",
  inspectRows: [
    { id: "evt_8fK2", type: "orders/create", attempts: 3, last: "200" },
    { id: "evt_8fJx", type: "orders/create", attempts: 2, last: "200" },
    { id: "evt_8fHa", type: "orders/create", attempts: 1, last: "503" },
  ],
};

export const how = {
  title: "How an event moves",
  intro:
    "You change one thing: the URL your provider calls. Everything after that is Tern's job.",
  steps: [
    {
      title: "Point the provider at Tern",
      text: "Paste your source URL into the provider's webhook settings. Tern checks the signature and answers at once.",
    },
    {
      title: "Tern queues and delivers",
      text: "Events wait in a durable queue per destination and go out in order, signed with your Tern secret.",
    },
    {
      title: "Failures come back around",
      text: "A refused delivery returns to the queue with a longer wait. Anything you missed can be replayed from the archive.",
    },
  ],
  diagram: {
    sources: ["billing", "git", "shop"],
    stages: ["Verify", "Queue", "Deliver"],
    destinations: ["api.ostler.example", "staging.ostler.example"],
    archive: "30-day archive",
    retry: "Retry with backoff",
    replay: "Replay",
  },
};

/* The dashboard: the signed-in view, shown on the home page as proof of the product. */
export const dashboard = {
  title: "The view your on-call opens first",
  intro:
    "Every source, every destination and every attempt in one place. The tiles answer the questions people ask in an incident; the chart shows where events waited.",
  note: "Sample data. Replace it in src/content.ts, or render this view from your own API.",
  project: "ostler / production",
  region: "EU West",
  range: "Last 24 hours",
  nav: ["Overview", "Events", "Sources", "Destinations", "Replays", "Alerts"],
  sources: [
    { name: "billing", events: "412k", state: "ok" },
    { name: "shop", events: "268k", state: "held" },
    { name: "git", events: "131k", state: "ok" },
    { name: "crm", events: "74k", state: "ok" },
    { name: "mail", events: "39k", state: "ok" },
  ],
  /** Four tiles. The first one draws the latency line below its figure. */
  tiles: [
    { label: "Median first attempt", value: "38 ms", detail: "p99 212 ms" },
    { label: "Delivered", value: "99.96%", detail: "924,118 of 924,488" },
    { label: "Held for retry", value: "370", detail: "shop: 352" },
    { label: "Replays queued", value: "1,284", detail: "to staging" },
  ],
  /** Median latency in ms, one point per hour, oldest first (the line in the first tile). */
  latency: [41, 39, 40, 38, 37, 36, 38, 40, 44, 39, 37, 36, 38, 52, 47, 40, 38, 37, 39, 38, 36, 37, 38, 38],
  chart: {
    title: "Events per hour",
    /** Delivered events per hour in thousands (the bars), oldest first, 24 values. */
    delivered: [28, 24, 20, 17, 16, 16, 19, 25, 36, 46, 51, 54, 55, 52, 56, 59, 58, 54, 50, 46, 42, 37, 33, 31],
    /** Events held for retry per hour (the strip under the bars), oldest first, 24 values. */
    held: [0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 2, 6, 288, 52, 3, 0, 0, 0, 15, 0, 0, 0, 0],
    unit: "thousand",
    start: "15:00",
    end: "14:00",
  },
  events: [
    { id: "evt_8fK2", type: "orders/create", source: "shop", attempts: 3, last: "200", at: "14:02:42" },
    { id: "evt_8fL0", type: "invoice.paid", source: "billing", attempts: 1, last: "200", at: "14:02:40" },
    { id: "evt_8fHa", type: "orders/create", source: "shop", attempts: 1, last: "503", at: "14:02:38" },
    { id: "evt_8fKt", type: "push", source: "git", attempts: 1, last: "200", at: "14:02:37" },
    { id: "evt_8fKq", type: "contact.updated", source: "crm", attempts: 1, last: "200", at: "14:02:35" },
  ],
};

/* Quotes, shown as the card shuffle deck. Attributed by role and sample company, no faces. */
export const quotes = {
  title: "From the people who get paged",
  note: "Sample quotes for this template. Replace them with your own customers' words, with permission.",
  items: [
    {
      text: "A deploy used to cost us a few hundred order webhooks. Now they wait in Tern and land a minute later.",
      role: "Platform lead",
      company: "Quaystone",
    },
    {
      text: "Replay to staging is the feature I did not know I needed. We debug with last night's real traffic.",
      role: "Backend engineer",
      company: "Saltmarsh Pay",
    },
    {
      text: "The attempt timeline ended a two-week argument with a provider in about four minutes.",
      role: "Head of infrastructure",
      company: "Brackwater",
    },
    {
      text: "We moved twelve providers onto one relay over a weekend. Our handlers did not change at all.",
      role: "Staff engineer",
      company: "Cobbleway",
    },
    {
      text: "Pause and resume means a failing endpoint no longer floods us with retries the moment it is back.",
      role: "Site reliability engineer",
      company: "Fernwick",
    },
  ],
};

/* Plans ----------------------------------------------------------------------------------- */

export interface Plan {
  id: string;
  name: string;
  /** Monthly base price in US dollars. null means custom. */
  price: number | null;
  /** Events included each month. */
  included: number;
  /** Dollars per extra million events; null means no overage (hard cap). */
  overage: number | null;
  blurb: string;
  features: string[];
  cta: { label: string; href: string };
  featured?: boolean;
}

export const plans: Plan[] = [
  {
    id: "hobby",
    name: "Hobby",
    price: 0,
    included: 100_000,
    overage: null,
    blurb: "For side projects and trying Tern out.",
    features: ["100,000 events a month", "3 sources, 3 destinations", "24-hour retries", "3-day archive"],
    cta: { label: "Start free", href: "/docs/quickstart/" },
  },
  {
    id: "team",
    name: "Team",
    price: 49,
    included: 5_000_000,
    overage: 8,
    blurb: "For a product in production with a team behind it.",
    features: ["5 million events, then $8 per million", "Unlimited sources and destinations", "3-day retries", "30-day archive and replay", "Alerts by email and webhook"],
    cta: { label: "Start a 14-day trial", href: "/docs/quickstart/" },
    featured: true,
  },
  {
    id: "scale",
    name: "Scale",
    price: 399,
    included: 60_000_000,
    overage: 5,
    blurb: "For high volume and stricter requirements.",
    features: ["60 million events, then $5 per million", "Everything in Team", "90-day archive", "Dedicated IP addresses", "99.99% uptime commitment"],
    cta: { label: "Talk to us", href: "/docs/" },
  },
];

export const pricing = {
  title: "Pay for events, not seats",
  lead:
    "Every plan counts events received. Retries and replays are free, and everyone on your team gets a seat.",
  calculator: {
    label: "Events a month",
    /** Slider stops. The default is the index of 5 million. */
    stops: [100_000, 250_000, 500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000, 25_000_000, 60_000_000, 100_000_000, 250_000_000],
    defaultIndex: 5,
    overCap: "Over 100,000 events a month needs the Team plan or above.",
  },
  enterprise: {
    title: "More than 250 million events a month?",
    text: "Volume pricing, a signed uptime agreement, single sign-on and a named engineer.",
    cta: { label: "Talk to us", href: "/docs/" },
  },
  compare: {
    columns: ["Hobby", "Team", "Scale"],
    rows: [
      { label: "Events included each month", values: ["100,000", "5 million", "60 million"] },
      { label: "Extra events", values: ["Paused at limit", "$8 per million", "$5 per million"] },
      { label: "Sources and destinations", values: ["3 each", "Unlimited", "Unlimited"] },
      { label: "Retry window", values: ["24 hours", "3 days", "3 days"] },
      { label: "Archive and replay", values: ["3 days", "30 days", "90 days"] },
      { label: "Seats", values: ["Unlimited", "Unlimited", "Unlimited"] },
      { label: "Dedicated IP addresses", values: ["No", "No", "Yes"] },
      { label: "Uptime commitment", values: ["None", "99.9%", "99.99%"] },
      { label: "Support", values: ["Community", "Email, next business day", "Email and chat, 4 hours"] },
    ],
  },
  faq: [
    {
      q: "What counts as an event?",
      a: "One request received on a source URL. Retries, replays and deliveries to more than one destination do not count again.",
    },
    {
      q: "What happens if I go over my plan?",
      a: "On Team and Scale, extra events are billed per million at the end of the month. On Hobby, Tern keeps receiving and archiving, and pauses delivery until the next month or an upgrade.",
    },
    {
      q: "Can I change plans at any time?",
      a: "Yes. Upgrades apply at once and are prorated. Downgrades apply at the end of the billing month.",
    },
    {
      q: "Do you offer yearly billing?",
      a: "Yes, with two months free. Switch to yearly from the billing page in the dashboard.",
    },
  ],
};

export const customers = {
  title: "Relaying for teams who cannot drop an order",
  /** Short label in front of the names row under the hero. */
  label: "Relaying for",
  note: "Sample customer names. Replace them in src/content.ts.",
  /** Each name is set in the display face with its own weight and case, as a typeset mark. */
  names: [
    { name: "Quaystone", style: "heavy" },
    { name: "Brackwater", style: "light" },
    { name: "Lumen & Lark", style: "regular" },
    { name: "FERNWICK", style: "caps" },
    { name: "Cobbleway", style: "heavy" },
    { name: "Saltmarsh Pay", style: "regular" },
    { name: "tidewell", style: "lower" },
    { name: "Ostler", style: "light" },
  ],
};

export const faq = {
  title: "Questions",
  items: [
    {
      q: "Do I need to change my webhook handlers?",
      a: "No. Tern forwards the provider's body and headers as they arrived, and adds its own signature header you can verify too. Your handler code stays the same.",
    },
    {
      q: "What happens while my server is down?",
      a: "Events wait in a queue for that destination. Tern retries with growing gaps for up to three days, then parks the event so you can replay it.",
    },
    {
      q: "Are events delivered in order?",
      a: "Per source and destination, yes. Tern holds later events while an earlier one is being retried, unless you turn ordering off for more throughput.",
    },
    {
      q: "Where is my data stored?",
      a: "In the region you choose when you create a project: US East or EU West. Payloads are encrypted at rest and deleted when they leave the archive.",
    },
    {
      q: "Can I test webhooks on my laptop?",
      a: "Yes. `tern listen` forwards live events from any source to a local port, with the same retries and signatures as production.",
    },
    {
      q: "Is there a free plan?",
      a: "Hobby is free for up to 100,000 events a month, with no card needed. See [pricing](/pricing/) for the paid plans.",
    },
  ],
};

export const closing = {
  title: "Point your first webhook at Tern",
  text: "Five minutes from sign-up to your first relayed event.",
  cta: { label: "Start free", href: "/docs/quickstart/" },
  secondary: { label: "See pricing", href: "/pricing/" },
};

/* Docs ------------------------------------------------------------------------------------ */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id: string }
  | { type: "code"; lang: Lang; code: string; title?: string }
  | { type: "tabs"; items: Sample[] }
  | { type: "note"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export interface DocPage {
  slug: string;
  group: string;
  title: string;
  summary: string;
  blocks: Block[];
}

export const docsGroups = ["Get started", "Guides"];

export const docsHome = {
  title: "Tern documentation",
  lead: "Receive, retry and replay webhooks. Start with the quickstart, then read the guide for the part you are building.",
  searchLabel: "Filter the docs",
  empty: "No pages match. Try a shorter word, such as retry or replay.",
  paths: [
    { slug: "quickstart", text: "Create a source, add a destination and relay your first event." },
    { slug: "signatures", text: "Check that a request really came through Tern." },
    { slug: "retries", text: "How long Tern keeps trying, and how to tune it." },
    { slug: "replay", text: "Send events again, to production or to staging." },
  ],
  sdks: [
    { name: "Node", install: "npm install @tern/node" },
    { name: "Python", install: "pip install tern-relay" },
    { name: "CLI", install: "brew install tern" },
  ],
};

export const docs: DocPage[] = [
  {
    slug: "quickstart",
    group: "Get started",
    title: "Quickstart",
    summary: "Relay your first webhook in about five minutes.",
    blocks: [
      { type: "p", text: "You will create a source for a provider, add a destination that points at your server, and watch one event go through. You need a Tern account and an API key from the dashboard." },
      { type: "h2", text: "Install the CLI and an SDK", id: "install" },
      { type: "code", lang: "bash", title: "Terminal", code: `brew install tern\nnpm install @tern/node` },
      { type: "p", text: "Save your key as `TERN_KEY` in your environment. Never commit it; the SDKs read it from the environment by default." },
      { type: "code", lang: "bash", title: ".env", code: `TERN_KEY=tk_live_51Hx9Qe2f7vXc0` },
      { type: "h2", text: "Create a source", id: "source" },
      { type: "p", text: "A source is the URL a provider calls. Give it a name you will recognise in logs." },
      {
        type: "tabs",
        items: [
          { label: "curl", lang: "bash", code: `curl https://api.tern.example/v1/sources \\\n  -H "Authorization: Bearer $TERN_KEY" \\\n  -d name=billing \\\n  -d verify=hmac-sha256` },
          { label: "Node", lang: "js", code: `const source = await tern.sources.create({\n  name: "billing",\n  verify: "hmac-sha256",\n});\n\nconsole.log(source.url);` },
          { label: "Python", lang: "py", code: `source = tern.sources.create(\n    name="billing",\n    verify="hmac-sha256",\n)\n\nprint(source.url)` },
        ],
      },
      { type: "p", text: "The response includes the source URL. Paste it into your provider's webhook settings in place of your own endpoint." },
      { type: "code", lang: "json", title: "Response", code: `{\n  "id": "src_7Qx2",\n  "name": "billing",\n  "url": "https://in.tern.example/s/billing_7Qx2",\n  "verify": "hmac-sha256",\n  "created": "2026-10-23T09:12:44Z"\n}` },
      { type: "h2", text: "Add a destination", id: "destination" },
      { type: "p", text: "A destination is where Tern delivers. One source can feed several destinations." },
      { type: "tabs", items: createDestination },
      { type: "h2", text: "Send a test event", id: "test" },
      { type: "p", text: "Trigger a test from your provider, or send one yourself with the CLI. Then open the dashboard's event log, or forward events to your laptop:" },
      { type: "code", lang: "bash", title: "Terminal", code: `tern send billing --type invoice.paid --data '{"amount": 4900}'\ntern listen --port 3000` },
      { type: "note", text: "Seeing `401` in the log? Your destination is checking signatures with the provider's secret. Switch it to your Tern secret: see [Verify signatures](/docs/signatures/)." },
      { type: "h2", text: "Next steps", id: "next" },
      { type: "list", items: ["[Verify signatures](/docs/signatures/) so your endpoint only trusts Tern.", "[Tune retries](/docs/retries/) for slow or rate-limited endpoints.", "[Replay events](/docs/replay/) after an outage or a bug fix."] },
    ],
  },
  {
    slug: "signatures",
    group: "Guides",
    title: "Verify signatures",
    summary: "Check that each delivery really came through Tern.",
    blocks: [
      { type: "p", text: "Tern signs every delivery with your destination secret. The `tern-signature` header carries a timestamp and an HMAC-SHA256 of the timestamp and raw body." },
      { type: "code", lang: "http", title: "Delivery headers", code: `POST /hooks HTTP/1.1\ncontent-type: application/json\ntern-event-id: evt_8fK2\ntern-signature: t=1761210764,v1=5f2c0a9e81d4b7c3` },
      { type: "h2", text: "Verify with an SDK", id: "sdk" },
      {
        type: "tabs",
        items: [
          { label: "Node", lang: "js", code: `import { verify } from "@tern/node";\n\napp.post("/hooks", express.raw({ type: "*/*" }), (req, res) => {\n  const event = verify(req.body, req.headers, process.env.TERN_SECRET);\n  // event is trusted from here on\n  res.sendStatus(200);\n});` },
          { label: "Python", lang: "py", code: `from tern import verify\n\n@app.post("/hooks")\ndef hooks(request):\n    event = verify(request.body, request.headers, os.environ["TERN_SECRET"])\n    # event is trusted from here on\n    return Response(status=200)` },
        ],
      },
      { type: "note", text: "Verify against the raw body. Parsing the JSON first and serialising it again changes the bytes, and the signature will not match." },
      { type: "h2", text: "Reject old requests", id: "replay-window" },
      { type: "p", text: "The SDKs reject signatures older than five minutes. Change it with the `tolerance` option if your clocks drift." },
    ],
  },
  {
    slug: "retries",
    group: "Guides",
    title: "Retries and backoff",
    summary: "How long Tern keeps trying, and how to tune it.",
    blocks: [
      { type: "p", text: "Any response other than `2xx`, and any request that takes longer than 15 seconds, counts as a failure. Tern waits, then tries again, doubling the wait each time with a little jitter." },
      { type: "table", head: ["Attempt", "Wait before it", "Time since first try"], rows: [["2", "4 seconds", "4 seconds"], ["3", "8 seconds", "12 seconds"], ["4", "16 seconds", "28 seconds"], ["8", "about 4 minutes", "about 8 minutes"], ["12", "about 1 hour", "about 2 hours"], ["Last", "up to 6 hours", "3 days"]] },
      { type: "h2", text: "Tune it per destination", id: "tune" },
      { type: "code", lang: "js", title: "Node", code: `await tern.destinations.update("dst_41Pa", {\n  retry: {\n    maxAttempts: 20,\n    maxWait: "6h",\n    timeout: "30s",\n  },\n  rateLimit: { perSecond: 50 },\n});` },
      { type: "h2", text: "Pause and resume", id: "pause" },
      { type: "p", text: "When more than half of the last 100 deliveries to a destination fail, Tern pauses it and tries one event a minute. The first success resumes delivery, oldest events first." },
      { type: "list", items: ["Paused destinations keep receiving and queueing.", "You get an alert when a destination pauses and when it resumes.", "Resume by hand from the dashboard or with `tern destinations resume`."] },
    ],
  },
  {
    slug: "replay",
    group: "Guides",
    title: "Replay events",
    summary: "Send events again, to production or to staging.",
    blocks: [
      { type: "p", text: "Every event stays in the archive for your plan's retention. A replay sends archived events again, with a new delivery id and the original event id." },
      { type: "h2", text: "Replay one event", id: "one" },
      { type: "code", lang: "bash", title: "Terminal", code: `tern replay evt_8fK2` },
      { type: "h2", text: "Replay a time window", id: "window" },
      { type: "p", text: "Filter by source, type and status, and point the replay at any destination. Add `--dry-run` to see the count first." },
      { type: "code", lang: "bash", title: "Terminal", code: `tern replay \\\n  --source shop \\\n  --type orders/create \\\n  --since "2026-10-21 09:00" \\\n  --until "2026-10-21 09:40" \\\n  --to https://staging.ostler.example/hooks \\\n  --dry-run` },
      { type: "code", lang: "text", title: "Output", code: `Would replay 1,284 events from shop to staging.ostler.example\nOldest: 2026-10-21 09:00:02   Newest: 2026-10-21 09:39:58` },
      { type: "note", text: "Make your handlers idempotent with the `tern-event-id` header. A replayed event keeps its event id, so a handler that already processed it can skip it." },
    ],
  },
];

/* Changelog ------------------------------------------------------------------------------- */

export interface Release {
  version: string;
  date: string; // ISO date
  title: string;
  text: string;
  changes: { kind: "New" | "Improved" | "Fixed"; text: string }[];
}

export const changelog = {
  title: "Changelog",
  lead: "What changed in Tern, newest first. Sample entries.",
  feedLabel: "Subscribe to the feed",
  releases: [
    {
      version: "2.8",
      date: "2026-10-20",
      title: "Dry-run replays",
      text: "Add `--dry-run` to any replay to see how many events it would send, and where, before anything leaves the archive.",
      changes: [
        { kind: "New", text: "`--dry-run` for `tern replay` and the replay API." },
        { kind: "Improved", text: "Replays of more than 10,000 events now report progress every second." },
        { kind: "Fixed", text: "A replay filtered by type no longer includes events whose type only starts with the filter." },
      ],
    },
    {
      version: "2.7",
      date: "2026-10-06",
      title: "Automatic pause and resume",
      text: "Destinations that fail most of their deliveries are paused instead of retried at full speed, and resume by themselves on the first success.",
      changes: [
        { kind: "New", text: "Pause and resume alerts by email and webhook." },
        { kind: "Improved", text: "Retries after a resume go out oldest first, at the destination's rate limit." },
      ],
    },
    {
      version: "2.6",
      date: "2026-09-22",
      title: "EU West region",
      text: "Projects can now live in EU West. Payloads, archives and logs stay in the region you choose.",
      changes: [
        { kind: "New", text: "Region choice when creating a project." },
        { kind: "Improved", text: "Median relay time in US East is down from 46 ms to 38 ms." },
        { kind: "Fixed", text: "Signature checks for providers that send an empty body." },
      ],
    },
    {
      version: "2.5",
      date: "2026-09-02",
      title: "Payload search",
      text: "Search inside event bodies from the dashboard and the API, with filters for source, type and status.",
      changes: [
        { kind: "New", text: "Full-text search on payloads, kept for your archive window." },
        { kind: "Fixed", text: "Event log times now show in your browser's time zone." },
      ],
    },
  ] as Release[],
};

/* Status ---------------------------------------------------------------------------------- */

export type DayState = "ok" | "degraded" | "down";

export const status = {
  title: "System status",
  note: "Sample status page. Connect it to your monitoring, or keep it as a design.",
  overall: { state: "ok" as DayState, title: "All systems normal", checked: "2026-10-23T14:05:00Z" },
  days: 90,
  /** Each component's uptime and the days (counted back from today, 0 = today) that were not ok. */
  components: [
    { name: "Ingest", text: "Source URLs receiving events", uptime: "99.998%", issues: { 41: "degraded" } },
    { name: "Delivery, US East", text: "Outgoing deliveries", uptime: "99.991%", issues: { 12: "degraded", 63: "down" } },
    { name: "Delivery, EU West", text: "Outgoing deliveries", uptime: "100%", issues: {} },
    { name: "Replay", text: "Replays and the archive", uptime: "99.97%", issues: { 2: "degraded" } },
    { name: "API", text: "REST API and SDKs", uptime: "99.995%", issues: { 41: "degraded" } },
    { name: "Dashboard", text: "Web app and event log", uptime: "99.96%", issues: { 27: "degraded" } },
  ] as { name: string; text: string; uptime: string; issues: Record<number, DayState> }[],
  stateLabels: { ok: "Operational", degraded: "Degraded", down: "Outage" } as Record<DayState, string>,
  incidents: [
    {
      title: "Slow replays of large windows",
      date: "2026-10-21",
      impact: "degraded" as DayState,
      updates: [
        { state: "Resolved", time: "11:52", text: "Replays are back to normal speed. Replays queued during the incident have finished." },
        { state: "Identified", time: "10:31", text: "A replay worker pool was undersized after a deploy. We are adding capacity." },
        { state: "Investigating", time: "10:04", text: "Replays of more than 1,000 events are slower than usual. Live delivery is not affected." },
      ],
    },
    {
      title: "Delayed deliveries in US East",
      date: "2026-10-11",
      impact: "degraded" as DayState,
      updates: [
        { state: "Resolved", time: "16:20", text: "Delivery delays are back under one second. No events were lost." },
        { state: "Investigating", time: "15:48", text: "Some deliveries in US East are delayed by up to two minutes." },
      ],
    },
    {
      title: "Delivery outage in US East",
      date: "2026-08-21",
      impact: "down" as DayState,
      updates: [
        { state: "Resolved", time: "03:41", text: "Deliveries resumed at 03:19 and the backlog cleared by 03:41. Every queued event was delivered." },
        { state: "Identified", time: "03:02", text: "A network change cut delivery workers off from the queue. Ingest kept receiving and storing events." },
      ],
    },
  ],
  subscribe: {
    title: "Get incident updates",
    text: "One email when an incident opens and one when it closes.",
    label: "Email address",
    placeholder: "you@company.example",
    button: "Subscribe",
    busy: "Subscribing",
    invalid: "Enter an email address, like you@company.example.",
    done: "Subscribed. Check your inbox to confirm.",
    failed: "That did not go through. Try again in a minute.",
  },
};

/* 404 ------------------------------------------------------------------------------------- */

export const notFound = {
  title: "This page never landed",
  text: "We retried three times and it still is not here. It may have moved, or the link may be mistyped.",
  links: [
    { label: "Home", href: "/" },
    { label: "Docs", href: "/docs/" },
    { label: "Status", href: "/status/" },
  ],
};

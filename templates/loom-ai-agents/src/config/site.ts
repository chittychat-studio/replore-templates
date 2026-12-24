/*
  Every word, figure, price and link on the site lives in this file.

  SAMPLE CONTENT. "Weft" is a fictional product made up for this template. Every company,
  person, quote, figure and price below is invented to show the layout; replace all of it with
  your own before you publish. The footer says so on every page until you change `site.sample`.
*/
import type {
  Agent,
  CompareRow,
  CrewMember,
  DemoTask,
  Faq,
  Figure,
  HeroStep,
  Link,
  Plan,
  Quote,
  Team,
} from "./types";

/** A typed list: checks every item against T (like `satisfies T[]`) and keeps the type T[]. */
const list = <T,>(items: T[]): T[] => items;

export const site = {
  name: "Weft",
  title: "Weft: a crew of AI agents, one thread of work",
  description:
    "Weft runs your support, finance and operations agents as one crew. Follow every task from the first message to the final sign-off.",
  url: "https://weft.example.com",
  locale: "en_US",
  email: "hello@weft.example.com",
  sample: "Sample content: Weft, its customers, people, figures and prices are fictional. Replace them in src/config/site.ts.",
  legal: "Weft Labs (sample company)",
};

export const nav: { links: Link[]; signIn: Link; cta: Link } = {
  links: [
    { label: "How it works", href: "/#how" },
    { label: "Agents", href: "/agents" },
    { label: "Guardrails", href: "/#guardrails" },
    { label: "Pricing", href: "/pricing" },
  ],
  signIn: { label: "Sign in", href: "/sign-in" },
  cta: { label: "Start a crew", href: "/sign-in" },
};

/* Home ---------------------------------------------------------------------------------- */

/** The six members of the hero scene, in the order of src/lib/weave.ts NODES. */
export const crew: CrewMember[] = [
  { name: "Lead", role: "Splits the task and hands it on" },
  { name: "Intake", role: "Reads the inbox" },
  { name: "Research", role: "Looks things up" },
  { name: "Billing", role: "Drafts refunds and credits" },
  { name: "Review", role: "Checks against policy" },
  { name: "You", role: "Sign off" },
];

export const hero = {
  title: "A crew of agents, one thread of work",
  lead:
    "Weft runs your support, finance and operations agents as one crew. Follow every task as one thread, and a person signs off on anything that moves money or customer data.",
  primary: { label: "Start a crew", href: "/sign-in" },
  secondary: { label: "Watch a run", href: "#run" },
  note: "Free for your first 500 runs. No card.",
  sceneLabel:
    "Six round nodes joined by woven ribbons: the Lead agent in the middle, Intake, Research, Billing and Review around it, and You at the foot. A red length of thread travels from one to the next as the task is handed on.",
  run: { id: "Run 4812", task: "Refund a duplicate charge on order 20417" },
  /** One line per hand-off, in the order the scene plays them. */
  steps: list<HeroStep>([
    { from: "Intake", to: "Lead", text: "Intake read the email and opened the task" },
    { from: "Lead", to: "Research", text: "Lead asked Research to find both charges" },
    { from: "Research", to: "Lead", text: "Research found them, four minutes apart" },
    { from: "Lead", to: "Billing", text: "Billing drafted a refund of $84.00" },
    { from: "Billing", to: "Review", text: "Review checked it against the refund policy" },
    { from: "Review", to: "You", text: "Waiting for your sign-off" },
  ]),
  resting: "Thread closed in 3 min 12 s. Next task in the queue.",
};

export const proof = {
  figures: list<Figure>([
    { value: 71, suffix: "%", label: "of support tasks closed untouched" },
    { value: 4.2, decimals: 1, suffix: " min", label: "median time to sign-off" },
    { value: 0, label: "refunds without a named approver" },
  ]),
  note: "Sample figures. Replace them in src/config/site.ts.",
  customersLabel: "Running crews at",
  customers: ["Halden & Co", "Parcelry", "Tidewater Clinics", "Orchard Ledger", "Kestrel Mobility", "Bramble Home"],
};

export const runDemo = {
  title: "Follow one task from inbox to sign-off",
  lead:
    "Pick a sample task and run it. Each line is one agent doing one thing, with the tool it used and how long it took. Where policy says a person decides, the run stops and waits for you.",
  start: "Run this task",
  again: "Run it again",
  waiting: "Waiting for you",
  tasks: list<DemoTask>([
    {
      id: "refund",
      label: "Refund a duplicate charge",
      from: "dana.okafor@example.com",
      request: "Hi, I was charged twice for order 20417 this morning. Can you refund one of them?",
      steps: [
        { agent: "Intake", action: "Read the email and matched it to order 20417", tool: "inbox.read(thread 88213)", seconds: 0.8 },
        { agent: "Lead", action: "Split it: find the charges, then draft a refund", seconds: 0.4 },
        { agent: "Research", action: "Found two charges of $84.00, four minutes apart", tool: "payments.list_charges(order 20417)", seconds: 1.6 },
        { agent: "Billing", action: "Drafted a refund of $84.00 for the second charge", tool: "payments.draft_refund(ch_2)", seconds: 0.9 },
        { agent: "Review", action: "Checked it: under $250, customer for 3 years, first refund", tool: "policy.check(refunds v4)", seconds: 0.6 },
      ],
      approval: {
        title: "Refund $84.00 to the card ending 4417",
        detail: "Second of two identical charges on order 20417. Billing drafted it, Review passed it.",
        rule: "Rule: any refund needs one person to approve it",
        approve: "Approve refund",
        sendBack: "Send back",
      },
      done: "Refund sent and Dana told. Thread closed in 3 min 12 s, five agents, one approver: you.",
      returned: "Sent back to Billing with your note. Nothing was refunded.",
    },
    {
      id: "delivery",
      label: "Answer a delivery question",
      from: "sam.reyes@example.com",
      request: "Where is my parcel? The tracking page has said 'in transit' since Monday.",
      steps: [
        { agent: "Intake", action: "Read the email and found order 20388", tool: "inbox.read(thread 88240)", seconds: 0.7 },
        { agent: "Research", action: "Carrier says it is at the local depot, out for delivery tomorrow", tool: "carrier.track(1Z 448 20388)", seconds: 2.1 },
        { agent: "Lead", action: "Wrote a reply with the new date and the depot address", seconds: 1.2 },
        { agent: "Review", action: "Checked tone and facts: read only, nothing promised", tool: "policy.check(replies v2)", seconds: 0.5 },
      ],
      done: "Reply sent with no approval needed: the task only read data and promised nothing. Closed in 48 s.",
    },
    {
      id: "supplier",
      label: "Change a supplier's bank details",
      from: "accounts@marlow-fabrics.example",
      request: "Please pay our invoices to our new account from next month. Details attached.",
      steps: [
        { agent: "Intake", action: "Read the email and the attached form", tool: "inbox.read(thread 88251)", seconds: 0.9 },
        {
          agent: "Research",
          action: "Compared the sender with the supplier record",
          tool: "erp.get_supplier(Marlow Fabrics)",
          seconds: 3.4,
          retry: "Supplier system timed out after 3 s. Retried once.",
        },
        { agent: "Research", action: "Sender domain differs from the one on file", seconds: 0.4 },
        { agent: "Review", action: "Flagged it: bank changes always need two people and a phone call", tool: "policy.check(payments v7)", seconds: 0.5 },
      ],
      approval: {
        title: "Hold the change and call Marlow Fabrics",
        detail: "The request came from a domain not on file. Nothing has been changed in the supplier record.",
        rule: "Rule: bank details need two approvers and a call back",
        approve: "Hold and call",
        sendBack: "Close as spam",
      },
      done: "Change held, call booked with the number on file. A second approver has been asked.",
      returned: "Closed as suspected fraud and reported to finance. The supplier record was never touched.",
    },
  ]),
};

export const crewSection = {
  title: "Hire agents for the job, not for the demo",
  lead:
    "Each agent does one kind of work, with only the tools that work needs. The Lead splits a task and hands it on; every hand-off is written down where you can read it.",
  roster: [
    { name: "Intake", team: "Support", line: "Reads the shared inbox and opens a task for each real request.", tools: ["Inbox: read", "Help desk: draft"], runs: 1284 },
    { name: "Research", team: "Support", line: "Looks up orders, charges and tracking, and cites what it found.", tools: ["Orders: read", "Payments: read", "Carrier: read"], runs: 2210 },
    { name: "Billing", team: "Finance", line: "Drafts refunds and credits. It never sends money on its own.", tools: ["Payments: draft"], runs: 318 },
    { name: "Review", team: "Finance", line: "Checks every draft against your written policy before a person sees it.", tools: ["Policies: read"], runs: 1640 },
  ],
  thread: {
    title: "Thread 4812",
    lines: [
      { time: "09:41:02", who: "Intake", text: "Opened task from dana.okafor@" },
      { time: "09:41:03", who: "Lead", text: "Handed to Research" },
      { time: "09:41:05", who: "Research", text: "Found ch_1 and ch_2, $84.00 each" },
      { time: "09:41:06", who: "Billing", text: "Drafted refund for ch_2" },
      { time: "09:41:07", who: "Review", text: "Passed refunds policy v4" },
      { time: "09:44:14", who: "You", text: "Approved" },
    ],
  },
  budget: { title: "Spend today", used: 18.4, limit: 40, unit: "$", note: "Billing stops drafting at the limit and asks." },
};

export const howItWorks = {
  title: "Set up a crew in an afternoon",
  lead: "No flowcharts. You describe the job, choose the tools, and say where a person decides.",
  steps: [
    {
      title: "Describe the job in plain words",
      body: "Write it the way you would brief a new colleague. Weft turns it into a plan and shows you which agent will do each part.",
    },
    {
      title: "Give each agent only what it needs",
      body: "Read, draft or write, tool by tool. An agent that only reads cannot change anything, however it is asked.",
    },
    {
      title: "Choose where a person signs off",
      body: "Money, customer data, anything you name. The run stops there, sends the right person a summary, and waits.",
    },
  ],
  brief: {
    name: "Duplicate charges",
    text:
      "When a customer says they were charged twice, find both charges, refund the second one if they match, and tell the customer. Refunds over $250 go to the finance lead.",
    plan: ["Intake reads the email", "Research finds the charges", "Billing drafts the refund", "Review checks policy", "A person approves"],
  },
  permissions: [
    { tool: "Inbox", read: true, draft: true, write: false },
    { tool: "Orders", read: true, draft: false, write: false },
    { tool: "Payments", read: true, draft: true, write: false },
    { tool: "Help desk", read: true, draft: true, write: true },
  ],
  rules: [
    { when: "Any refund", then: "One approver from Support" },
    { when: "Refund over $250", then: "Finance lead" },
    { when: "Bank details change", then: "Two approvers and a call" },
  ],
};

export const guardrails = {
  title: "Nothing leaves without a name on it",
  lead:
    "Agents draft. People decide. Every run is written down step by step, so when someone asks why a refund went out, the answer is one click away.",
  points: [
    { title: "Approvals where they matter", body: "Money, customer data and anything you name stops for a person, in chat or by email." },
    { title: "A full record of every run", body: "Inputs, outputs, tool calls and who approved what, kept for as long as you choose." },
    { title: "Limits per agent, per day", body: "Spend, number of runs and which hours an agent may work. It asks before it goes over." },
    { title: "Replay before you change", body: "Run last week's tasks against a new policy in a sandbox and compare the results." },
  ],
  log: [
    { time: "14:02", text: "Billing drafted refund $612.00", tag: "Held: over $250" },
    { time: "14:02", text: "Sent to finance lead for approval", tag: "Waiting" },
    { time: "14:09", text: "Priya Nair approved", tag: "Approved" },
    { time: "14:09", text: "Refund sent, customer told", tag: "Done" },
  ],
};

export const integrations = {
  title: "Works with the tools you already pay for",
  lead: "Connect a tool once and choose, per agent, whether it may read, draft or write.",
  items: list<{ name: string }>([
    { name: "Email" },
    { name: "Help desk" },
    { name: "Payments" },
    { name: "CRM" },
    { name: "Spreadsheets" },
    { name: "Docs and wikis" },
    { name: "Team chat" },
    { name: "Ticketing" },
    { name: "Data warehouse" },
    { name: "Calendars" },
    { name: "Any HTTP API" },
    { name: "MCP servers" },
  ]),
};

export const testimonials: { title: string; items: Quote[] } = {
  title: "From the teams who sign off",
  items: [
    {
      quote:
        "I used to dread the refunds queue on a Monday. Now I approve a list of drafts with the reasons beside them, and I can see exactly who did what.",
      name: "Priya Nair",
      role: "Finance lead",
      company: "Orchard Ledger",
    },
    {
      quote: "The supplier fraud check paid for the year in its first month. It held a change none of us would have caught on a Friday.",
      name: "Tom Achterberg",
      role: "Head of operations",
      company: "Halden & Co",
    },
    {
      quote: "We gave Research read access and nothing else. Knowing it cannot change an order is why our team said yes.",
      name: "Ines Carvalho",
      role: "Support manager",
      company: "Parcelry",
    },
  ],
};

export const faqs: { title: string; items: Faq[] } = {
  title: "Questions teams ask first",
  items: [
    {
      q: "Can an agent send money or change data without us?",
      a: "Only if you allow it. Each tool is read, draft or write per agent, and anything you mark for approval stops for a named person. Refunds and bank details stop by default.",
    },
    {
      q: "Which models does Weft use?",
      a: "You choose per agent from the providers you connect, and can change it at any time. Runs record which model answered each step.",
    },
    {
      q: "Where is our data kept?",
      a: "In the region you pick when you sign up. Run records are encrypted at rest and you set how long they are kept, from 30 days to 7 years.",
    },
    {
      q: "What counts as a run?",
      a: "One task from start to finish, however many agents touch it. A refund that passes through five agents is one run.",
    },
    {
      q: "What happens when a tool fails?",
      a: "The agent retries once, then hands the task back to the Lead with the error. Nothing is left half done: drafts are kept, writes are rolled back.",
    },
    {
      q: "Can we try it on our own tasks first?",
      a: "Yes. Replay mode runs last month's real tasks in a sandbox, with every write turned into a draft, so you can read the results before anything goes live.",
    },
  ],
};

export const cta = {
  title: "Hand over the first thread this week",
  lead: "Start with one job and three agents. Free for your first 500 runs.",
  primary: { label: "Start a crew", href: "/sign-in" },
  secondary: { label: "Talk to us", href: "mailto:hello@weft.example.com" },
};

/* Pricing ------------------------------------------------------------------------------- */

export const pricing = {
  title: "Pay for finished work, not seats",
  lead: "A run is one task from start to finish, however many agents it passes through. Approvers are always free.",
  monthlyLabel: "Monthly",
  yearlyLabel: "Yearly",
  yearlyNote: "Two months free",
  currency: "$",
  plans: list<Plan>([
    {
      id: "pilot",
      name: "Pilot",
      blurb: "One job, end to end, to see it work.",
      monthly: 0,
      yearly: 0,
      priceNote: "500 runs a month",
      cta: { label: "Start free", href: "/sign-in" },
      includes: ["3 agents", "500 runs a month", "Approvals by email", "7-day run history"],
    },
    {
      id: "crew",
      name: "Crew",
      blurb: "For a team handing over real work every day.",
      monthly: 290,
      yearly: 242,
      priceNote: "10,000 runs a month, then $0.02 a run",
      cta: { label: "Start a crew", href: "/sign-in" },
      featured: true,
      includes: ["Unlimited agents", "10,000 runs a month", "Approvals in chat and email", "Spend limits per agent", "1-year run history", "Replay sandbox"],
    },
    {
      id: "fleet",
      name: "Fleet",
      blurb: "Several teams, your own region and your own models.",
      monthly: null,
      yearly: null,
      priceNote: "Volume pricing",
      cta: { label: "Talk to us", href: "mailto:hello@weft.example.com" },
      includes: ["Everything in Crew", "Single sign-on and SCIM", "Your own model keys", "Region of your choice", "7-year run history", "A named engineer"],
    },
  ]),
  compareTitle: "Every plan, side by side",
  compare: list<CompareRow>([
    { label: "Agents", values: ["3", "Unlimited", "Unlimited"] },
    { label: "Runs included each month", values: ["500", "10,000", "Custom"] },
    { label: "Approvers", values: ["Free", "Free", "Free"] },
    { label: "Approvals by email", values: [true, true, true] },
    { label: "Approvals in team chat", values: [false, true, true] },
    { label: "Read, draft and write per tool", values: [true, true, true] },
    { label: "Spend and hours limits", values: [false, true, true] },
    { label: "Replay sandbox", values: [false, true, true] },
    { label: "Run history", values: ["7 days", "1 year", "Up to 7 years"] },
    { label: "Single sign-on", values: [false, false, true] },
    { label: "Your own model keys", values: [false, true, true] },
    { label: "Data region", values: ["US", "US or EU", "Your choice"] },
  ]),
  faqs: list<Faq>([
    { q: "What if we go over our runs?", a: "Crew keeps running at $0.02 a run and tells you at 80% and 100%. Pilot pauses new runs until the next month." },
    { q: "Do approvers need a paid seat?", a: "No. Anyone you name as an approver can sign off for free, in chat or by email." },
    { q: "Can we cancel at any time?", a: "Yes. Monthly plans stop at the end of the month; yearly plans are refunded for the months left." },
  ]),
};

/* Agents library ------------------------------------------------------------------------ */

export const agentsPage = {
  title: "Agents ready to join a crew",
  lead: "Start from an agent that already knows the job. Each one comes with its tools, its limits and where a person signs off; change any of it.",
  searchLabel: "Search agents",
  searchPlaceholder: "Refunds, invoices, tracking...",
  allLabel: "All teams",
  empty: { title: "No agent does that yet", body: "Try another word, or describe the job and we will build the agent with you.", action: "Clear the search" },
  countLabel: (n: number) => `${n} ${n === 1 ? "agent" : "agents"}`,
};

export const teams: Team[] = ["Support", "Finance", "Operations", "Sales", "Engineering"];

export const agents: Agent[] = [
  {
    slug: "intake",
    name: "Intake",
    team: "Support",
    summary: "Reads the shared inbox and opens one task for each real request.",
    description:
      "Intake reads every message that reaches your support address, sets aside newsletters and auto-replies, matches the rest to a customer and an order, and opens a task the Lead can split.",
    tools: [
      { name: "Email", permission: "read" },
      { name: "Help desk", permission: "draft" },
      { name: "CRM", permission: "read" },
    ],
    signOff: "Never: Intake only reads and opens tasks.",
    medianTime: "0.8 s",
    runsPerWeek: 1284,
    handsTo: ["research", "refunds"],
    sample: {
      request: "Hi, I was charged twice for order 20417 this morning.",
      steps: [
        { agent: "Intake", action: "Matched the sender to customer 5512", tool: "crm.find(dana.okafor@)", seconds: 0.3 },
        { agent: "Intake", action: "Found order 20417 in the message", seconds: 0.2 },
        { agent: "Intake", action: "Opened a task: duplicate charge", tool: "desk.create_task()", seconds: 0.3 },
      ],
      outcome: "Task 4812 opened and handed to the Lead.",
    },
    guardrails: ["Cannot reply to customers", "Skips messages marked confidential", "Works around the clock"],
  },
  {
    slug: "research",
    name: "Research",
    team: "Support",
    summary: "Looks up orders, charges and tracking, and cites what it found.",
    description:
      "Research answers the questions other agents ask: which order, which charge, where the parcel is. Every answer carries the record it came from, so Review and you can check it.",
    tools: [
      { name: "Orders", permission: "read" },
      { name: "Payments", permission: "read" },
      { name: "Any HTTP API", permission: "read" },
    ],
    signOff: "Never: Research has read access only.",
    medianTime: "1.6 s",
    runsPerWeek: 2210,
    handsTo: ["refunds", "review"],
    sample: {
      request: "Find every charge on order 20417.",
      steps: [
        { agent: "Research", action: "Listed charges on the order", tool: "payments.list_charges(20417)", seconds: 1.1 },
        { agent: "Research", action: "Two charges of $84.00, 09:12 and 09:16", seconds: 0.5 },
      ],
      outcome: "Answer returned to the Lead with both charge IDs cited.",
    },
    guardrails: ["Read only, on every tool", "Cites the record behind each answer", "Retries a failed lookup once"],
  },
  {
    slug: "refunds",
    name: "Billing",
    team: "Finance",
    summary: "Drafts refunds and credits. It never sends money on its own.",
    description:
      "Billing drafts the refund or credit a task needs, with the reason written beside it. A draft goes to Review and then to a person; nothing moves until someone approves it.",
    tools: [
      { name: "Payments", permission: "draft" },
      { name: "Help desk", permission: "draft" },
    ],
    signOff: "Always: one approver for any refund, the finance lead over $250.",
    medianTime: "0.9 s",
    runsPerWeek: 318,
    handsTo: ["review"],
    sample: {
      request: "Refund the second of two matching charges on order 20417.",
      steps: [
        { agent: "Billing", action: "Drafted a refund of $84.00 for charge 2", tool: "payments.draft_refund(ch_2)", seconds: 0.6 },
        { agent: "Billing", action: "Drafted the reply to the customer", tool: "desk.draft_reply()", seconds: 0.3 },
      ],
      outcome: "Draft sent to Review, then to you for approval.",
    },
    guardrails: ["Draft only: cannot send money", "Daily spend limit of $40 in drafts", "Stops and asks at the limit"],
  },
  {
    slug: "review",
    name: "Review",
    team: "Finance",
    summary: "Checks every draft against your written policy before a person sees it.",
    description:
      "Review reads your policies the way an auditor would and checks each draft against them: amount, history, who asked. It passes, holds or flags, and says which rule it used.",
    tools: [
      { name: "Docs and wikis", permission: "read" },
      { name: "CRM", permission: "read" },
    ],
    signOff: "Its holds always go to a person.",
    medianTime: "0.6 s",
    runsPerWeek: 1640,
    handsTo: [],
    sample: {
      request: "Check a refund draft of $84.00 for customer 5512.",
      steps: [
        { agent: "Review", action: "Loaded refunds policy, version 4", tool: "wiki.get(refunds v4)", seconds: 0.2 },
        { agent: "Review", action: "Under $250, customer for 3 years, first refund: pass", seconds: 0.4 },
      ],
      outcome: "Passed, with the rule cited, and sent to the approver.",
    },
    guardrails: ["Names the rule behind every decision", "Cannot approve its own team's drafts", "Flags anything the policy does not cover"],
  },
  {
    slug: "invoice-match",
    name: "Invoice match",
    team: "Finance",
    summary: "Matches supplier invoices to orders and deliveries, and queues the clean ones.",
    description:
      "Invoice match reads each invoice that arrives, finds the purchase order and the delivery note, and checks quantities and prices. Clean matches go to the payment run for approval; the rest come to you with the difference highlighted.",
    tools: [
      { name: "Email", permission: "read" },
      { name: "Spreadsheets", permission: "read" },
      { name: "Payments", permission: "draft" },
    ],
    signOff: "The weekly payment run needs one approver.",
    medianTime: "2.4 s",
    runsPerWeek: 540,
    handsTo: ["review"],
    sample: {
      request: "Invoice 7781 from Marlow Fabrics, $3,240.00.",
      steps: [
        { agent: "Invoice match", action: "Found purchase order 1188 and delivery 5521", tool: "sheet.lookup(PO 1188)", seconds: 1.3 },
        { agent: "Invoice match", action: "Quantities match; unit price $0.40 higher than ordered", seconds: 1.1 },
      ],
      outcome: "Held with the price difference shown, sent to the buyer.",
    },
    guardrails: ["Never pays an invoice on its own", "Holds any price difference over 1%", "Checks bank details against the record"],
  },
  {
    slug: "supplier-guard",
    name: "Supplier guard",
    team: "Finance",
    summary: "Holds any change to a supplier's bank details until two people agree.",
    description:
      "Supplier guard watches for requests to change where you pay a supplier, the most common way invoice fraud starts. It compares the sender with the record, holds the change and books a call back on the number you already had.",
    tools: [
      { name: "Email", permission: "read" },
      { name: "Data warehouse", permission: "read" },
      { name: "Calendars", permission: "draft" },
    ],
    signOff: "Always: two approvers and a call back.",
    medianTime: "4.1 s",
    runsPerWeek: 22,
    handsTo: ["review"],
    sample: {
      request: "Please pay our invoices to our new account from next month.",
      steps: [
        { agent: "Supplier guard", action: "Sender domain differs from the one on file", tool: "warehouse.supplier(Marlow)", seconds: 3.4 },
        { agent: "Supplier guard", action: "Held the change and drafted a call back", tool: "calendar.draft_event()", seconds: 0.7 },
      ],
      outcome: "Held for two approvers. Nothing in the record changed.",
    },
    guardrails: ["Cannot change supplier records", "Calls only numbers already on file", "Reports suspected fraud to finance"],
  },
  {
    slug: "stock-watch",
    name: "Stock watch",
    team: "Operations",
    summary: "Spots items running low and drafts the reorder before the shelf is empty.",
    description:
      "Stock watch reads sales and stock levels every hour, predicts which items will run out within your lead time, and drafts purchase orders for a buyer to approve in one click.",
    tools: [
      { name: "Data warehouse", permission: "read" },
      { name: "Spreadsheets", permission: "draft" },
      { name: "Team chat", permission: "draft" },
    ],
    signOff: "Every purchase order needs a buyer.",
    medianTime: "3.0 s",
    runsPerWeek: 168,
    handsTo: [],
    sample: {
      request: "Hourly check, warehouse 2.",
      steps: [
        { agent: "Stock watch", action: "Linen throw, oat: 41 left, 9 days of cover", tool: "warehouse.stock(W2)", seconds: 2.2 },
        { agent: "Stock watch", action: "Drafted a reorder of 300 from the usual supplier", tool: "sheet.draft_po()", seconds: 0.8 },
      ],
      outcome: "Draft order posted to the buyers' channel for approval.",
    },
    guardrails: ["Drafts orders, never places them", "Uses only approved suppliers", "Quiet outside working hours"],
  },
  {
    slug: "shift-swaps",
    name: "Shift swaps",
    team: "Operations",
    summary: "Finds cover when someone swaps a shift, and checks the rota rules first.",
    description:
      "Shift swaps reads swap requests from team chat, finds colleagues with the right training who are free and under their hours, and proposes a swap for the manager to approve.",
    tools: [
      { name: "Team chat", permission: "draft" },
      { name: "Calendars", permission: "read" },
      { name: "Spreadsheets", permission: "read" },
    ],
    signOff: "The shift manager approves each swap.",
    medianTime: "1.9 s",
    runsPerWeek: 96,
    handsTo: [],
    sample: {
      request: "Can anyone take my Saturday early shift at the Leeds site?",
      steps: [
        { agent: "Shift swaps", action: "Three people trained and free; one under their weekly hours", tool: "calendar.free(Sat 06:00)", seconds: 1.4 },
        { agent: "Shift swaps", action: "Proposed a swap with Jordan, who agreed in chat", tool: "chat.draft_message()", seconds: 0.5 },
      ],
      outcome: "Swap sent to the shift manager to approve.",
    },
    guardrails: ["Respects rest-time rules", "Never changes the rota itself", "Asks before messaging anyone off shift"],
  },
  {
    slug: "lead-research",
    name: "Lead research",
    team: "Sales",
    summary: "Writes a one-page brief on each new lead before the first call.",
    description:
      "Lead research reads a new sign-up's company site and public filings, checks your CRM for past contact, and writes a short brief with three questions worth asking. It never contacts the lead.",
    tools: [
      { name: "CRM", permission: "draft" },
      { name: "Any HTTP API", permission: "read" },
    ],
    signOff: "Never: briefs are notes, nothing is sent.",
    medianTime: "6.2 s",
    runsPerWeek: 210,
    handsTo: [],
    sample: {
      request: "New sign-up from Kestrel Mobility.",
      steps: [
        { agent: "Lead research", action: "Read the company site and last annual report", tool: "http.get(kestrel.example)", seconds: 4.1 },
        { agent: "Lead research", action: "No past contact; wrote a brief with three questions", tool: "crm.draft_note()", seconds: 2.1 },
      ],
      outcome: "Brief attached to the lead for tomorrow's call.",
    },
    guardrails: ["Public sources only", "Never emails or calls a lead", "Marks every claim with its source"],
  },
  {
    slug: "on-call-notes",
    name: "On-call notes",
    team: "Engineering",
    summary: "Turns a night of alerts into a short hand-over for the morning.",
    description:
      "On-call notes reads the night's alerts and chat threads, groups them by cause, and writes a hand-over: what broke, what was done, what is still open and who to ask.",
    tools: [
      { name: "Ticketing", permission: "draft" },
      { name: "Team chat", permission: "read" },
      { name: "MCP servers", permission: "read" },
    ],
    signOff: "Never: the note is a draft for the incoming engineer.",
    medianTime: "5.4 s",
    runsPerWeek: 7,
    handsTo: [],
    sample: {
      request: "Night of 21 October, 14 alerts.",
      steps: [
        { agent: "On-call notes", action: "Grouped 14 alerts into 2 causes", tool: "alerts.list(night)", seconds: 3.0 },
        { agent: "On-call notes", action: "Wrote the hand-over with 1 open ticket", tool: "tickets.draft()", seconds: 2.4 },
      ],
      outcome: "Hand-over pinned in the team channel at 08:00.",
    },
    guardrails: ["Read only on production tools", "Links every claim to its alert", "Never pages anyone"],
  },
];

/* Auth, errors, footer ------------------------------------------------------------------ */

export const auth = {
  title: "Sign in to Weft",
  lead: "Your crews, their threads and anything waiting for your sign-off.",
  email: "Work email",
  password: "Password",
  submit: "Sign in",
  sso: "Continue with single sign-on",
  forgot: "Forgot your password?",
  newHere: "New to Weft?",
  newLink: { label: "Start a crew, free", href: "/sign-in" },
  errors: {
    email: "Enter your work email, like name@company.com.",
    password: "Enter your password.",
    service: "This template is not connected to a sign-in service yet. Wire it up in src/components/auth/sign-in-form.tsx.",
  },
  panel: {
    title: "Waiting for you",
    items: [
      { title: "Refund $84.00 to card ending 4417", meta: "Billing, passed by Review" },
      { title: "Purchase order: linen throw, oat, 300", meta: "Stock watch" },
      { title: "Hold change: Marlow Fabrics bank details", meta: "Supplier guard, needs 2 approvers" },
    ],
  },
};

export const notFound = {
  title: "This thread goes nowhere",
  lead: "The page you asked for is not here. It may have moved, or the link may be missing a letter.",
  home: { label: "Back to the start", href: "/" },
  agents: { label: "Browse agents", href: "/agents" },
};

export const errorPage = {
  title: "Something broke on our side",
  lead: "The page did not load. Try again; if it keeps happening, write to us and we will look.",
  retry: "Try again",
};

export const footer = {
  blurb: "A crew of AI agents for support, finance and operations, with a person on every decision that matters.",
  columns: list<{ title: string; links: Link[] }>([
    {
      title: "Product",
      links: [
        { label: "How it works", href: "/#how" },
        { label: "Agents", href: "/agents" },
        { label: "Guardrails", href: "/#guardrails" },
        { label: "Pricing", href: "/pricing" },
      ],
    },
    {
      title: "Agents",
      links: [
        { label: "Intake", href: "/agents/intake" },
        { label: "Billing", href: "/agents/refunds" },
        { label: "Supplier guard", href: "/agents/supplier-guard" },
        { label: "Stock watch", href: "/agents/stock-watch" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Contact", href: "mailto:hello@weft.example.com" },
        { label: "Sign in", href: "/sign-in" },
      ],
    },
  ]),
};

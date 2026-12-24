/*
  Every word, figure, price and link on the site and in the app shell lives here.

  SAMPLE CONTENT. Harbor is an invented product. Every company, person, quote, figure, order and
  price below is sample content written for this template; replace it before you publish.
*/
import type {
  CompareGroup,
  Exception,
  Faq,
  Feature,
  Lane,
  Link,
  Member,
  Order,
  Plan,
  Quote,
  Stat,
  Step,
} from "./types";
import floorAisle from "@/media/floor-aisle.webp";
import dockAerial from "@/media/dock-aerial.webp";

export const site = {
  name: "Harbor",
  title: "Harbor: order operations for wholesale and fulfilment teams",
  description:
    "Harbor puts every order, pick, pack and dispatch across your warehouses in one live queue, so the floor sees what has to leave today. Sample product.",
  url: "https://harbor.example.com",
  locale: "en_GB",
  currency: "USD",
  sampleNote: "Harbor is a sample product. Names, figures, quotes and prices on this site are sample content.",
};

export const nav: Link[] = [
  { label: "Product", href: "/#product" },
  { label: "How it works", href: "/#how" },
  { label: "Customers", href: "/#customers" },
  { label: "Pricing", href: "/pricing" },
];

export const headerActions = {
  signIn: { label: "Sign in", href: "/sign-in" },
  primary: { label: "Open the demo app", href: "/app" },
};

export const hero = {
  title: "Run the whole floor from one queue.",
  lead: "Harbor puts every order, pick, pack and dispatch across your warehouses in one live queue, so the team sees what has to leave today and nothing waits in an inbox.",
  primary: { label: "Start a 14 day trial", href: "/sign-in" },
  secondary: { label: "Open the demo app", href: "/app" },
  note: "No card needed. Set up in an afternoon.",
  /** Proof directly under the buttons (sample figures). */
  proof: [
    { value: "312", label: "warehouses run their floor on Harbor" },
    { value: "4.8 of 5", label: "from 190 operator reviews" },
  ],
  proofNote: "Sample figures",
  /** Two pieces of the real app that sit over the ribbons. */
  cards: {
    cutoff: { title: "Next cut-off", carrier: "Express", time: "16:00", left: 18, total: 64, unit: "to go" },
    exception: { order: "HB-20418", title: "Short pick: 4 of 12 units found", owner: "Tomas R.", age: "6 min" },
  },
  sceneLabel:
    "Five wide ribbons drift slowly across the frame, like orders moving along lanes on a warehouse floor, with the live count at each stage beneath them.",
};

/** The live lane counts pinned under the hero ribbons and used again in the app. */
export const lanes: Lane[] = [
  { stage: "received", label: "Received", count: 412, delta: "+38", trend: [22, 30, 41, 38, 52, 47, 61] },
  { stage: "picking", label: "Picking", count: 268, delta: "+12", trend: [31, 28, 35, 40, 37, 44, 46] },
  { stage: "packed", label: "Packed", count: 191, delta: "-6", trend: [40, 44, 39, 42, 36, 37, 34] },
  { stage: "dispatched", label: "Dispatched", count: 1084, delta: "+140", trend: [12, 25, 34, 48, 63, 79, 96] },
];

export const proof = {
  title: "Sample figures from teams on Harbor for a year",
  stats: [
    { value: "38%", label: "fewer late dispatches in the first quarter" },
    { value: "11 min", label: "from order received to first pick, on average" },
    { value: "2.4M", label: "orders moved through Harbor every month" },
  ] satisfies Stat[],
};

export const customers = {
  label: "Sample customers",
  names: ["Kestrel Wholesale", "Tallow & Pine", "Brightwater Goods", "Ostrava Parts", "Morrow Foods", "Linden Cycle Co."],
};

export const product = {
  title: "One screen the whole floor agrees on.",
  lead: "Every channel lands in the same queue, sorted by the carrier cut-off it has to make. Supervisors move work between lanes; pickers see only their next wave.",
  tabs: [
    { id: "overview", label: "Overview", caption: "Lane counts, throughput by hour and the exceptions that need a person." },
    { id: "orders", label: "Orders", caption: "Every order from every channel, sorted by the cut-off it has to make." },
    { id: "exceptions", label: "Exceptions", caption: "Held orders find an owner and a reason, and leave the queue only when solved." },
  ],
};

export const features = {
  title: "Built for the hour before the trucks leave.",
  items: [
    { id: "queue", title: "One queue for every channel", body: "Storefront, wholesale portal, EDI and phone orders arrive in one list, de-duplicated and stamped with their cut-off." },
    { id: "cutoff", title: "Cut-offs that count down", body: "Each carrier's last collection drives the order of work. Harbor flags the orders that will miss it while there is still time." },
    { id: "waves", title: "Waves by route, not by luck", body: "Group picks by aisle and by van run. Pickers get a short list on a handheld; supervisors see every wave move.", detail: ["W-118", "Aisles 4 to 9", "Van run 3"] },
    { id: "exceptions", title: "Exceptions with an owner", body: "Short picks, damaged stock and address problems become a held order with a named owner and a reason.", detail: ["3 held", "0 without an owner"] },
    { id: "channels", title: "Connects to what you run", body: "Your ERP, storefront, carriers and accounting, through ready connectors or a plain REST API and webhooks.", detail: ["ERP", "Carriers", "Webhooks"] },
    { id: "keys", title: "Fast from the keyboard", body: "Search, assign, hold and release without the mouse. Every action has a shortcut, listed in one place.", detail: ["H hold", "R release", "A assign"] },
  ] satisfies Feature[],
};

export const how = {
  title: "Live in a week, not a quarter.",
  lead: "Most single-site teams connect their channels on day one and run the floor from Harbor by the end of the week.",
  steps: [
    { title: "Connect your channels", body: "Point Harbor at your storefront, ERP and EDI feed. Orders from the last thirty days come across so the queue starts full." },
    { title: "Set cut-offs and lanes", body: "Add each carrier's collection time and each site's stages. Harbor orders the work from those, and you can change them any day." },
    { title: "Run the floor", body: "Supervisors work from the overview, pickers from a handheld, and the office sees exactly where any order is without asking." },
  ] satisfies Step[],
};

export const integrations = {
  title: "Works with the systems you already have",
  lead: "Ready connectors for the common tools in each group, and a REST API with webhooks for the rest.",
  groups: [
    { name: "Order sources", items: ["Storefronts", "Wholesale portals", "EDI (X12 and EDIFACT)", "Marketplaces", "CSV import"] },
    { name: "Fulfilment", items: ["Carriers and label printing", "Handheld scanners", "Pick-to-light", "Scales"] },
    { name: "Back office", items: ["ERP", "Accounting", "Inventory", "Data warehouse exports"] },
  ],
};

export const testimonial: Quote = {
  text: "We used to run the afternoon from three spreadsheets and a shared inbox. Now the whole floor looks at one screen, and the trucks leave on time.",
  name: "Ines Halvorsen",
  role: "Head of Operations",
  company: "Kestrel Wholesale (sample)",
};

export const quotes: Quote[] = [
  { text: "Held orders used to sit until someone noticed. Now they have an owner within minutes.", name: "Tomas Reyes", role: "Shift supervisor", company: "Ostrava Parts (sample)" },
  { text: "The cut-off countdown changed how the team plans the last two hours of the day.", name: "Priya Natarajan", role: "Warehouse manager", company: "Morrow Foods (sample)" },
  { text: "Four channels, one list. Phone orders stopped getting lost between the office and the dock.", name: "Mara Lindqvist", role: "Customer service lead", company: "Linden Cycle Co. (sample)" },
  { text: "Pickers get a short list on the handheld, and nobody walks the same aisle twice in a wave.", name: "Dev Okafor", role: "Site lead", company: "Brightwater Goods (sample)" },
];

/** The quote deck under the featured quote. */
export const quoteDeck = {
  title: "More from the floor",
  lead: "Sample quotes from operations teams. The deck turns on its own; pause it, or step through.",
  label: "Customer quotes, sample",
  previous: "Previous quote",
  next: "Next quote",
  pause: "Pause",
  play: "Play",
};

/**
 * Photos (Pixabay Content License, demo content: see IMAGES.md and NOTICE.md). Graded to the
 * palette and cropped; replace them with your own.
 */
export const media = {
  aisle: { src: floorAisle, alt: "A pallet truck moving fast past full racking in a warehouse aisle." },
  aerial: { src: dockAerial, alt: "A distribution centre seen from above: trailers parked at angles in their bays, lanes marked on the yard." },
};

export const plans: Plan[] = [
  {
    id: "dock",
    name: "Dock",
    blurb: "One site getting off spreadsheets.",
    monthly: 290,
    yearly: 245,
    unit: "per site, per month",
    cta: { label: "Start a trial", href: "/sign-in" },
    includes: ["Up to 3,000 orders a month", "Two order channels", "Cut-off queue and lanes", "Email support"],
  },
  {
    id: "quay",
    name: "Quay",
    blurb: "Teams running several channels and carriers.",
    monthly: 790,
    yearly: 670,
    unit: "per site, per month",
    cta: { label: "Start a trial", href: "/sign-in" },
    featured: true,
    includes: ["Up to 25,000 orders a month", "Unlimited channels", "Waves by route", "Exceptions with owners", "Handheld app", "Priority support"],
  },
  {
    id: "fleet",
    name: "Fleet",
    blurb: "Networks of sites with their own rules.",
    monthly: null,
    yearly: null,
    unit: "priced per network",
    cta: { label: "Talk to us", href: "mailto:sales@harbor.example.com" },
    includes: ["Unlimited orders", "Multi-site routing", "SSO and audit log", "Dedicated onboarding", "99.95% uptime agreement"],
  },
];

export const pricing = {
  title: "Priced per site, not per person.",
  lead: "Add the whole floor at no extra cost. Every plan starts with a 14 day trial on your own orders.",
  monthlyLabel: "Monthly",
  yearlyLabel: "Yearly",
  yearlyNote: "Two months free",
  customPrice: "Custom",
  featuredLabel: "Most teams",
  compareTitle: "Compare plans",
  compare: [
    {
      title: "Queue",
      rows: [
        { label: "Orders a month", values: ["3,000", "25,000", "Unlimited"] },
        { label: "Order channels", values: ["2", "Unlimited", "Unlimited"] },
        { label: "Carrier cut-offs", values: [true, true, true] },
        { label: "Waves by route", values: [false, true, true] },
      ],
    },
    {
      title: "Floor",
      rows: [
        { label: "Seats", values: ["Unlimited", "Unlimited", "Unlimited"] },
        { label: "Handheld app", values: [false, true, true] },
        { label: "Exceptions with owners", values: [false, true, true] },
        { label: "Multi-site routing", values: [false, false, true] },
      ],
    },
    {
      title: "Admin",
      rows: [
        { label: "REST API and webhooks", values: [true, true, true] },
        { label: "SSO (SAML)", values: [false, false, true] },
        { label: "Audit log", values: [false, "90 days", "Unlimited"] },
        { label: "Support", values: ["Email", "Priority", "Named manager"] },
      ],
    },
  ] satisfies CompareGroup[],
};

export const faqs: Faq[] = [
  { q: "Do we need new hardware?", a: "No. Harbor runs in a browser on any screen, and the handheld app runs on the Android scanners most warehouses already have." },
  { q: "How long does setup take?", a: "Most single-site teams connect their channels and set cut-offs in an afternoon, then run Harbor alongside their old process for a week." },
  { q: "What happens to orders already in our ERP?", a: "Harbor reads them, it does not replace your ERP. Stock and invoicing stay where they are; Harbor runs the work between order and dispatch." },
  { q: "Is our data safe?", a: "Data is encrypted in transit and at rest, hosted in the region you choose, and never used for anything but running your queue." },
  { q: "Can we cancel?", a: "Yes, at any time. Monthly plans stop at the end of the month; yearly plans are refunded for the months you have not used." },
];

export const cta = {
  title: "See your own orders in Harbor this week.",
  lead: "Start a trial on your real channels, or open the demo app and click around with sample data.",
  primary: { label: "Start a 14 day trial", href: "/sign-in" },
  secondary: { label: "Open the demo app", href: "/app" },
};

export const footer = {
  blurb: "Order operations for wholesale and fulfilment teams.",
  columns: [
    { title: "Product", links: [{ label: "Overview", href: "/#product" }, { label: "Pricing", href: "/pricing" }, { label: "Demo app", href: "/app" }] },
    { title: "Company", links: [{ label: "Customers", href: "/#customers" }, { label: "Contact", href: "mailto:hello@harbor.example.com" }] },
    { title: "Account", links: [{ label: "Sign in", href: "/sign-in" }, { label: "Settings", href: "/app/settings" }] },
  ],
  legal: "Sample site built with a Cardzo template.",
};

export const signIn = {
  title: "Sign in to Harbor",
  lead: "Use your work email. We will send a one-time code.",
  emailLabel: "Work email",
  emailPlaceholder: "you@company.com",
  passwordLabel: "Password",
  submit: "Sign in",
  pending: "Signing in",
  errors: {
    email: "Enter a work email, like name@company.com.",
    password: "Enter your password (at least 8 characters).",
    server: "This template is not connected to an account service yet. Open the demo app instead.",
  },
  demo: { label: "Open the demo app", href: "/app" },
  aside: "Harbor keeps the floor moving: 1,084 orders dispatched so far today across three sample sites.",
};

export const notFound = {
  code: "404",
  title: "This order is not on the floor.",
  lead: "The page you asked for has moved or never existed. Check the address, or head back to the queue.",
  primary: { label: "Back to the home page", href: "/" },
  secondary: { label: "Open the demo app", href: "/app" },
};

export const errorPage = {
  title: "Something stopped the line.",
  lead: "The page failed to load. Try again, and if it keeps happening, tell us what you were doing.",
  retry: "Try again",
  home: { label: "Back to the home page", href: "/" },
};

/* ---------------------------------------------------------------------------------------------
   App shell (sample data). The demo app at /app reads everything below.
--------------------------------------------------------------------------------------------- */

export const app = {
  workspace: "Kestrel Wholesale (sample)",
  sites: ["All sites", "North DC", "Harbourside", "East Yard"],
  user: { name: "Ines Halvorsen", initials: "IH", role: "Owner" },
  nav: [
    { label: "Overview", href: "/app" },
    { label: "Orders", href: "/app/orders" },
    { label: "Settings", href: "/app/settings" },
  ] as const,
  backToSite: { label: "Back to site", href: "/" },
  searchPlaceholder: "Search orders, customers",
  sampleBanner: "Demo workspace with sample data. Nothing here is saved.",
  overview: {
    title: "Overview",
    date: "Thursday, sample day",
    throughputTitle: "Dispatched by hour",
    throughputNote: "Today against the same day last week",
    /** Orders dispatched per hour from 06:00 to 17:00, today and last week. */
    throughput: [
      { hour: "06", today: 42, last: 38 },
      { hour: "07", today: 88, last: 71 },
      { hour: "08", today: 121, last: 104 },
      { hour: "09", today: 134, last: 128 },
      { hour: "10", today: 118, last: 122 },
      { hour: "11", today: 142, last: 119 },
      { hour: "12", today: 96, last: 101 },
      { hour: "13", today: 128, last: 110 },
      { hour: "14", today: 151, last: 133 },
      { hour: "15", today: 64, last: 140 },
      { hour: "16", today: 0, last: 92 },
      { hour: "17", today: 0, last: 41 },
    ],
    onTimeTitle: "On time today",
    onTime: { value: 96, note: "of orders made their cut-off", target: "Target 95%" },
    peakLabel: "Peak",
    cutoffTitle: "Next cut-offs",
    cutoffs: [
      { carrier: "Ground", time: "15:30", left: 46, total: 120 },
      { carrier: "Express", time: "16:00", left: 18, total: 64 },
      { carrier: "Freight", time: "17:00", left: 7, total: 22 },
    ],
    exceptionsTitle: "Needs a person",
  },
  orders: {
    title: "Orders",
    filters: ["All", "Received", "Picking", "Packed", "Held", "Dispatched"],
    columns: { id: "Order", customer: "Customer", channel: "Channel", lines: "Lines", stage: "Stage", cutoff: "Cut-off", value: "Value" },
    states: { label: "Preview state", data: "Data", loading: "Loading", empty: "Empty", error: "Error" },
    empty: { title: "No orders match", body: "Nothing in this view right now. Clear the search or pick another stage.", action: "Clear filters" },
    error: { title: "Orders did not load", body: "Harbor could not reach the order service. Your data is safe; try again in a moment.", action: "Try again" },
    count: (n: number) => `${n} ${n === 1 ? "order" : "orders"}`,
  },
  order: {
    back: "All orders",
    timeline: "Timeline",
    details: "Details",
    actions: { hold: "Hold order", release: "Release", assign: "Assign wave" },
    labels: { customer: "Customer", channel: "Channel", site: "Site", carrier: "Carrier", cutoff: "Cut-off", lines: "Lines", units: "Units", value: "Value" },
  },
  settings: {
    title: "Settings",
    workspaceTitle: "Workspace",
    workspaceLabel: "Workspace name",
    cutoffLabel: "Default carrier cut-off",
    cutoffHint: "Orders after this time roll to the next working day.",
    timezoneLabel: "Time zone",
    timezones: ["Europe/London", "Europe/Amsterdam", "America/Chicago", "Asia/Singapore"],
    notifyTitle: "Notifications",
    notify: [
      { id: "late", label: "An order will miss its cut-off", hint: "Sent to the site supervisor 30 minutes before." },
      { id: "held", label: "An order is held for more than 15 minutes", hint: "Sent to the exception owner." },
      { id: "daily", label: "Daily summary at close", hint: "Dispatched, held and late counts by site." },
    ],
    teamTitle: "Team",
    invite: "Invite",
    inviteLabel: "Email to invite",
    save: "Save changes",
    saving: "Saving",
    saved: "Saved. This demo keeps nothing after you leave.",
    nameError: "Give the workspace a name.",
    emailError: "Enter an email address, like name@company.com.",
  },
};

export const stageLabels = {
  received: "Received",
  picking: "Picking",
  packed: "Packed",
  dispatched: "Dispatched",
  held: "Held",
} as const;

export const exceptions: Exception[] = [
  { order: "HB-20418", title: "Short pick: 4 of 12 units found", owner: "Tomas R.", age: "6 min" },
  { order: "HB-20407", title: "Address failed carrier check", owner: "Unassigned", age: "14 min" },
  { order: "HB-20391", title: "Pallet damaged at packing", owner: "Priya N.", age: "22 min" },
];

const ev = (at: string, stage: Order["stage"], text: string, by: string) => ({ at, stage, text, by });

export const orders: Order[] = [
  {
    id: "HB-20431", customer: "Brightwater Goods", channel: "Wholesale portal", site: "North DC", lines: 14, units: 96,
    stage: "picking", cutoff: "15:30", carrier: "Ground", value: 4820, priority: true,
    events: [ev("13:02", "received", "Order received from the wholesale portal", "System"), ev("13:09", "picking", "Added to wave W-118, aisle 4 to 9", "Tomas R.")],
  },
  {
    id: "HB-20428", customer: "Linden Cycle Co.", channel: "Storefront", site: "Harbourside", lines: 3, units: 3,
    stage: "packed", cutoff: "16:00", carrier: "Express", value: 612,
    events: [ev("12:40", "received", "Order received from the storefront", "System"), ev("12:51", "picking", "Picked in wave W-116", "Asha K."), ev("13:20", "packed", "Packed, 1 parcel, 4.2 kg", "Asha K.")],
  },
  {
    id: "HB-20425", customer: "Morrow Foods", channel: "EDI", site: "East Yard", lines: 22, units: 340,
    stage: "received", cutoff: "17:00", carrier: "Freight", value: 9310,
    events: [ev("13:31", "received", "Order received by EDI (850)", "System")],
  },
  {
    id: "HB-20418", customer: "Ostrava Parts", channel: "Wholesale portal", site: "North DC", lines: 6, units: 12,
    stage: "held", cutoff: "15:30", carrier: "Ground", value: 1475, issue: "Short pick: 4 of 12 units found",
    events: [ev("12:15", "received", "Order received from the wholesale portal", "System"), ev("12:30", "picking", "Added to wave W-114", "Tomas R."), ev("13:24", "held", "Held: short pick, 4 of 12 units found in bin C-14", "Tomas R.")],
  },
  {
    id: "HB-20416", customer: "Tallow & Pine", channel: "Marketplace", site: "Harbourside", lines: 2, units: 2,
    stage: "dispatched", cutoff: "14:00", carrier: "Express", value: 188,
    events: [ev("10:02", "received", "Order received from the marketplace", "System"), ev("10:20", "picking", "Picked in wave W-109", "Asha K."), ev("10:41", "packed", "Packed, 1 parcel", "Asha K."), ev("13:55", "dispatched", "Collected by Express, 1 parcel", "Dock 2")],
  },
  {
    id: "HB-20412", customer: "Kestrel Wholesale", channel: "Phone", site: "North DC", lines: 9, units: 54,
    stage: "picking", cutoff: "15:30", carrier: "Ground", value: 2260,
    events: [ev("11:48", "received", "Order taken by phone", "Mara L."), ev("12:05", "picking", "Added to wave W-113", "Tomas R.")],
  },
  {
    id: "HB-20407", customer: "Brightwater Goods", channel: "Storefront", site: "East Yard", lines: 4, units: 7,
    stage: "held", cutoff: "16:00", carrier: "Express", value: 734, issue: "Address failed carrier check",
    events: [ev("11:30", "received", "Order received from the storefront", "System"), ev("11:44", "held", "Held: postcode does not match the street", "System")],
  },
  {
    id: "HB-20403", customer: "Morrow Foods", channel: "EDI", site: "East Yard", lines: 31, units: 512,
    stage: "packed", cutoff: "17:00", carrier: "Freight", value: 12840, priority: true,
    events: [ev("09:10", "received", "Order received by EDI (850)", "System"), ev("09:40", "picking", "Added to wave W-104", "Dev P."), ev("12:58", "packed", "Packed on 3 pallets", "Dev P.")],
  },
  {
    id: "HB-20399", customer: "Linden Cycle Co.", channel: "Wholesale portal", site: "Harbourside", lines: 11, units: 38,
    stage: "dispatched", cutoff: "12:00", carrier: "Ground", value: 3105,
    events: [ev("08:20", "received", "Order received from the wholesale portal", "System"), ev("08:41", "picking", "Picked in wave W-101", "Asha K."), ev("09:30", "packed", "Packed, 3 parcels", "Asha K."), ev("11:52", "dispatched", "Collected by Ground, 3 parcels", "Dock 1")],
  },
  {
    id: "HB-20391", customer: "Ostrava Parts", channel: "EDI", site: "North DC", lines: 8, units: 120,
    stage: "held", cutoff: "17:00", carrier: "Freight", value: 5480, issue: "Pallet damaged at packing",
    events: [ev("08:02", "received", "Order received by EDI (850)", "System"), ev("08:30", "picking", "Added to wave W-100", "Tomas R."), ev("13:12", "held", "Held: pallet 2 of 2 damaged at packing", "Priya N.")],
  },
  {
    id: "HB-20388", customer: "Tallow & Pine", channel: "Storefront", site: "Harbourside", lines: 1, units: 1,
    stage: "received", cutoff: "16:00", carrier: "Express", value: 96,
    events: [ev("13:36", "received", "Order received from the storefront", "System")],
  },
  {
    id: "HB-20384", customer: "Kestrel Wholesale", channel: "Wholesale portal", site: "North DC", lines: 17, units: 210,
    stage: "dispatched", cutoff: "12:00", carrier: "Freight", value: 7720,
    events: [ev("07:15", "received", "Order received from the wholesale portal", "System"), ev("07:40", "picking", "Picked in wave W-098", "Dev P."), ev("10:05", "packed", "Packed on 2 pallets", "Dev P."), ev("11:58", "dispatched", "Collected by Freight", "Dock 3")],
  },
];

export const members: Member[] = [
  { name: "Ines Halvorsen", email: "ines@kestrel.example", role: "Owner", site: "All sites" },
  { name: "Tomas Reyes", email: "tomas@kestrel.example", role: "Supervisor", site: "North DC" },
  { name: "Priya Natarajan", email: "priya@kestrel.example", role: "Supervisor", site: "East Yard" },
  { name: "Asha Kowalczyk", email: "asha@kestrel.example", role: "Picker", site: "Harbourside" },
  { name: "Dev Patel", email: "dev@kestrel.example", role: "Picker", site: "East Yard" },
];

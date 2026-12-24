/*
  site.ts: every word, number and link on the site lives here. Edit this file to make the
  template yours; the components only lay it out.

  The sample business is "Sorrel", a fictional business account for freelancers and small
  studios. It is not a bank and none of its figures, prices, partners or customers are real.
  Everything marked SAMPLE must be replaced (and checked by a lawyer for a regulated product)
  before launch. Set showSampleNotes to false once nothing is sample any more.
*/

export type NavLink = { label: string; href: string };
export type FaqItem = { q: string; a: string };
export type Plan = {
  id: string;
  name: string;
  forWho: string;
  monthly: number;
  yearly: number; // price per month when billed yearly
  cta: string;
  featured?: boolean;
  points: string[];
};
export type Txn = {
  id: string;
  who: string;
  what: string;
  date: string;
  amount: number; // positive = money in
  status: "settled" | "pending" | "split";
  pot?: "tax" | "bills" | "pay";
};
export type Invoice = {
  id: string;
  client: string;
  sent: string;
  due: string;
  amount: number;
  status: "paid" | "due" | "late" | "draft";
};

export const site = {
  name: "Sorrel",
  company: "Sorrel Money (sample)",
  url: "https://sorrel.example.com",
  title: "Sorrel: business banking that sorts every payment",
  description:
    "A business account for people who work for themselves. Every payment is split into tax, bills and your own pay the moment it lands.",
  showSampleNotes: true,
  currency: "USD",
  locale: "en-US",

  nav: [
    { label: "Product", href: "/product" },
    { label: "Pricing", href: "/pricing" },
    { label: "Security", href: "/security" },
  ] as NavLink[],
  navAction: { label: "Open an account", href: "/open-account" },

  hero: {
    titleLines: ["Paid once.", "Sorted", "three ways."],
    intro:
      "Sorrel is a business account for people who work for themselves. Every invoice that lands is split into tax, bills and your own pay before you can spend it twice.",
    primary: { label: "Open an account", href: "/open-account" },
    secondary: { label: "Try the split", href: "#split" },
    reassurance: "Free on Solo. Ten minutes to open. No card needed to look around.",
    // SAMPLE proof under the buttons. Use only real, sourced figures on a live site.
    proof: [
      { value: "4.8", label: "out of 5 from 2,140 reviews (sample)" },
      { value: "10 min", label: "to open, free on Solo" },
    ],
    // The payment card over the glass: one invoice landing and splitting into the pots.
    payment: {
      from: "Harbour & Finch",
      ref: "Invoice 0142",
      when: "Today, 09:41",
      amount: 4800,
      done: "Split three ways",
    },
    sceneLabel:
      "A glass lens slowly turning in front of three coloured bands: the tax, bills and pay pots that every payment is split into.",
    legend: [
      { pot: "tax", label: "Tax pot", share: 25 },
      { pot: "bills", label: "Bills", share: 30 },
      { pot: "pay", label: "Your pay", share: 45 },
    ] as { pot: "tax" | "bills" | "pay"; label: string; share: number }[],
  },

  // SAMPLE figures. Only show real, sourced numbers on a live site.
  stats: [
    { value: "1", suffix: " day", label: "from a client paying to the money sitting in your pots" },
    { value: "3", suffix: " pots", label: "set up for you on day one, renamed and resized any time" },
    { value: "0", prefix: "$", suffix: "", label: "monthly fee on Solo, for as long as you stay on it" },
  ],

  audience: {
    title: "Built for one person. Ready for five.",
    lead: "The same account whether you work alone at a wheel or run a small studio with a payroll.",
    groups: [
      {
        id: "solo",
        title: "Working alone",
        body: "One account, three pots and invoices that chase themselves. Free for as long as it is just you.",
        plan: "Solo, free",
        image: "solo",
        alt: "Hands shaping a clay bowl on a potter's wheel.",
        figures: [
          { value: "78%", label: "set aside the right tax in their first year (sample)" },
          { value: "9 days", label: "faster to get paid with reminders on (sample)" },
        ],
      },
      {
        id: "studio",
        title: "A small studio",
        body: "Cards for each person, limits you set, approvals for big payments and your accountant on read-only.",
        plan: "Studio or Company",
        image: "studio",
        alt: "An empty woodworking studio with benches, a table saw and tools on the walls.",
        figures: [
          { value: "5", label: "team cards on Company, each with its own limit" },
          { value: "63%", label: "of studios close the month in a day (sample)" },
        ],
      },
    ],
  },

  homeSecurity: {
    title: "Held apart. Guarded twice.",
    link: "How we protect your money",
    points: [
      { title: "Held with a partner bank", body: "Your money sits with a licensed bank, not with us (sample: name yours)." },
      { title: "Two keys to move money", body: "New payees and large payments need your password and your phone." },
      { title: "Freeze in one tap", body: "A frozen card declines within seconds, from anywhere." },
    ],
  },

  // The card shuffle in the features bento: one card per pot (sample names and rules).
  deck: [
    { id: "bills", name: "Bills", rule: "Software, rent, insurance", last4: "4821", tone: "ink" },
    { id: "tax", name: "Tax", rule: "Only pays the tax office", last4: "7730", tone: "accent" },
    { id: "travel", name: "Travel", rule: "Virtual, ends after the trip", last4: "1904", tone: "field" },
    { id: "gear", name: "Gear", rule: "Limit $600 a month", last4: "5562", tone: "surface" },
  ] as { id: string; name: string; rule: string; last4: string; tone: "ink" | "accent" | "field" | "surface" }[],

  split: {
    title: "Decide once. Every payment follows.",
    lead:
      "Set how much of each payment goes to tax and to bills. The rest is your pay. Try it with an invoice of your own.",
    defaultAmount: 4800,
    defaultTax: 25,
    defaultBills: 30,
    note: "Rates here are an example, not tax advice. Ask an accountant what to set aside where you live.",
  },

  account: {
    title: "Your account on an ordinary Tuesday.",
    lead: "One balance you can spend, three pots you cannot spend by accident, and every payment labelled with where it went.",
    holder: "Juniper Studio (sample)",
    spendable: 6120.4,
    pots: [
      { id: "tax", name: "Tax pot", amount: 9340, goal: 12000, note: "Next estimate due Jan 15" },
      { id: "bills", name: "Bills", amount: 2215.5, goal: 2600, note: "Rent, software, insurance" },
      { id: "pay", name: "Your pay", amount: 3800, goal: 3800, note: "Paid to you on the 1st" },
    ],
    txns: [
      { id: "t1", who: "Harbour & Finch (sample client)", what: "Invoice 0142", date: "Today", amount: 4800, status: "split" },
      { id: "t2", who: "Northlight Coworking", what: "Desk, October", date: "Today", amount: -340, status: "pending", pot: "bills" },
      { id: "t3", who: "Quarterly estimate", what: "Moved to tax authority", date: "Mon", amount: -2900, status: "settled", pot: "tax" },
      { id: "t4", who: "Atlas Type Foundry", what: "Font licence", date: "Mon", amount: -180, status: "settled", pot: "bills" },
      { id: "t5", who: "Pay day", what: "To your personal account", date: "Oct 1", amount: -3800, status: "settled", pot: "pay" },
    ] as Txn[],
    invoices: [
      { id: "0143", client: "Coldwater Press", sent: "Oct 18", due: "Nov 17", amount: 2350, status: "due" },
      { id: "0142", client: "Harbour & Finch", sent: "Oct 2", due: "Nov 1", amount: 4800, status: "paid" },
      { id: "0139", client: "Pine Street Dental", sent: "Sep 12", due: "Oct 12", amount: 960, status: "late" },
      { id: "0144", client: "Oddfellow Records", sent: "Not sent", due: "", amount: 1200, status: "draft" },
    ] as Invoice[],
    card: {
      name: "J. Ashby",
      last4: "4821",
      pot: "Bills",
      frozen: false,
      limits: [
        { label: "Monthly limit", value: "$1,500" },
        { label: "Spent this month", value: "$862.40" },
        { label: "Online payments", value: "On" },
      ],
    },
  },

  featuresTitle: "The rest of the account, built around the split.",
  featuresLink: "See every feature",
  faqTitle: "Questions, answered plainly.",
  sampleNotes: {
    stats: "Sample figures. Show only real, sourced numbers on a live site.",
    account: "Sample account. Names, clients and figures are invented.",
    prices: "Sample prices in US dollars. Set your own in src/config/site.ts.",
  },

  features: [
    {
      id: "invoices",
      title: "Invoices that chase themselves",
      body: "Send from your account, get paid by card or transfer, and let Sorrel send the polite reminder on day three, seven and fourteen.",
      size: "wide",
    },
    {
      id: "cards",
      title: "A card for every pot",
      body: "Pay the software bills from Bills and nothing else. Freeze a card in one tap.",
      size: "tall",
    },
    {
      id: "tax",
      title: "A tax number that moves with you",
      body: "Each payment updates what you will owe, so the estimate is never a surprise in January.",
      size: "base",
    },
    {
      id: "currencies",
      title: "Clients abroad",
      body: "Get paid in euros and pounds into local details, converted at the rate you see.",
      size: "base",
    },
    {
      id: "export",
      title: "Your accountant, sorted",
      body: "Every receipt matched, every transaction tagged. Export a year in one file.",
      size: "wide",
    },
  ],

  story: {
    quote:
      "I used to open my banking app and do sums in my head. Now the number I see is the number I can spend.",
    name: "Ines Okafor",
    role: "Illustrator, sample customer",
  },

  pricing: {
    title: "Plans that grow when you do.",
    lead: "Start free. Move up when you hire, invoice more, or need a second card.",
    plans: [
      {
        id: "solo",
        name: "Solo",
        forWho: "For one person getting paid",
        monthly: 0,
        yearly: 0,
        cta: "Open a Solo account",
        points: ["Account and three pots", "One physical card, two virtual", "Ten invoices a month", "Local transfers free"],
      },
      {
        id: "studio",
        name: "Studio",
        forWho: "For full-time freelancers",
        monthly: 12,
        yearly: 10,
        cta: "Start Studio",
        featured: true,
        points: [
          "Everything in Solo",
          "Unlimited pots and invoices",
          "Automatic reminders",
          "Euro and pound details",
          "Accountant access",
        ],
      },
      {
        id: "company",
        name: "Company",
        forWho: "For small teams with payroll",
        monthly: 29,
        yearly: 24,
        cta: "Start Company",
        points: ["Everything in Studio", "Five team cards", "Spending limits per person", "Approval for payments", "Priority support"],
      },
    ] as Plan[],
    compare: {
      columns: ["Solo", "Studio", "Company"],
      rows: [
        { label: "Pots", values: ["3", "Unlimited", "Unlimited"] },
        { label: "Invoices each month", values: ["10", "Unlimited", "Unlimited"] },
        { label: "Physical cards", values: ["1", "2", "5"] },
        { label: "Virtual cards", values: ["2", "10", "Unlimited"] },
        { label: "Automatic reminders", values: ["No", "Yes", "Yes"] },
        { label: "Euro and pound details", values: ["No", "Yes", "Yes"] },
        { label: "Accountant access", values: ["No", "Yes", "Yes"] },
        { label: "Payment approvals", values: ["No", "No", "Yes"] },
      ],
    },
    compareTitle: "Plan by plan.",
    feesTitle: "Fees, all of them.",
    feesLead: "The same on every plan. No fee for receiving money, ever.",
    faqTitle: "About billing.",
    fees: [
      { label: "Local transfers in and out", value: "Free" },
      { label: "International transfers", value: "0.4% plus $1" },
      { label: "Card payments abroad", value: "Free up to $1,000 a month, then 1%" },
      { label: "Cash withdrawals", value: "Two free a month, then $1.50" },
      { label: "Replacement card", value: "$5" },
    ],
    faq: [
      { q: "Can I change plan later?", a: "Yes, any day. Moving up starts at once; moving down starts at your next billing date." },
      { q: "What happens if I go over ten invoices on Solo?", a: "Nothing breaks. We ask you to move to Studio before you send the eleventh." },
      { q: "Is there a contract?", a: "No. Monthly plans end when you say. Yearly plans are paid up front and refunded pro rata in the first 30 days." },
    ] as FaqItem[],
  },

  faq: [
    {
      q: "Is Sorrel a bank?",
      a: "In this template, Sorrel is a fictional company. A real product like it usually holds money with a licensed partner bank and says so here, with the protection that applies.",
    },
    {
      q: "Can I move money out of a pot?",
      a: "Yes. Pots are locked against card spending, not against you. Moving money out takes two taps and a confirmation.",
    },
    {
      q: "How long does opening an account take?",
      a: "About ten minutes with a photo ID. Most accounts are open the same day.",
    },
    {
      q: "Does the split work on every payment?",
      a: "On payments in. You choose which payers are split, and anything you mark as a refund or a transfer from yourself is left alone.",
    },
    {
      q: "Can my accountant see my account?",
      a: "On Studio and Company, invite them with read-only access. They can export, but never move money.",
    },
  ] as FaqItem[],

  closing: {
    title: "Your next invoice could already be sorted.",
    lead: "Open an account in about ten minutes. The first split happens on the first payment.",
    cta: { label: "Open an account", href: "/open-account" },
  },

  product: {
    title: "Everything a one-person business needs from a bank.",
    lead: "And nothing that assumes you have a finance team.",
    sections: [
      {
        id: "pots",
        kicker: "Pots",
        title: "Money with a job, kept apart.",
        body: "Tax, bills and your pay are separate balances inside one account. Card spending only comes from the spendable balance, so the tax money stays where you put it.",
        points: ["Rename, add or close pots any time", "Set a goal and see how far along you are", "Pots earn the same interest as your balance (sample)"],
      },
      {
        id: "invoices",
        kicker: "Invoices",
        title: "Send, get paid, stop chasing.",
        body: "Write an invoice in under a minute from a client you have billed before. Clients pay by card or transfer from a link, and the payment is split the moment it lands.",
        points: ["Reminders on day three, seven and fourteen", "Partial payments matched automatically", "Your logo and colours on every invoice"],
      },
      {
        id: "cards",
        kicker: "Cards",
        title: "One card per job.",
        body: "Give each pot its own card. Software on the Bills card, travel on a virtual card that expires after the trip.",
        points: ["Freeze and unfreeze in one tap", "Limits per card, per month", "Virtual cards ready in seconds"],
      },
      {
        id: "tax",
        kicker: "Tax",
        title: "An estimate that keeps up.",
        body: "Sorrel keeps a running estimate of what you will owe from what has come in and what you have spent. When a payment is due, the reminder comes with the number.",
        points: ["Rates you set, never guessed for you", "Quarterly reminders with the amount", "Export for your accountant in one file"],
      },
    ],
  },

  security: {
    title: "Your money, held with care.",
    lead: "What protects your account, written plainly. Replace every SAMPLE line with your provider's real arrangements before launch.",
    facts: [
      {
        title: "Held with a partner bank (SAMPLE)",
        body: "Money in a real account like this is held with a licensed bank and protected up to the limit that applies where you live. Name the bank and the scheme here.",
      },
      {
        title: "Two keys to move money",
        body: "New payees and large payments need your password and a code from your phone. You can lower the limit, never remove the second key.",
      },
      {
        title: "Cards you control",
        body: "Freeze a card, block online or abroad payments, or replace it from the app. A frozen card declines within seconds.",
      },
      {
        title: "Your data stays yours",
        body: "We never sell your data and use it only to run your account. You can export it or close the account at any time.",
      },
    ],
    report: {
      title: "Something does not look right?",
      body: "Freeze your card first, then tell us. Replies within one working hour, every day of the year (sample).",
      email: "security@sorrel.example.com",
    },
  },

  openAccount: {
    title: "Open an account.",
    lead: "About ten minutes. You will need a photo ID and, if you have one, your business registration number.",
    steps: ["Tell us about you", "Verify your ID in the app", "Set your first split"],
    types: [
      { value: "sole", label: "Sole trader or freelancer" },
      { value: "company", label: "Limited company" },
      { value: "partnership", label: "Partnership" },
    ],
    success: {
      title: "Check your email.",
      body: "We sent a link to {email}. Open it on your phone to verify your ID and finish setting up. (Sample: nothing was sent.)",
    },
    error: "We could not reach the server. Your answers are still here; try again in a moment.",
  },

  footer: {
    blurb: "Business banking for people who work for themselves.",
    columns: [
      {
        title: "Product",
        links: [
          { label: "Pots", href: "/product#pots" },
          { label: "Invoices", href: "/product#invoices" },
          { label: "Cards", href: "/product#cards" },
          { label: "Tax", href: "/product#tax" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Pricing", href: "/pricing" },
          { label: "Security", href: "/security" },
          { label: "Open an account", href: "/open-account" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy", href: "/privacy" },
          { label: "Terms", href: "/terms" },
        ],
      },
    ],
    sampleNote:
      "Sorrel is a fictional company in a website template. It is not a bank, holds no money and offers no financial service. All figures, prices, people and businesses shown are samples.",
  },

  legal: {
    privacy: {
      title: "Privacy",
      updated: "October 24, 2026",
      sections: [
        { h: "What this page is", p: "A starter privacy notice for a template. Have it rewritten for your product and reviewed by a lawyer before launch." },
        { h: "What we collect", p: "The details you give us to open and run your account, the payments that pass through it, and the device you use to sign in." },
        { h: "Why we use it", p: "To run your account, to meet the law on identity checks and fraud, and to keep your money safe. Never to sell or for advertising." },
        { h: "Who we share it with", p: "The partner bank that holds your money, the identity check provider, and authorities when the law requires it. Each is named in your real notice." },
        { h: "Your choices", p: "You can see, export or correct your data at any time, and ask us to delete it once the law no longer requires us to keep it." },
        { h: "Cookies", p: "This site sets no tracking cookies. It remembers your light or dark choice in your own browser and nothing else." },
      ],
    },
    terms: {
      title: "Terms",
      updated: "October 24, 2026",
      sections: [
        { h: "What this page is", p: "Starter terms for a template. A regulated product needs terms written for it and reviewed by a lawyer." },
        { h: "Your account", p: "The account is for business use by the person or company that opened it. Keep your sign-in details to yourself." },
        { h: "Pots and the split", p: "The split moves money between your own balances. It is a tool you set up, not advice about how much tax you owe." },
        { h: "Fees", p: "Plan prices and fees are on the pricing page. We give you two months' notice before any change." },
        { h: "Closing your account", p: "You can close your account at any time. We may close it with notice, or at once where the law requires." },
      ],
    },
  },
};

export type Site = typeof site;

/** Money in the site's currency, no cents when the amount is whole. */
export function money(n: number, opts: { cents?: boolean; sign?: boolean } = {}) {
  const cents = opts.cents ?? !Number.isInteger(n);
  const f = new Intl.NumberFormat(site.locale, {
    style: "currency",
    currency: site.currency,
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  });
  const s = f.format(Math.abs(n));
  if (opts.sign) return n < 0 ? `−${s}` : `+${s}`;
  return n < 0 ? `−${s}` : s;
}

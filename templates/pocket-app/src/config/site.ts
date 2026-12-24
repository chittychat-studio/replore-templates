/*
  site.ts: every word, number and link on the site lives here. Edit this file to make the
  template yours; the components only lay it out.

  Everything below describes "Sundial", a fictional budgeting app. It is SAMPLE content:
  the app, its figures, ratings, reviews, prices and release notes are placeholders written so
  the design can be judged at full density. Replace them with your own before launch, and set
  `showSampleNotes` to false once nothing on the page is sample any more.

  The app screens read the `app` block at the end. Totals, the amount left, the daily amount,
  jar arrival dates and the look-back finding are computed from those rows (src/lib/app-data.ts),
  so every screen always agrees with every other.
*/

export type ScreenId = "onboarding" | "home" | "detail" | "stats" | "settings";

export interface Pose {
  /** Turn left or right, in degrees. Negative turns the screen toward the left column. */
  yaw: number;
  /** Tilt forward or back, in degrees. */
  pitch: number;
}

export interface RitualStep {
  id: string;
  title: string;
  body: string;
  points: string[];
  screen: ScreenId;
  pose: Pose;
}

export interface Plan {
  id: "free" | "premium";
  name: string;
  monthly: number;
  yearly: number;
  summary: string;
  features: string[];
  cta: string;
}

export interface FaqItem {
  q: string;
  a: string;
  topic: "Getting started" | "Bank connections" | "Premium" | "Privacy";
}

export interface Release {
  version: string;
  date: string;
  dateTime: string;
  title: string;
  added: string[];
  improved: string[];
  fixed: string[];
}

export const site = {
  name: "Sundial",
  /** Shown in the browser tab and in search results. */
  title: "Sundial: money, once a week",
  description:
    "Sundial is a calm budgeting app you open once a week. Ten minutes on Sunday sets the week's number, and the rest of the week it stays quiet.",
  url: "https://sundial.example.com",
  email: "help@sundial.example.com",
  company: "Sundial Labs Ltd (sample)",
  locale: "en-US",
  currency: "USD",
  /** Small "sample" notes beside figures, ratings and reviews. Set to false before launch. */
  showSampleNotes: true,

  stores: {
    appStore: {
      href: "https://apps.apple.com/app/id0000000000",
      top: "Download on the",
      name: "App Store",
      label: "Download Sundial on the App Store",
    },
    googlePlay: {
      href: "https://play.google.com/store/apps/details?id=com.example.sundial",
      top: "Get it on",
      name: "Google Play",
      label: "Get Sundial on Google Play",
    },
  },

  nav: [
    { href: "/features", label: "Features" },
    { href: "/pricing", label: "Pricing" },
    { href: "/support", label: "Support" },
    { href: "/changelog", label: "Changelog" },
  ],
  navAction: { href: "/#download", label: "Get the app" },

  hero: {
    title: "Money, once a week.",
    lead:
      "Sundial is a budgeting app for people who would rather not think about money every day. Ten minutes on Sunday sets the week. The rest of the time it stays quiet.",
    /* The first figure, the average rating, is worked out from `ratings.distribution` below. */
    proof: [
      { value: "41,000", label: "people close their week on a Sunday" },
      { value: "9 min", label: "median Sunday check-in" },
    ],
  },

  ritualHeading: "Ten minutes on Sunday",
  ritual: [
    {
      id: "look-back",
      title: "Sunday, 6 pm. Look back at the week.",
      body:
        "Sundial gathers last week from your linked accounts and shows it in one screen: what you spent, against the number you set, and the one category that ran over.",
      points: [
        "Every category on one screen, largest first",
        "Eight weeks of totals against your number",
        "One finding, written in plain words",
      ],
      screen: "stats",
      pose: { yaw: -20, pitch: 2 },
    },
    {
      id: "set-number",
      title: "Set one number for the week ahead.",
      body:
        "Take-home pay, minus the bills, minus what you save. What is left, divided by the weeks in a month, is the only figure you watch. Try it with your own numbers.",
      points: [
        "Bills are set aside before the number",
        "The figure counts down as you spend",
        "A daily amount, worked out for the days left",
      ],
      screen: "home",
      pose: { yaw: -14, pitch: -2 },
    },
    {
      id: "fill-jars",
      title: "Move the savings into jars.",
      body:
        "A jar is one thing you are saving for, with a date. Sundial moves the same amount every Sunday and tells you when you will get there.",
      points: [
        "Two jars free, as many as you like with Premium",
        "A date, worked out from the weekly amount",
        "Move money in or out with one tap",
      ],
      screen: "detail",
      pose: { yaw: -24, pitch: 1 },
    },
    {
      id: "close",
      title: "Then close it until next Sunday.",
      body:
        "No daily nudges, no streaks, no red badges. One reminder on the day you choose, and a quiet note two days before a bill leaves.",
      points: [
        "Choose your own check-in day and time",
        "Bill alerts two days ahead, nothing else",
        "Face ID lock and export at any time",
      ],
      screen: "settings",
      pose: { yaw: -10, pitch: -3 },
    },
  ] satisfies RitualStep[],

  heroPose: { yaw: -18, pitch: 0 } satisfies Pose,

  /** The "try it" calculator on the home page. Monthly figures. */
  calculator: {
    takeHome: 4200,
    bills: 1860,
    savings: 650,
  },

  screensHeading: "Five screens. That is the whole app.",
  screensLead:
    "Sundial is small on purpose. Every screen below is designed and built in HTML and CSS, so you can change the words and figures in one file.",
  screens: [
    { id: "onboarding", title: "Pick your day", caption: "The first screen asks one question: which day is yours." },
    { id: "home", title: "This week", caption: "One number, counting down, and the days left to spend it." },
    { id: "detail", title: "A jar", caption: "What you are saving for, how far along, and when you arrive." },
    { id: "stats", title: "Look back", caption: "Last week against your number, and the category that ran over." },
    { id: "settings", title: "Quiet settings", caption: "One reminder, bill alerts, and nothing that nags." },
  ] satisfies { id: ScreenId; title: string; caption: string }[],

  ratings: {
    heading: "What people say after a month of Sundays",
    /** Count of ratings per star, from five stars down to one. The average is computed. */
    distribution: [1820, 230, 50, 20, 20],
    sources: "App Store and Google Play",
    featured: {
      title: "The first budget I did not quit",
      body:
        "I have tried four budgeting apps and deleted all of them inside a month. This one I open on Sunday with a coffee, and that is it. Seven months in.",
      name: "Priya N.",
      detail: "App Store, September 2026",
      stars: 5,
    },
    reviews: [
      {
        title: "Quiet in the best way",
        body: "No streaks and no guilt. The bill alert two days ahead has saved me twice.",
        name: "Tomasz K.",
        detail: "Google Play, October 2026",
        stars: 5,
      },
      {
        title: "Jars made the trip happen",
        body: "Forty a week into a jar called Lisbon. The date it gives you is weirdly motivating.",
        name: "Ama O.",
        detail: "App Store, August 2026",
        stars: 5,
      },
      {
        title: "Wish it had a monthly view",
        body: "Love the weekly rhythm, but my rent is monthly and I want to see both side by side.",
        name: "Daniel R.",
        detail: "App Store, October 2026",
        stars: 4,
      },
    ],
  },

  pricing: {
    heading: "Free for one habit. Premium for two people.",
    lead: "Everything you need for the Sunday check-in is free. Premium adds more jars, a shared week and a longer look back.",
    plans: [
      {
        id: "free",
        name: "Free",
        monthly: 0,
        yearly: 0,
        summary: "The weekly number and two jars, for one person.",
        features: [
          "Weekly number and daily amount",
          "Two linked accounts",
          "Two jars",
          "Eight weeks of look back",
          "Sunday reminder and bill alerts",
        ],
        cta: "Download free",
      },
      {
        id: "premium",
        name: "Premium",
        monthly: 4.99,
        yearly: 39.99,
        summary: "For households, long goals and people who like the full history.",
        features: [
          "Everything in Free",
          "Unlimited accounts and jars",
          "A shared week for two people",
          "Two years of look back",
          "Any check-in day and time",
          "Export to CSV",
        ],
        cta: "Start a 14-day trial",
      },
    ] satisfies Plan[],
    note: "Prices in US dollars. Premium is billed through the App Store or Google Play and can be cancelled there at any time.",
    comparison: [
      { label: "Weekly number and daily amount", free: "Yes", premium: "Yes" },
      { label: "Linked accounts", free: "2", premium: "Unlimited" },
      { label: "Jars", free: "2", premium: "Unlimited" },
      { label: "Look back", free: "8 weeks", premium: "2 years" },
      { label: "Check-in day", free: "Sunday", premium: "Any day, any time" },
      { label: "Shared week for two", free: "No", premium: "Yes" },
      { label: "Export to CSV", free: "No", premium: "Yes" },
      { label: "Face ID lock", free: "Yes", premium: "Yes" },
    ],
  },

  faq: [
    {
      q: "Why only once a week?",
      a: "Checking money every day is what makes most people give up on a budget. One check-in a week is enough to set a number and notice what changed, and short enough to keep doing.",
      topic: "Getting started",
    },
    {
      q: "How is the weekly number worked out?",
      a: "Monthly take-home pay, minus your bills, minus what you save, multiplied by 12 and divided by 52. Bills are set aside first, so the number is only for day-to-day spending.",
      topic: "Getting started",
    },
    {
      q: "Can I change my check-in day?",
      a: "Free accounts check in on Sunday. Premium lets you pick any day and time, which suits people paid on a Friday or working weekends.",
      topic: "Premium",
    },
    {
      q: "Which banks can I link?",
      a: "Sundial connects read-only through a regulated open-banking provider in your country. The full list appears in the app when you add an account; you can also add spending by hand.",
      topic: "Bank connections",
    },
    {
      q: "Can Sundial move or spend my money?",
      a: "No. Connections are read-only. Jars are a plan inside the app; when you tap Move money, Sundial shows you the amount and you make the transfer in your bank.",
      topic: "Bank connections",
    },
    {
      q: "What happens when I go over the number?",
      a: "Nothing loud. The figure shows how much you are over, and next Sunday's look back names the category that ran over. There are no red badges or warnings in between.",
      topic: "Getting started",
    },
    {
      q: "How does the shared week work?",
      a: "With Premium, two people link their own accounts to one week. Each sees the shared number and their own spending; neither sees the other's individual transactions unless they choose to.",
      topic: "Premium",
    },
    {
      q: "How do I cancel Premium?",
      a: "Premium is billed by the App Store or Google Play, so you cancel in your phone's subscription settings. Your jars and history stay; anything past the free limits becomes read-only.",
      topic: "Premium",
    },
    {
      q: "Do you sell or share my data?",
      a: "No. Sundial is paid for by Premium subscriptions, not by advertising. We do not sell data, and we share it only with the banking provider that fetches your transactions.",
      topic: "Privacy",
    },
    {
      q: "Can I export or delete everything?",
      a: "Yes. Settings has Export week as CSV and Delete account. Deleting removes your data from our servers within 30 days, including backups.",
      topic: "Privacy",
    },
  ] satisfies FaqItem[],

  download: {
    heading: "Start this Sunday.",
    lead: "Free on iPhone and Android. Set it up in about ten minutes, then close it until next week.",
    qrLabel: "Scan with your phone camera to open the store page.",
    requirements: "iOS 17 or later. Android 10 or later.",
  },

  features: {
    title: "What Sundial does, and what it leaves out",
    lead:
      "A budgeting app built around one habit. Each feature below exists to make the Sunday check-in shorter, and nothing else is in the app.",
    sections: [
      {
        id: "number",
        screen: "home",
        title: "One number for the week",
        body:
          "Your take-home pay, less bills and savings, becomes a weekly figure. It counts down as you spend, and works out a daily amount for the days that are left.",
        points: ["Bills set aside before the number", "Daily amount for the days left", "Over shows as over, without alarms"],
      },
      {
        id: "look-back",
        screen: "stats",
        title: "A look back that takes a minute",
        body:
          "Last week on one screen: the total against your number, each category largest first, and eight weeks of history. One sentence tells you what changed.",
        points: ["Categories ranked by spend", "Eight weeks free, two years with Premium", "The finding written in plain words"],
      },
      {
        id: "jars",
        screen: "detail",
        title: "Jars with a date on them",
        body:
          "Name what you are saving for and set a weekly amount. Sundial tells you the date you will arrive and keeps the history of every move.",
        points: ["Arrival date worked out for you", "Pause or change the amount any Sunday", "Move money in or out in one tap"],
      },
      {
        id: "quiet",
        screen: "settings",
        title: "Quiet by default",
        body:
          "One reminder on your check-in day and a note two days before a bill. Everything else is off, and stays off unless you turn it on.",
        points: ["One weekly reminder", "Bill alerts two days ahead", "Face ID lock"],
      },
      {
        id: "start",
        screen: "onboarding",
        title: "Set up in ten minutes",
        body:
          "Pick your day, link an account or add spending by hand, and set your first number. The first look back arrives the Sunday after.",
        points: ["Read-only bank connections", "Or add spending by hand", "Works on iPhone and Android"],
      },
    ] satisfies { id: string; screen: ScreenId; title: string; body: string; points: string[] }[],
    leftOutHeading: "What we left out on purpose",
    leftOut: [
      { title: "Daily notifications", body: "One reminder a week is the whole point." },
      { title: "Streaks and badges", body: "Missing a Sunday is fine. Next Sunday is still there." },
      { title: "Ads and offers", body: "No credit cards, loans or cashback offers inside the app." },
      { title: "Selling your data", body: "Premium pays for Sundial. Your spending is not the product." },
    ],
    trustHeading: "Private by design",
    trust: [
      { title: "Read-only connections", body: "Sundial can see transactions. It cannot move money." },
      { title: "Locked with Face ID", body: "Or your device passcode, every time the app opens." },
      { title: "Yours to take or delete", body: "Export to CSV at any time. Delete removes everything within 30 days." },
    ],
  },

  support: {
    title: "Help and support",
    lead: "Search the answers below, or write to us. A person replies within one working day.",
    topics: ["All", "Getting started", "Bank connections", "Premium", "Privacy"] as const,
    contactHeading: "Still stuck?",
    contactBody: "Write to us with your phone model and app version (Settings, About). We reply within one working day.",
  },

  changelog: {
    title: "Changelog",
    lead: "What changed in Sundial, newest first. Releases go out on iPhone and Android on the same day.",
    releases: [
      {
        version: "3.2",
        date: "20 October 2026",
        dateTime: "2026-10-20",
        title: "A shared week for two",
        added: ["Premium households can share one weekly number between two people", "Each person keeps their own transactions private by default"],
        improved: ["Look back loads in under a second on older phones"],
        fixed: ["The daily amount no longer rounds up on the last day of the week"],
      },
      {
        version: "3.1",
        date: "15 September 2026",
        dateTime: "2026-09-15",
        title: "Bill alerts",
        added: ["A quiet note two days before a bill leaves your account"],
        improved: ["Jars show the arrival date as a day and month, not a week number"],
        fixed: ["Face ID prompt appearing twice after an update"],
      },
      {
        version: "3.0",
        date: "4 August 2026",
        dateTime: "2026-08-04",
        title: "Jars",
        added: ["Jars: save toward a named goal with a weekly amount", "Move money in or out of a jar from its screen"],
        improved: ["The weekly number now sets bills aside before it is worked out"],
        fixed: [],
      },
      {
        version: "2.9",
        date: "23 June 2026",
        dateTime: "2026-06-23",
        title: "Export and delete",
        added: ["Export any week as a CSV file", "Delete account from Settings"],
        improved: ["Clearer wording on the onboarding screens"],
        fixed: ["Categories with long names wrapping under the amount"],
      },
    ] satisfies Release[],
  },

  legal: {
    updated: "23 October 2026",
    updatedDateTime: "2026-10-23",
    address: "Sample address, replace with your registered address",
    note: "This is a starter text for a template. It is not legal advice. Have it reviewed by a lawyer for your country and your app before you publish.",
  },

  footer: {
    blurb: "A calm budgeting app you open once a week.",
    columns: [
      {
        title: "Product",
        links: [
          { href: "/features", label: "Features" },
          { href: "/pricing", label: "Pricing" },
          { href: "/changelog", label: "Changelog" },
        ],
      },
      {
        title: "Help",
        links: [
          { href: "/support", label: "Support" },
          { href: "mailto:help@sundial.example.com", label: "Email us" },
        ],
      },
      {
        title: "Legal",
        links: [
          { href: "/privacy", label: "Privacy" },
          { href: "/terms", label: "Terms" },
        ],
      },
    ],
    sampleNote:
      "Sample content. Sundial, its figures, ratings and reviews are placeholders in this template. Store badges are drawn stand-ins; use the official artwork from Apple and Google.",
  },

  /*
    The app inside the phones. All sample data; amounts in whole dollars.
    `weekStart` is the Monday of "this week" and `today` is a day index from Monday (0) to
    Sunday (6). Spending is listed per day up to and including today.
  */
  app: {
    clock: "9:41",
    weekStart: "2026-10-19",
    today: 3,
    dayLetters: ["M", "T", "W", "T", "F", "S", "S"],
    spentByDay: [42, 18, 64, 23],
    bills: [
      { name: "Phone", due: "Wed 28 Oct", amount: 35 },
      { name: "Rent", due: "Sun 1 Nov", amount: 1350 },
    ],
    jars: [
      {
        id: "lisbon",
        name: "Lisbon in May",
        saved: 1240,
        goal: 2000,
        weekly: 40,
        moves: [
          { date: "Sun 18 Oct", amount: 40 },
          { date: "Sun 11 Oct", amount: 40 },
          { date: "Sun 4 Oct", amount: 40 },
          { date: "Sun 27 Sep", amount: 40 },
        ],
      },
      { id: "rainy", name: "Rainy day", saved: 2850, goal: 5000, weekly: 60, moves: [] },
    ],
    /** Last week, by category, against what that category usually costs in a week. */
    lastWeek: {
      categories: [
        { name: "Groceries", amount: 148, usual: 150 },
        { name: "Eating out", amount: 96, usual: 62 },
        { name: "Transport", amount: 54, usual: 55 },
        { name: "Fun", amount: 44, usual: 50 },
        { name: "Other", amount: 30, usual: 35 },
      ],
    },
    /** The seven weeks before last week, oldest first. Last week's total is added from above. */
    earlierWeeks: [
      { label: "24 Aug", spent: 402 },
      { label: "31 Aug", spent: 365 },
      { label: "7 Sep", spent: 388 },
      { label: "14 Sep", spent: 410 },
      { label: "21 Sep", spent: 351 },
      { label: "28 Sep", spent: 377 },
      { label: "5 Oct", spent: 395 },
    ],
    settings: {
      day: "Sunday",
      time: "6:00 pm",
      linkedAccounts: 2,
      plan: "Premium",
    },
    onboarding: {
      title: "Money, once a week.",
      body: "Pick one day. Sundial gathers the week, you set one number, and it stays quiet until next time.",
      time: "6:00 pm",
    },
  },
};

export type Site = typeof site;

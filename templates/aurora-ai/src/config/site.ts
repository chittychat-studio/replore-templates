/*
  site.ts: every word, figure, price, post and link on the site lives here. Edit this file to make
  the template yours; components only read from it.

  SAMPLE CONTENT. Aurora is a fictional product. The company, people, customers, quotes, figures,
  prices, changelog entries and blog posts below are invented so the design can be seen at full
  density. Replace all of them before launch. Never publish invented customer quotes or numbers
  as real ones.
*/
import type {
  ChangelogEntry,
  CompareGroup,
  Customer,
  DemoPassage,
  DemoQuestion,
  DemoSource,
  Faq,
  Feature,
  Integration,
  Link,
  Post,
  Stat,
  Step,
  Testimonial,
  Tier,
} from "./types";

export const site = {
  name: "Aurora",
  title: "Aurora: answers from your documents, with sources",
  description:
    "Aurora reads your team's documents and answers questions in plain language, with a citation on every claim that opens the exact passage it came from.",
  url: "https://aurora.example.com",
  locale: "en_GB",
  email: "hello@aurora.example.com",
  company: "Aurora Research AS",
  place: "Made in Tromsø, under the auroral oval.",
  ogLine: "Cited answers from your team's documents.",
  sampleNote:
    "Aurora is a fictional product. Every name, figure, quote, logo and price on this site is sample content.",
};

export const nav: { links: Link[]; signIn: Link; cta: Link } = {
  links: [
    { label: "Product", href: "/#features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Changelog", href: "/changelog" },
    { label: "Blog", href: "/blog" },
  ],
  signIn: { label: "Sign in", href: "/sign-in" },
  cta: { label: "Start free", href: "/sign-up" },
};

/* Home ----------------------------------------------------------------------------------- */

export const hero = {
  title: "Answers you can check.",
  lead: "Aurora reads your team's documents and answers in plain language, with a citation on every claim that opens the exact passage it came from.",
  primary: { label: "Start a free workspace", href: "/sign-up" },
  secondary: { label: "Watch it answer", href: "#demo" },
  note: "Free for up to three people. No card needed.",
  sceneLabel:
    "The Aurora mark, an arch with a point inside it, formed from thousands of small points.",
  card: {
    label: "Answered from 3 sources",
    question: "Why do teams leave after the trial?",
    answer: "Setup time, not price.",
    sources: [
      { n: "1", name: "Customer interviews, Q3.pdf", where: "Page 14" },
      { n: "2", name: "Support tickets, September.csv", where: "Rows 204 to 231" },
    ],
  },
};

export const proof: { stats: Stat[]; note: string } = {
  stats: [
    { value: "2.4 s", countTo: 2.4, decimals: 1, suffix: " s", label: "median time to a cited answer" },
    { value: "41", countTo: 41, label: "file types read, from PDFs to meeting transcripts" },
    { value: "100%", countTo: 100, suffix: "%", label: "of claims carry a citation you can open" },
  ],
  note: "Sample figures.",
};

export const customers: { intro: string; list: Customer[] } = {
  intro: "Used by research, policy and product teams at 1,200 organisations",
  list: [
    { name: "Kestrel Health", glyph: "arc", style: "heavy" },
    { name: "Halvard & Moe", glyph: "bars", style: "light" },
    { name: "Northlake", glyph: "wave", style: "caps" },
    { name: "Fjordline Freight", glyph: "grid", style: "heavy" },
    { name: "Pellucid", glyph: "ring", style: "wide" },
    { name: "Sable Analytics", glyph: "leaf", style: "light" },
  ],
};

export const demo: {
  title: string;
  lead: string;
  workspace: string;
  sources: DemoSource[];
  passages: DemoPassage[];
  questions: DemoQuestion[];
  readingLabel: string;
  placeholder: string;
  sourcesHeading: string;
  passageHeading: string;
  passageEmpty: string;
} = {
  title: "Ask it something hard",
  lead: "This is a sample workspace with three documents from a fictional product team. Pick a question, then open any citation to read the passage behind it.",
  workspace: "Growth team",
  readingLabel: "Reading 3 sources",
  placeholder: "Pick a question below",
  sourcesHeading: "Sources in this workspace",
  passageHeading: "Passage",
  passageEmpty: "Open a citation to read the passage it points to.",
  sources: [
    { id: "s1", name: "Customer interviews, Q3.pdf", kind: "PDF", meta: "42 pages, updated 2 days ago" },
    { id: "s2", name: "Pricing memo v4.docx", kind: "DOC", meta: "9 pages, updated last week" },
    { id: "s3", name: "Support tickets, September.csv", kind: "CSV", meta: "1,284 rows, synced hourly" },
  ],
  passages: [
    {
      id: "p1",
      sourceId: "s1",
      location: "Page 14, interview 23",
      text: "We liked the answers, but it took our IT team a day and a half to connect the shared drive. By then the trial was half over and nobody had time to try it properly.",
      highlight: "a day and a half to connect the shared drive",
    },
    {
      id: "p2",
      sourceId: "s3",
      location: "Tag: onboarding-connect, rows 204 to 231",
      text: "9 of 14 trial accounts that did not convert opened a ticket about drive permissions in their first week. Median time to first answer for those accounts: 31 hours.",
      highlight: "9 of 14 trial accounts that did not convert",
    },
    {
      id: "p3",
      sourceId: "s2",
      location: "Page 3, Assumptions",
      text: "We expect price sensitivity to be the main driver of trial drop-off for teams under 50 seats, so the trial offer should lead with the discount.",
      highlight: "price sensitivity to be the main driver of trial drop-off",
    },
    {
      id: "p4",
      sourceId: "s2",
      location: "Page 6, Decision",
      text: "Decision: annual plans get two months free. This replaces the 25% discount discussed in July, which finance could not support past year one.",
      highlight: "annual plans get two months free",
    },
    {
      id: "p5",
      sourceId: "s3",
      location: "Tag: billing-annual, 31 rows",
      text: "31 tickets in September asked for annual billing. 24 of them came from teams with more than 20 seats.",
      highlight: "31 tickets in September asked for annual billing",
    },
    {
      id: "p6",
      sourceId: "s1",
      location: "Page 22, summary table",
      text: "Most requested feature: shared answer threads (11 of 30 interviews). Second: export an answer to slides (6 of 30).",
      highlight: "shared answer threads (11 of 30 interviews)",
    },
  ],
  questions: [
    {
      id: "q1",
      question: "Why do teams leave after the trial?",
      answer: [
        { text: "Most teams that left after the trial named setup time, not price. One operations lead said connecting the shared drive took a day and a half " },
        { cite: "p1" },
        { text: ", and 9 of the 14 accounts that did not convert opened a ticket about drive permissions in their first week " },
        { cite: "p2" },
        { text: ". The pricing memo assumes the opposite, that price drives drop-off " },
        { cite: "p3" },
        { text: ", so the two sources disagree." },
      ],
    },
    {
      id: "q2",
      question: "What did we decide about annual discounts?",
      answer: [
        { text: "Annual plans get two months free, replacing the 25% discount discussed in July " },
        { cite: "p4" },
        { text: ". Demand is there: 31 tickets asked for annual billing in September, mostly from teams over 20 seats " },
        { cite: "p5" },
        { text: "." },
      ],
    },
    {
      id: "q3",
      question: "What do interviewees ask for most?",
      answer: [
        { text: "Shared answer threads, mentioned in 11 of 30 interviews. Exporting an answer to slides comes second, with 6 mentions " },
        { cite: "p6" },
        { text: "." },
      ],
    },
    {
      id: "q4",
      question: "What is our refund policy in Germany?",
      answer: null,
      notFound: {
        message: "I could not find this in the three sources in this workspace. The pricing memo covers discounts, but not refunds.",
        suggestion: "Add your terms of service to this workspace, or ask in the Legal workspace.",
      },
    },
  ],
};

export const features: { title: string; lead: string; items: Feature[] } = {
  title: "Every claim, traceable",
  lead: "Aurora is a research assistant, not a chatbot. It reads what your team has written, keeps track of where each fact came from, and shows its working.",
  items: [
    {
      id: "citations",
      title: "Citations on every claim",
      body: "Each sentence links to the passage it came from. Open one to read the source in place, highlighted, with its page number.",
    },
    {
      id: "files",
      title: "Reads 41 file types",
      body: "PDFs, slides, spreadsheets, wiki pages, email threads and meeting transcripts, kept in sync as they change.",
    },
    {
      id: "unknown",
      title: "Says when it does not know",
      body: "If the answer is not in your sources, Aurora tells you and points to where it might be. It never fills the gap with a guess.",
    },
    {
      id: "permissions",
      title: "Permissions follow the file",
      body: "People only get answers from documents they can already open. Change access in the source and Aurora follows within a minute.",
    },
    {
      id: "contradictions",
      title: "Spots contradictions",
      body: "When two documents disagree, Aurora shows both claims side by side, with their dates, so you can see which one is current.",
    },
    {
      id: "chat",
      title: "Answers where you work",
      body: "Ask from your team chat or the browser extension. Every answer carries the same citations as the web app.",
    },
  ],
};

export const howItWorks: { title: string; lead: string; steps: Step[] } = {
  title: "Set up in an afternoon",
  lead: "No migration and no new place to keep files. Aurora reads where your documents already live.",
  steps: [
    {
      title: "Connect your sources",
      body: "Point Aurora at the drives, wikis and inboxes your team already uses. It reads with the same permissions each person has, and never writes back.",
    },
    {
      title: "Aurora reads everything",
      body: "Documents are split into passages and indexed in the region you choose. Nothing is used to train a model, ours or anyone else's.",
    },
    {
      title: "Ask, then check",
      body: "Ask in plain language. Every answer comes with its sources, so whoever reads it can verify it with one click.",
    },
  ],
};

export const integrations: { title: string; lead: string; items: Integration[] } = {
  title: "Reads where your team writes",
  lead: "Connectors for twelve kinds of source, each one read-only. Anything else can be uploaded or sent through the API.",
  items: [
    { icon: "drive", name: "Cloud drives", detail: "Folders and shared drives" },
    { icon: "wiki", name: "Team wikis", detail: "Pages, databases, comments" },
    { icon: "chat", name: "Team chat", detail: "Public channels you choose" },
    { icon: "mail", name: "Email", detail: "Shared inboxes and labels" },
    { icon: "ticket", name: "Help desks", detail: "Tickets and macros" },
    { icon: "code", name: "Code hosts", detail: "Readmes, issues, docs" },
    { icon: "crm", name: "CRM notes", detail: "Accounts and call notes" },
    { icon: "mic", name: "Meetings", detail: "Recorded transcripts" },
    { icon: "sheet", name: "Spreadsheets", detail: "Every tab, every row" },
    { icon: "pdf", name: "Uploads", detail: "PDF, slides, scans" },
    { icon: "globe", name: "Web pages", detail: "Sites you allow" },
    { icon: "plug", name: "REST API", detail: "Push anything else" },
  ],
};

export const testimonials: { title: string; items: Testimonial[] } = {
  title: "Teams that check their answers",
  items: [
    {
      quote: "We stopped arguing about what the research said. Now we open the citation and read it together.",
      name: "Ingrid Solberg",
      role: "Head of Research",
      org: "Kestrel Health",
    },
    {
      quote: "Aurora told us three times this week that it could not find something. That is exactly why we trust it the other times.",
      name: "Marcus Adeyemi",
      role: "Policy Lead",
      org: "Northlake",
    },
    {
      quote: "Setup took an afternoon. Our analysts now spend Monday reading sources instead of hunting for them.",
      name: "Priya Raman",
      role: "Analytics Director",
      org: "Sable Analytics",
    },
  ],
};

export const pricing: {
  title: string;
  lead: string;
  teaserTitle: string;
  teaserLead: string;
  teaserLink: Link;
  billing: { monthly: string; yearly: string; yearlyNote: string };
  tiers: Tier[];
  compareTitle: string;
  compare: CompareGroup[];
  faqTitle: string;
  faq: Faq[];
} = {
  title: "Pricing",
  lead: "Start free with your own documents. Pay per person when Aurora becomes part of how your team works.",
  teaserTitle: "Free to start, fair to scale",
  teaserLead: "Every plan includes citations on every answer and permissions that follow the file.",
  teaserLink: { label: "Compare every plan", href: "/pricing" },
  billing: { monthly: "Monthly", yearly: "Yearly", yearlyNote: "two months free" },
  tiers: [
    {
      id: "starter",
      name: "Starter",
      monthly: 0,
      yearly: 0,
      unit: "for up to 3 people",
      summary: "For small teams trying Aurora on real work.",
      features: ["Up to 3 people", "500 documents", "Citations on every answer", "Uploads, drives and wikis", "Web app and browser extension"],
      cta: { label: "Start free", href: "/sign-up" },
    },
    {
      id: "team",
      name: "Team",
      monthly: 24,
      yearly: 20,
      unit: "per person, per month",
      summary: "For teams that rely on answers every day.",
      features: [
        "Unlimited people",
        "50,000 documents",
        "All twelve connectors",
        "Contradiction alerts",
        "Shared answer threads",
        "Priority email support",
      ],
      cta: { label: "Start a 14-day trial", href: "/sign-up" },
      highlight: true,
      badge: "Most teams choose this",
    },
    {
      id: "enterprise",
      name: "Enterprise",
      monthly: null,
      yearly: null,
      unit: "billed yearly",
      summary: "For organisations with strict data rules.",
      features: [
        "Unlimited documents",
        "Single sign-on and SCIM",
        "Data residency in the EU or US",
        "Audit log export",
        "A named success manager",
      ],
      cta: { label: "Talk to sales", href: "mailto:sales@aurora.example.com" },
    },
  ],
  compareTitle: "Compare plans",
  compare: [
    {
      title: "Usage",
      rows: [
        { label: "People who can ask", values: ["Up to 3", "Unlimited", "Unlimited"] },
        { label: "Documents", values: ["500", "50,000", "Unlimited"] },
        { label: "File types", values: ["41", "41", "41"] },
        { label: "Answer history", values: ["30 days", "Unlimited", "Unlimited"] },
      ],
    },
    {
      title: "Answers",
      rows: [
        { label: "Citations on every claim", values: [true, true, true] },
        { label: "Not-found answers instead of guesses", values: [true, true, true] },
        { label: "Contradiction alerts", values: [false, true, true] },
        { label: "Shared answer threads", values: [false, true, true] },
        { label: "Export to documents and slides", values: [false, true, true] },
      ],
    },
    {
      title: "Sources",
      rows: [
        { label: "Uploads", values: [true, true, true] },
        { label: "Drives and wikis", values: [true, true, true] },
        { label: "Chat, email and help desks", values: [false, true, true] },
        { label: "REST API", values: [false, "1,000 calls a day", "Custom limits"] },
      ],
    },
    {
      title: "Security",
      rows: [
        { label: "Permissions follow the file", values: [true, true, true] },
        { label: "Single sign-on (SAML)", values: [false, false, true] },
        { label: "SCIM provisioning", values: [false, false, true] },
        { label: "Audit log export", values: [false, false, true] },
        { label: "Data residency", values: ["EU or US", "EU or US", "EU, US, or your cloud"] },
      ],
    },
    {
      title: "Support",
      rows: [
        { label: "Help centre", values: [true, true, true] },
        { label: "Email support", values: ["Within 2 days", "Within 4 hours", "Within 1 hour"] },
        { label: "Named success manager", values: [false, false, true] },
      ],
    },
  ],
  faqTitle: "Billing questions",
  faq: [
    {
      q: "How does per-person billing work?",
      a: "You pay for each person who can ask questions. People who only open answers shared with them are free, and you can remove a seat at any time.",
    },
    {
      q: "Can we switch between monthly and yearly?",
      a: "Yes, at any time. Moving to yearly takes effect at once, and the unused part of your month is credited to the new plan.",
    },
    {
      q: "Do you offer discounts for nonprofits and education?",
      a: "Yes: 40% off Team plans for registered nonprofits, schools and universities. Write to us from your organisation's email address.",
    },
    {
      q: "What happens if we go over the document limit?",
      a: "Nothing stops working. Aurora keeps answering from the documents it has read and asks an admin whether to upgrade or choose what to leave out.",
    },
  ],
};

export const faq: { title: string; items: Faq[] } = {
  title: "Questions teams ask first",
  items: [
    {
      q: "Does Aurora train AI models on our documents?",
      a: "No. Your documents are used only to answer your team's questions. They are never used to train a model, ours or a provider's, and an admin can delete everything from the workspace settings at any time.",
    },
    {
      q: "What happens when the answer is not in our documents?",
      a: "Aurora says so plainly and shows the closest passages it found. It does not fill the gap from general knowledge unless an admin switches that on for a workspace, and those answers are labelled.",
    },
    {
      q: "Who can see which answers?",
      a: "Each person only gets answers drawn from documents they can already open in the source app. Permissions are checked again every time a question is asked.",
    },
    {
      q: "Where is our data stored?",
      a: "In the region you choose when you create the workspace: the EU (Frankfurt) or the US (Oregon). Enterprise plans can also keep backups in the same region, or run in your own cloud account.",
    },
    {
      q: "How long does setup take?",
      a: "Most teams connect their first source in under ten minutes. A drive of around 50,000 files is usually fully read within a few hours, and answers start as soon as the first files are in.",
    },
    {
      q: "Can we try it on our own documents?",
      a: "Yes. The Starter plan is free for up to three people and 500 documents, with no card needed. Team plans start with a 14-day trial.",
    },
  ],
};

export const cta = {
  title: "Bring your hardest question",
  lead: "Set up a free workspace in ten minutes. Connect one folder, ask one real question, and check the sources yourself.",
  primary: { label: "Start a free workspace", href: "/sign-up" },
  secondary: { label: "Talk to sales", href: "mailto:sales@aurora.example.com" },
};

export const footer: { groups: { title: string; links: Link[] }[]; legal: string } = {
  groups: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "/#features" },
        { label: "How it works", href: "/#how" },
        { label: "Sources", href: "/#integrations" },
        { label: "Pricing", href: "/pricing" },
      ],
    },
    {
      title: "Updates",
      links: [
        { label: "Changelog", href: "/changelog" },
        { label: "Blog", href: "/blog" },
      ],
    },
    {
      title: "Account",
      links: [
        { label: "Sign in", href: "/sign-in" },
        { label: "Create a workspace", href: "/sign-up" },
        { label: "Email us", href: "mailto:hello@aurora.example.com" },
      ],
    },
  ],
  legal: "Aurora Research AS, Tromsø, Norway",
};

/* Changelog ------------------------------------------------------------------------------ */

export const changelog: { title: string; lead: string; kinds: Record<"new" | "improved" | "fixed", string>; entries: ChangelogEntry[] } = {
  title: "Changelog",
  lead: "What changed in Aurora, every few weeks. The newest release is at the top.",
  kinds: { new: "New", improved: "Improved", fixed: "Fixed" },
  entries: [
    {
      version: "2.8",
      date: "2026-10-14",
      title: "Contradiction alerts",
      summary: "When two sources disagree, Aurora now says so in the answer and shows both claims with their dates, so you can tell which one is current.",
      visual: "contradiction",
      changes: [
        { kind: "new", text: "Contradiction alerts in answers, and a weekly digest of new ones for admins." },
        { kind: "improved", text: "Citations in spreadsheets now open at the exact row, not the top of the tab." },
        { kind: "fixed", text: "Tables that span two PDF pages are no longer split into separate passages." },
      ],
    },
    {
      version: "2.7",
      date: "2026-09-23",
      title: "Shared answer threads",
      summary: "Send an answer to a colleague and keep talking about it in one place. Follow-up questions keep the sources of the first answer in view.",
      visual: "thread",
      changes: [
        { kind: "new", text: "Shared threads, with mentions and a read-only link for people outside the workspace." },
        { kind: "improved", text: "Follow-up questions reuse the passages already found, so they answer about twice as fast." },
        { kind: "fixed", text: "Citation numbers no longer repeat when an answer cites the same page twice." },
      ],
    },
    {
      version: "2.6",
      date: "2026-09-02",
      title: "Meeting transcripts",
      summary: "Aurora now reads recorded meeting transcripts. Citations open at the moment someone said it, with the speaker's name.",
      visual: "transcript",
      changes: [
        { kind: "new", text: "Transcript connector, with speaker names and timestamps in every citation." },
        { kind: "improved", text: "Answers now say how old each source is when it is more than a year old." },
      ],
    },
    {
      version: "2.5",
      date: "2026-08-12",
      title: "Data residency in the EU",
      summary: "New workspaces can keep every document, passage and answer in Frankfurt. Existing workspaces can move with one request.",
      changes: [
        { kind: "new", text: "EU region for all plans, chosen when you create a workspace." },
        { kind: "improved", text: "The admin page shows where each part of your data is stored." },
        { kind: "fixed", text: "Exports now include the time zone of each answer." },
      ],
    },
    {
      version: "2.4",
      date: "2026-07-21",
      title: "Browser extension",
      summary: "Ask Aurora from any page in your browser. Select text on a page to ask what your own documents say about it.",
      changes: [
        { kind: "new", text: "Browser extension for Chromium browsers and Firefox." },
        { kind: "improved", text: "Answers keep their formatting when copied into documents and email." },
      ],
    },
    {
      version: "2.3",
      date: "2026-06-30",
      title: "Faster first answers",
      summary: "The median time from question to cited answer fell from 4.1 to 2.4 seconds, mostly from reading fewer, better passages.",
      changes: [
        { kind: "improved", text: "A new passage ranker that reads half as many passages for the same quality." },
        { kind: "fixed", text: "Very long questions no longer time out on large workspaces." },
      ],
    },
  ],
};

/* Blog ----------------------------------------------------------------------------------- */

export const blog: {
  title: string;
  lead: string;
  allLabel: string;
  categories: string[];
  empty: string;
  emptyAction: string;
  readLabel: string;
  relatedTitle: string;
  backLabel: string;
  filterLabel: string;
} = {
  title: "Blog",
  lead: "Notes from the team building Aurora: how it reads, how it cites, and what we learn from research teams.",
  allLabel: "All",
  // Topics shown as filters. A topic with no posts yet shows the empty state.
  categories: ["Product", "Engineering", "Research", "Customer stories", "Company news"],
  filterLabel: "Filter posts by topic",
  empty: "No posts in this topic yet.",
  emptyAction: "Show all posts",
  readLabel: "min read",
  relatedTitle: "Keep reading",
  backLabel: "All posts",
};

const sigrid = { name: "Sigrid Nilsen", role: "Co-founder" };
const tomas = { name: "Tomas Berg", role: "Search engineer" };
const amara = { name: "Amara Okafor", role: "Research lead" };

export const posts: Post[] = [
  {
    slug: "why-every-answer-needs-a-source",
    title: "Why every answer needs a source",
    excerpt: "An answer without a source asks you to trust the tool. An answer with one asks you to read. We built Aurora around the second.",
    category: "Product",
    date: "2026-10-09",
    readMinutes: 7,
    author: sigrid,
    cover: "passages",
    featured: true,
    body: [
      { type: "p", text: "The first version of Aurora answered questions well and cited nothing. In testing, people liked it for about a week. Then someone on a pilot team made a decision based on an answer that turned out to come from a draft that had been thrown away months earlier. Nobody could tell, because nothing in the answer said where it came from." },
      { type: "p", text: "We took the feature out the next day and rebuilt the product around a single rule: every claim in an answer links to the passage it came from, and if there is no passage, there is no claim." },
      { type: "h2", text: "A citation is a promise you can check" },
      { type: "p", text: "A citation changes what the reader is being asked to do. Without one, they are asked to trust the tool. With one, they are asked to read, and reading is something every research team already knows how to do well." },
      { type: "quote", text: "We stopped arguing about what the research said. Now we open the citation and read it together.", cite: "Ingrid Solberg, Kestrel Health (sample quote)" },
      { type: "p", text: "That is why citations in Aurora open the source in place, at the passage, with the words the answer relied on highlighted. A link to the top of a 40-page PDF is not a citation; it is homework." },
      { type: "h2", text: "What the rule costs us" },
      { type: "p", text: "Holding every sentence to a source makes some answers shorter, and a few answers impossible. We think that is the right trade. Three things changed in the product because of it:" },
      {
        type: "list",
        items: [
          "Answers are built from passages first, then written. The writing step cannot add facts that are not in a passage.",
          "When nothing relevant is found, Aurora says so and shows the closest passages instead of guessing.",
          "When two passages disagree, the answer shows both, with dates, rather than picking one quietly.",
        ],
      },
      { type: "figure", cover: "threshold", caption: "An answer is only written from passages that clear a relevance threshold. Below it, Aurora says it could not find the answer." },
      { type: "h2", text: "How a citation is stored" },
      { type: "p", text: "Each citation is a pointer to a span of text in a specific version of a document. If the document changes, the citation still opens the version the answer was written from, and tells you that a newer one exists." },
      { type: "code", lang: "json", code: "{\n  \"claim\": \"Annual plans get two months free\",\n  \"source\": \"pricing-memo-v4.docx\",\n  \"version\": \"2026-10-02T09:14:00Z\",\n  \"span\": { \"page\": 6, \"start\": 118, \"end\": 151 }\n}" },
      { type: "p", text: "None of this is visible when things go right, which is the point. You read the answer, you open the citation if you want to, and you move on with something you can stand behind." },
    ],
  },
  {
    slug: "how-we-split-documents-into-passages",
    title: "How we split documents into passages",
    excerpt: "Fixed-size chunks break tables, lists and arguments in half. Here is how Aurora finds the natural edges of a passage instead.",
    category: "Engineering",
    date: "2026-09-26",
    readMinutes: 9,
    author: tomas,
    cover: "stack",
    body: [
      { type: "p", text: "Most retrieval systems cut documents into pieces of a fixed length. It is simple and fast, and it cuts tables in half, separates a claim from the evidence below it, and splits numbered lists across two pieces that never meet again." },
      { type: "p", text: "Aurora splits on structure instead: headings, paragraphs, list items, table rows and speaker turns in a transcript. A passage ends where the document's own author ended a thought." },
      { type: "h2", text: "Three rules for a good passage" },
      {
        type: "list",
        ordered: true,
        items: [
          "It can be read on its own without the paragraph before it.",
          "It keeps its heading path, so a passage knows it sits under Pricing, then Assumptions.",
          "It is short enough to highlight in a citation without scrolling.",
        ],
      },
      { type: "p", text: "The heading path turned out to matter most. A sentence like \"we expect this to change next year\" means nothing alone and a great deal under a heading that names the policy it is about." },
      { type: "figure", cover: "stack", caption: "A memo split by structure: each passage keeps the heading path it sits under." },
      { type: "h2", text: "Tables are passages too" },
      { type: "p", text: "A table row becomes a passage with its column headers attached, so a citation can open at the exact row. Since release 2.8, that works for spreadsheets as well as tables inside PDFs." },
    ],
  },
  {
    slug: "the-most-useful-thing-an-assistant-can-say",
    title: "The most useful thing an assistant can say",
    excerpt: "\"I could not find this in your sources\" is the answer research teams trust most. We designed for it on purpose.",
    category: "Research",
    date: "2026-09-11",
    readMinutes: 5,
    author: amara,
    cover: "silence",
    body: [
      { type: "p", text: "When we interviewed thirty research teams about the assistants they had tried, the complaint we heard most was not about wrong answers. It was about confident answers to questions their documents could not answer." },
      { type: "p", text: "So Aurora has a not-found answer, designed as carefully as any other. It says what it looked through, shows the closest passages it did find, and suggests where the answer might live." },
      { type: "quote", text: "Aurora told us three times this week that it could not find something. That is exactly why we trust it the other times.", cite: "Marcus Adeyemi, Northlake (sample quote)" },
      { type: "h2", text: "What a good not-found answer contains" },
      {
        type: "list",
        items: [
          "The sources it searched, by name, so you know the scope.",
          "The closest passages, in case the answer is phrased differently than you expected.",
          "A next step: a workspace or a document that probably holds the answer.",
        ],
      },
      { type: "p", text: "Teams told us it changed how they used the product. Instead of rephrasing a question five times hoping for a better guess, they add the missing document and ask once." },
    ],
  },
  {
    slug: "your-drive-disagrees-with-itself",
    title: "Your drive disagrees with itself",
    excerpt: "Every shared drive holds two versions of the truth somewhere. Contradiction alerts find them before they reach a decision.",
    category: "Product",
    date: "2026-08-28",
    readMinutes: 6,
    author: sigrid,
    cover: "fork",
    body: [
      { type: "p", text: "In one pilot workspace of 18,000 documents, Aurora found 212 pairs of passages that made opposite claims about the same thing. Most were harmless: an old draft, a superseded price. A few were not." },
      { type: "p", text: "Contradiction alerts surface those pairs in answers and in a weekly digest. Each alert shows both claims, their documents and their dates, and lets an admin mark one as current." },
      { type: "figure", cover: "fork", caption: "Two passages, one claim each, with the date that settles which is current." },
      { type: "h2", text: "Why we show both claims" },
      { type: "p", text: "It would be easy to pick the newest document and move on. But newer is not always right: a hurried email can contradict a reviewed policy. Showing both, with dates, leaves the judgement with the person who has the context." },
    ],
  },
  {
    slug: "a-policy-team-of-four",
    title: "How a policy team of four reads 3,000 reports",
    excerpt: "Northlake's policy team used to spend Mondays searching. Now they spend them reading. A look at how they set up Aurora.",
    category: "Customer stories",
    date: "2026-08-07",
    readMinutes: 8,
    author: amara,
    cover: "threshold",
    body: [
      { type: "p", text: "This is a sample customer story. Northlake is a fictional policy institute; the shape of the story is typical of the teams we work with." },
      { type: "p", text: "Four analysts, 3,000 reports in a shared drive, and a weekly brief that had to cite everything it claimed. Before Aurora, most of Monday went on finding the paragraph someone half remembered." },
      { type: "h2", text: "The setup" },
      {
        type: "list",
        items: [
          "One workspace for published reports, one for internal drafts, so answers never mix the two by accident.",
          "Contradiction alerts on, reviewed every Friday by whoever writes the next brief.",
          "The browser extension, for checking a claim in a news article against their own research.",
        ],
      },
      { type: "p", text: "The brief still takes a day to write. The difference is that the day is spent writing." },
    ],
  },
];

/* Auth, 404 and errors ------------------------------------------------------------------- */

export const auth = {
  notWired:
    "This form is a design and is not connected to anything yet. Connect it to your auth provider in src/components/auth/auth-form.tsx.",
  panelQuote: testimonials.items[0],
  signIn: {
    title: "Sign in to Aurora",
    lead: "Welcome back. Pick up where your team left off.",
    submit: "Sign in",
    sso: "Continue with single sign-on",
    forgot: "Forgot your password?",
    switchText: "New to Aurora?",
    switchLink: { label: "Create a workspace", href: "/sign-up" },
  },
  signUp: {
    title: "Create your workspace",
    lead: "Free for up to three people and 500 documents. No card needed.",
    submit: "Create workspace",
    sso: "Continue with single sign-on",
    terms: "By creating a workspace you agree to the terms of service and the data processing agreement.",
    switchText: "Already have a workspace?",
    switchLink: { label: "Sign in", href: "/sign-in" },
    regions: [
      { value: "eu", label: "EU (Frankfurt)" },
      { value: "us", label: "US (Oregon)" },
    ],
  },
  fields: {
    name: "Full name",
    email: "Work email",
    password: "Password",
    passwordHint: "At least 12 characters.",
    workspace: "Workspace name",
    workspaceHint: "Usually your team or company name. You can change it later.",
    region: "Data region",
    regionHint: "Where your documents and answers are stored. This cannot be changed later.",
  },
  errors: {
    name: "Enter your name.",
    email: "Enter a work email address, like name@company.com.",
    password: "Use at least 12 characters.",
    workspace: "Give your workspace a name.",
  },
  pending: "Checking",
};

export const notFound = {
  code: "404",
  title: "Not in our sources",
  lead: "We looked for this page and could not find it. It may have moved, or the link may be mistyped.",
  primary: { label: "Back to the home page", href: "/" },
  secondary: { label: "Read the blog", href: "/blog" },
};

export const errorPage = {
  title: "This page did not load",
  lead: "Something went wrong on our side. Try again, and if it keeps happening, email us and we will look into it.",
  retry: "Try again",
};

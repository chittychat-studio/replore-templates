/*
  content.js: every word, number and link on the site lives here. Edit this file only.
  All of it is SAMPLE content for the template: Quill, its customers, quotes and prices are invented.
  Replace them with your own before you publish.
*/
window.CONTENT = {
  site: {
    name: "Quill",
    email: "hello@quill.example",
    sampleNote: "Sample content: Quill is an invented product for this template.",
  },

  nav: [
    { label: "Product", href: "index.html#product" },
    { label: "Pricing", href: "index.html#pricing" },
    { label: "Changelog", href: "changelog.html" },
  ],
  signIn: { label: "Sign in", href: "https://example.com/sign-in" },
  cta: { label: "Start free", href: "index.html#start" },

  hero: {
    title: "Feedback in. One clear changelog out.",
    intro:
      "Quill collects the notes your team leaves in chat, docs and tickets, and turns them into one dated changelog that customers can actually read.",
    primary: { label: "Start free", href: "#start" },
    secondary: { label: "See a live changelog", href: "changelog.html" },
    note: "Free for up to 5 people. No card needed.",
  },

  // The product picture in the hero: scattered notes settle into one dated entry.
  demo: {
    notes: [
      { from: "Chat", time: "09:14", text: "Export is slow on big files, can it start sooner?" },
      { from: "Ticket 412", time: "10:48", text: "CSV export times out above about 100 MB." },
      { from: "Doc comment", time: "12:30", text: "Could we stream the export as it builds?" },
      { from: "Call notes", time: "14:02", text: "They export every Friday for the board pack." },
    ],
    entry: {
      date: "14 Oct",
      tag: "Improved",
      title: "Exports stream as they build",
      text: "Large CSV exports start downloading at once instead of timing out. Four requests merged.",
      sources: "4 sources",
    },
    list: [
      { date: "09 Oct", tag: "New", title: "Review queue for drafts" },
      { date: "02 Oct", tag: "Fixed", title: "Dates follow your time zone" },
    ],
  },

  steps: {
    title: "Three steps, no new habits.",
    items: [
      { n: "01", title: "Collect", text: "Connect chat, tickets and docs. Quill picks up the notes that mention the product and files them by topic." },
      { n: "02", title: "Review", text: "Merge duplicates, write one line a customer will understand, and ask a teammate to check it." },
      { n: "03", title: "Publish", text: "Ship a dated entry to your public changelog, your in-app panel and an email digest at once." },
    ],
  },

  feature: {
    label: "Review",
    title: "Every entry is read twice before anyone else sees it.",
    text:
      "Drafts wait in a review queue. A teammate signs off, Quill stamps the date, and the entry goes out. Nothing ships half-written.",
    points: [
      { title: "Plain-language check", text: "Flags internal names and ticket numbers before they reach customers." },
      { title: "One source of truth", text: "Each entry links back to every note it came from." },
    ],
    panel: {
      draft: "Draft 18",
      status: "Ready to publish",
      title: "Exports stream as they build",
      body: "Large CSV exports now start downloading straight away, so files over 100 MB no longer time out.",
      reviewers: [
        { name: "R. Okafor", role: "Product", state: "Approved" },
        { name: "T. Lindqvist", role: "Support", state: "Approved" },
        { name: "M. Duarte", role: "Engineering", state: "Waiting" },
      ],
    },
  },

  quote: {
    text: "We used to write release notes the night before. Now they write themselves from the week's feedback, and we just edit.",
    who: "Head of product",
    org: "Sample customer, a 40-person design tools team",
  },

  pricing: {
    title: "Simple pricing.",
    intro: "Every plan includes the public changelog, the in-app panel and email digests. Sample prices, per person per month.",
    monthlyLabel: "Monthly",
    yearlyLabel: "Yearly",
    yearlyNote: "two months free",
    plans: [
      { name: "Free", monthly: 0, yearly: 0, text: "Up to 5 people", cta: "Start free", href: "#start" },
      { name: "Team", monthly: 12, yearly: 10, text: "One product team", cta: "Start free", href: "#start", featured: true },
      { name: "Company", monthly: 24, yearly: 20, text: "Several teams", cta: "Talk to us", href: "mailto:hello@quill.example" },
    ],
    rows: [
      { label: "Changelog entries", values: ["50 a month", "Unlimited", "Unlimited"] },
      { label: "Sources", values: ["Chat only", "Chat, tickets, docs", "Chat, tickets, docs"] },
      { label: "Review queue", values: ["No", "Yes", "Yes"] },
      { label: "Changelogs", values: ["1", "1", "Several"] },
      { label: "Single sign-on and audit history", values: ["No", "No", "Yes"] },
    ],
  },

  faq: {
    title: "Questions.",
    items: [
      { q: "Where does Quill read feedback from?", a: "Chat channels you choose, your ticket tool and shared docs. It only reads what you connect, and you can disconnect a source at any time." },
      { q: "Can we keep some entries private?", a: "Yes. Each entry can go to the public changelog, an internal one, or both." },
      { q: "Can we leave and take our data?", a: "Export every entry and its sources as Markdown or JSON whenever you like." },
      { q: "Is there a free plan?", a: "Teams of up to five people use Quill free, with every Team feature." },
    ],
  },

  start: {
    title: "Write this week's changelog in ten minutes.",
    text: "Start free. Connect one source and see your first draft today.",
    placeholder: "Work email",
    button: "Start free",
    success: "Thanks. Check your inbox for a link to your workspace (sample form, nothing is sent).",
    error: "Enter a work email, like name@company.com.",
  },

  footer: {
    links: [["Product", "index.html#product"], ["Pricing", "index.html#pricing"], ["Changelog", "changelog.html"], ["Contact", "mailto:hello@quill.example"]],
    legal: "Quill. Sample content for the Quiet template by Cardzo.",
  },

  // The inner page: Quill's own changelog, as a customer would see it.
  changelog: {
    title: "Changelog",
    intro: "What changed in Quill, newest first. Sample entries.",
    filters: ["All", "New", "Improved", "Fixed"],
    entries: [
      { date: "2026-10-14", month: "October 2026", tag: "Improved", title: "Exports stream as they build", text: "Large CSV exports start downloading at once instead of timing out. Files over 100 MB now finish." },
      { date: "2026-10-09", month: "October 2026", tag: "New", title: "Review queue for drafts", text: "Drafts wait for a teammate's sign-off before they publish. Pick reviewers per changelog." },
      { date: "2026-10-02", month: "October 2026", tag: "Fixed", title: "Dates follow your time zone", text: "Entry dates now show in the reader's time zone instead of the server's." },
      { date: "2026-09-24", month: "September 2026", tag: "New", title: "Email digest", text: "Readers can get a weekly email with the entries they missed." },
      { date: "2026-09-16", month: "September 2026", tag: "Improved", title: "Faster search", text: "Search across entries and their sources returns in under a second on large workspaces." },
      { date: "2026-09-03", month: "September 2026", tag: "Fixed", title: "Duplicate notes from edited messages", text: "Editing a chat message no longer files the same note twice." },
    ],
    empty: "No entries of this kind yet.",
  },

  notFound: {
    title: "Nothing here.",
    text: "This page moved or never existed. The changelog and the home page are still where they were.",
    links: [["Home", "index.html"], ["Changelog", "changelog.html"]],
  },
};

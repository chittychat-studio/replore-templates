/*
  content.js: the one place to edit Fernbank's shared words. The header, footer, lesson path, jargon list,
  plans and questions are rendered from here by js/site.js and js/home.js. Page-specific copy sits in
  the HTML, marked with EDIT: comments, so the pages still read without JavaScript.
  Fernbank is a sample brand. Every amount on the site is an example, not advice.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Fernbank",
  logo: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="var(--butter)" stroke="var(--line)" stroke-width="3"/><path d="M20 30V15" stroke="var(--line)" stroke-width="3" stroke-linecap="round"/><path d="M20 21c-6 0-9-4-9-9 6 0 9 4 9 9Z" fill="var(--mint)" stroke="var(--line)" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 18c0-5 3-8 8-8 0 5-3 8-8 8Z" fill="var(--leaf)" stroke="var(--line)" stroke-width="2.5" stroke-linejoin="round"/></svg>',
  nav: [
    { label: "Lessons", href: "index.html#path", page: "" },
    { label: "Split tool", href: "index.html#split", page: "" },
    { label: "Safety fund", href: "fund.html", page: "fund" },
    { label: "Plans", href: "index.html#plans", page: "" },
    { label: "Questions", href: "index.html#questions", page: "" }
  ],
  cta: { label: "Start free", href: "index.html#plans" },

  // The lesson path on the home page. "card: true" stops get a small card on the road.
  lessons: [
    { n: 1, title: "Read your payslip", time: "6 min", card: true, note: "Gross, net and the lines in between, one row at a time." },
    { n: 2, title: "Where it went last month", time: "8 min" },
    { n: 3, title: "Budgets that bend", time: "9 min", card: true, note: "Three jars instead of thirty categories. Move the lines when life moves." },
    { n: 4, title: "Bills on autopilot", time: "7 min" },
    { n: 5, title: "A safety fund", time: "10 min", card: true, note: "One month of essentials first. Then three. Built in small, boring steps." },
    { n: 6, title: "Good debt, bad debt", time: "9 min" },
    { n: 7, title: "Credit scores, decoded", time: "8 min" },
    { n: 8, title: "What a fund is", time: "10 min", card: true, note: "Thousands of companies in one basket, and why the fee matters more than the name." },
    { n: 9, title: "Your first fund", time: "9 min" },
    { n: 10, title: "The yearly check-up", time: "6 min" }
  ],

  // Jargon to plain English (home page).
  jargon: [
    { word: "Net pay", plain: "What lands in your account after tax and deductions. Plan with this number, never the bigger one." },
    { word: "APR", plain: "The yearly cost of borrowing, fees included. Lower is cheaper. Compare it, not the monthly payment." },
    { word: "Emergency fund", plain: "Money you leave alone for the car repair or the gap between jobs. Boring on purpose." },
    { word: "Index fund", plain: "One purchase that holds a slice of hundreds of companies, so no single one can sink you." },
    { word: "Compound growth", plain: "Growth on top of earlier growth. Slow for years, then surprisingly not slow." },
    { word: "Expense ratio", plain: "The fund's yearly fee as a percentage of what you hold. Small numbers here add up." }
  ],

  plans: [
    {
      name: "Free",
      price: "0",
      per: "forever",
      blurb: "All ten lessons and the split tool. Enough to get your first month in order.",
      items: ["All ten lessons", "The three-jar split tool", "Safety fund planner", "Jargon lookup"],
      action: "Start free",
      href: "#plans"
    },
    {
      name: "Plus",
      price: "4",
      per: "a month",
      blurb: "For when the jars are working and you want a nudge to keep them that way.",
      items: ["Everything in Free", "Monthly check-in on payday", "Goal jars beyond three", "Yearly money review, guided", "Cancel in two taps"],
      action: "Try Plus for 30 days",
      href: "#plans",
      featured: true
    }
  ],

  faq: [
    { q: "Is Fernbank a bank?", a: "No. Fernbank (a sample brand) teaches and plans. Your money stays in your own bank account; the jars are a plan you follow, not accounts we hold." },
    { q: "I earn very little. Is this still for me?", a: "Yes. The split tool works with any amount, and lesson five starts the safety fund at whatever you can spare, even a small sum a week." },
    { q: "Do you tell me what to invest in?", a: "No. Lessons eight and nine explain how funds work and what to compare, so you can choose for yourself or with a regulated adviser." },
    { q: "Why three jars?", a: "Because people keep using three. Bills, life and later is easy to remember on a busy day, and you can rename or add jars on Plus." },
    { q: "Can I cancel Plus?", a: "Any time, in two taps from settings. Your lessons and plans stay on the Free plan." }
  ],

  footer: {
    line: "Money basics for your first pay, in ten small lessons.",
    columns: [
      { title: "Learn", links: [{ label: "Lessons", href: "index.html#path" }, { label: "Jargon", href: "index.html#jargon" }, { label: "Safety fund", href: "fund.html" }] },
      { title: "Tools", links: [{ label: "Split tool", href: "index.html#split" }, { label: "Patience chart", href: "index.html#patience" }, { label: "Plans", href: "index.html#plans" }] },
      { title: "Contact", links: [{ label: "hello@fernbank.example", href: "mailto:hello@fernbank.example" }] }
    ],
    small: "Sample site made with the Fernbank template. Fernbank is a fictional brand. Examples are for learning, not financial advice."
  }
};

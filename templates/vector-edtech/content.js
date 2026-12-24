/*
  content.js: the shared words of the site (brand, menu, footer, plans, questions).
  Edit this file and reload. Page sections (hero, tracks, lesson) keep their words in the page's
  HTML, each marked with an EDIT comment, so the pages still read without JavaScript.

  Everything here is SAMPLE CONTENT. Okapi Learn, its lessons, prices and the sample learner are
  fictional. Replace them before you publish.

  Classic script on purpose: it loads before the modules and also works from disk.
*/
window.SITE = {
  brand: "Okapi Learn",
  logo: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="9" fill="var(--ink)"/><path d="M11 29 21 11l8 18Z" fill="var(--accent)"/><circle cx="27" cy="14" r="4" fill="var(--sun)"/></svg>',
  nav: [
    { label: "How it works", href: "index.html#method", page: "" },
    { label: "Tracks", href: "index.html#tracks", page: "" },
    { label: "Sample lesson", href: "lesson.html", page: "lesson" },
    { label: "Parents", href: "index.html#parents", page: "" },
    { label: "Pricing", href: "index.html#pricing", page: "" }
  ],
  cta: { label: "Start free", href: "index.html#pricing" },

  plans: [
    {
      name: "Free",
      price: "£0",
      per: "for good",
      blurb: "For a student who wants to try the picture method on this week's homework.",
      items: ["40 core visual lessons", "5 weekly challenges", "1 learner", "Works in any browser"],
      action: "Start free", href: "lesson.html"
    },
    {
      name: "Family",
      price: "£12",
      per: "a month",
      blurb: "Every track, up to three learners, and a weekly note for the grown-ups.",
      items: ["All five tracks, every lesson", "Up to 3 learners", "Printable worksheets", "Weekly parent report"],
      action: "Try Family for 14 days", href: "mailto:hello@okapi.example?subject=Family%20plan",
      featured: true
    }
  ],

  faq: [
    { q: "My child already finds maths hard. Will this help?", a: "That is who it is built for. Each idea starts as a picture you can move, so the rule makes sense before it is written as symbols." },
    { q: "Which ages and courses does it cover?", a: "Ages 11 to 16: number, algebra, geometry and the core of physics, chemistry and biology. Each lesson lists the topic it practises." },
    { q: "What do we need to use it?", a: "A laptop, Chromebook or tablet with a recent browser. There is nothing to install." },
    { q: "Can we cancel the Family plan?", a: "Yes, any time from the account page. You keep access until the end of the month you paid for." }
  ],

  footer: {
    art: '<svg viewBox="0 0 120 40" width="120" height="40" aria-hidden="true"><rect x="0" y="8" width="24" height="24" fill="var(--accent)"/><circle cx="46" cy="20" r="12" fill="var(--sun)"/><path d="M70 32 84 8l14 24Z" fill="var(--teal)"/><rect x="104" y="14" width="16" height="12" fill="var(--sky)"/></svg>',
    line: "Maths and science that make sense as pictures first.",
    columns: [
      { title: "Learn", links: [{ label: "Tracks", href: "index.html#tracks" }, { label: "Sample lesson", href: "lesson.html" }, { label: "How it works", href: "index.html#method" }] },
      { title: "Families", links: [{ label: "Parent reports", href: "index.html#parents" }, { label: "Pricing", href: "index.html#pricing" }, { label: "Questions", href: "index.html#faq" }] },
      { title: "Contact", links: [{ label: "hello@okapi.example", href: "mailto:hello@okapi.example" }] }
    ],
    small: "Sample site made with the Okapi template. Okapi Learn is a fictional school."
  }
};

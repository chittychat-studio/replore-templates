/*
  content.js: the shared words of the site (studio name, menu, timetable, prices, footer).
  Edit this file and reload. Page sections keep their words in the HTML, each marked with an
  EDIT comment, so the pages still read without JavaScript.

  Everything here is SAMPLE CONTENT. Clay and Fern, its teachers, classes, prices and address are
  fictional. Photographs are Pixabay demo content (see IMAGES.md). Replace them before you publish.
*/
window.SITE = {
  brand: "Clay and Fern",
  logo: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 34V20a16 16 0 0 1 32 0v14Z" fill="var(--terracotta)"/><path d="M20 34c-1-9 3-16 11-19-1 9-5 15-11 19Z" fill="var(--olive)"/></svg>',
  nav: [
    { label: "Classes", href: "index.html#classes", page: "" },
    { label: "Timetable", href: "timetable.html", page: "timetable" },
    { label: "Teachers", href: "index.html#teachers", page: "" },
    { label: "Prices", href: "index.html#prices", page: "" },
    { label: "Visit", href: "index.html#visit", page: "" }
  ],
  cta: { label: "Book a first class", href: "timetable.html" },

  // kind: slow, yin, clay, beginners. The home page shows Monday to Sunday; the timetable page adds filters.
  classes: {
    slow: { name: "Slow Flow", blurb: "Long holds, steady breath, one pose melting into the next.", length: "75 min" },
    yin: { name: "Yin and Rest", blurb: "Floor poses held for minutes, then a long rest under a blanket.", length: "60 min" },
    clay: { name: "Clay and Breath", blurb: "Thirty minutes of breathing, then thirty at the wheel in the old kiln room.", length: "60 min" },
    beginners: { name: "First Steps", blurb: "The basics, slowly, with plenty of time for questions.", length: "60 min" }
  },
  week: [
    { day: "Mon", items: [{ t: "07:00", k: "slow", who: "Mira" }, { t: "18:30", k: "yin", who: "Joss" }] },
    { day: "Tue", items: [{ t: "09:30", k: "beginners", who: "Ana" }, { t: "19:00", k: "slow", who: "Mira" }] },
    { day: "Wed", items: [{ t: "07:00", k: "slow", who: "Joss" }, { t: "18:00", k: "clay", who: "Mira" }] },
    { day: "Thu", items: [{ t: "12:15", k: "yin", who: "Ana" }, { t: "19:00", k: "beginners", who: "Joss" }] },
    { day: "Fri", items: [{ t: "07:00", k: "slow", who: "Mira" }, { t: "17:30", k: "yin", who: "Ana" }] },
    { day: "Sat", items: [{ t: "09:00", k: "slow", who: "Joss" }, { t: "11:00", k: "clay", who: "Mira" }] },
    { day: "Sun", items: [{ t: "10:00", k: "yin", who: "Ana" }] }
  ],

  prices: [
    { name: "Drop in", price: "£14", note: "One class, any day." },
    { name: "Five classes", price: "£60", note: "Use them within two months." },
    { name: "Monthly", price: "£85", note: "As many classes as you like. Cancel any time." }
  ],

  faq: [],

  footer: {
    art: "",
    line: "Clay and Fern. Slow yoga in an old pottery, 9 Kiln Yard.",
    columns: [
      { title: "Practise", links: [{ label: "Classes", href: "index.html#classes" }, { label: "Timetable", href: "timetable.html" }, { label: "Prices", href: "index.html#prices" }] },
      { title: "Studio", links: [{ label: "Teachers", href: "index.html#teachers" }, { label: "Visit", href: "index.html#visit" }] },
      { title: "Say hello", links: [{ label: "hello@clayandfern.example", href: "mailto:hello@clayandfern.example" }] }
    ],
    small: "Sample site made with the Clay and Fern template. The studio, teachers and prices are fictional. Photographs from Pixabay."
  }
};

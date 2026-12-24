/*
  content.js: the shared words of the site (brand, menu, footer, plans, questions, sample habits).
  Edit this file and reload. Page sections keep their words in the HTML, each marked with an EDIT
  comment, so the pages still read without JavaScript.

  Everything here is SAMPLE CONTENT. Mochi, its habits, prices and store links are fictional.
  Replace them before you publish. Classic script on purpose: it loads before the modules.
*/
window.SITE = {
  brand: "Mochi",
  logo: '<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="23" rx="16" ry="13" fill="var(--peach)"/><ellipse cx="15" cy="18" rx="5" ry="3" fill="var(--bg)" opacity=".55"/></svg>',
  nav: [
    { label: "How it works", href: "index.html#how", page: "" },
    { label: "Your week", href: "index.html#week", page: "" },
    { label: "Widgets", href: "index.html#widgets", page: "" },
    { label: "Try it", href: "try.html", page: "try" },
    { label: "Pricing", href: "index.html#pricing", page: "" }
  ],
  cta: { label: "Get Mochi", href: "index.html#get" },

  // Sample habits shown on the phone, the week tray and the try page. colour: peach, butter, mint, lilac
  habits: [
    { name: "Water", when: "Morning", colour: "peach", days: [1, 1, 1, 1, 1, 1, 0] },
    { name: "Walk outside", when: "Midday", colour: "mint", days: [1, 1, 0, 1, 1, 1, 0] },
    { name: "Read 10 pages", when: "Evening", colour: "butter", days: [1, 1, 1, 1, 1, 0, 0] },
    { name: "Stretch", when: "Night", colour: "lilac", days: [1, 0, 1, 1, 1, 1, 0] }
  ],

  plans: [
    { name: "Free", price: "£0", per: "for good", blurb: "Everything you need for a few steady habits.", items: ["Up to 3 habits", "The week tray", "One home screen widget", "Data stays on your phone"], action: "Download free", href: "#get" },
    { name: "Plus", price: "£3", per: "a month, or £24 a year", blurb: "For a fuller shelf and every widget.", items: ["Unlimited habits", "Every clay colour and shape", "All widget sizes", "Sync between your devices"], action: "Try Plus free for 7 days", href: "#get", featured: true }
  ],

  faq: [
    { q: "What happens if I miss a day?", a: "Nothing dramatic. The pebble for that day stays unpolished and the next one carries on. There are no broken streaks and no red badges." },
    { q: "Does Mochi send my data anywhere?", a: "On the Free plan everything stays on your phone. Plus syncs your habits between your own devices, encrypted, and nothing else." },
    { q: "Which phones does it run on?", a: "Recent iPhones and Android phones. The widgets need iOS 17 or Android 12 and later." },
    { q: "Can I cancel Plus?", a: "Yes, from your app store account at any time. Your habits stay, and you keep Plus until the end of the period you paid for." }
  ],

  footer: {
    art: '<span class="clay-row" aria-hidden="true"><i class="pb pb--peach"></i><i class="pb pb--butter"></i><i class="pb pb--mint"></i><i class="pb pb--lilac"></i></span>',
    line: "Small habits, shaped by hand.",
    columns: [
      { title: "App", links: [{ label: "How it works", href: "index.html#how" }, { label: "Widgets", href: "index.html#widgets" }, { label: "Try it in the browser", href: "try.html" }] },
      { title: "Plans", links: [{ label: "Pricing", href: "index.html#pricing" }, { label: "Questions", href: "index.html#faq" }] },
      { title: "Contact", links: [{ label: "hello@mochi.example", href: "mailto:hello@mochi.example" }] }
    ],
    small: "Sample site made with the Mochi template. Mochi is a fictional app; the store buttons are placeholders."
  }
};

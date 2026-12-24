/*
  content.js: every shared word and sample number for Hearth lives here (EDIT this file first).
  Hearth, its housemates, prices and dates are sample content for the template.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Hearth",
  logo: '<svg class="logo" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><ellipse cx="16" cy="27" rx="13" ry="3.5" fill="#A8DBC5"/><rect x="7" y="13" width="18" height="13" rx="3.5" fill="#FFF1DE" stroke="#3A2340" stroke-width="2"/><path d="M4.5 15 16 5.5 27.5 15" fill="none" stroke="#F4A98A" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="13.5" y="18" width="5" height="8" rx="2" fill="#7FBFA4"/></svg>',
  nav: [
    { label: "How setup works", href: "index.html#how", page: "" },
    { label: "Chores", href: "index.html#chores", page: "" },
    { label: "Groceries", href: "index.html#groceries", page: "" },
    { label: "Bills", href: "index.html#bills", page: "" },
    { label: "Pricing", href: "index.html#pricing", page: "" }
  ],
  cta: { label: "Set up your home", href: "setup.html" },

  // Housemate colours, in the order new people are added
  colours: ["#F4A98A", "#B9D3F0", "#F6D776", "#A8DBC5", "#C9A7D6", "#E98E72"],

  // The setup flow (hero card and setup.html)
  setup: {
    name: "Elm Street",
    mates: ["Maya", "Sam", "Liam"],
    rooms: 3,
    chores: ["Dishes", "Bins", "Bathroom", "Hoovering", "Plants", "Recycling"],
    picked: ["Dishes", "Bins", "Bathroom"]
  },
  steps: [
    { n: 1, title: "Name your home", text: "A name everyone recognises, so invites land with the right people." },
    { n: 2, title: "Add housemates", text: "Send each person a link. They join with their own account." },
    { n: 3, title: "Count the rooms", text: "Rooms set the bill split if you share by size, and who cleans what." },
    { n: 4, title: "Pick the chores", text: "Choose the jobs your house actually does. Hearth rotates them weekly." },
    { n: 5, title: "Move in", text: "The first rota starts on Monday. Nobody has to be the one who asks." }
  ],

  // Chores section (sample house)
  house: ["Maya", "Sam", "Liam", "Noor"],
  rota: [
    { job: "Kitchen wipe-down", who: "Maya", when: "Today", done: true },
    { job: "Bins and recycling out", who: "Liam", when: "Tue night", done: false },
    { job: "Bathroom", who: "Sam", when: "Saturday", done: false },
    { job: "Hoover the hall and stairs", who: "Noor", when: "Sunday", done: false }
  ],
  bonus: "Clean out the fridge",

  // Groceries (sample shared list)
  groceries: [
    { item: "Oat milk, two cartons", who: "Maya", done: true },
    { item: "Sourdough loaf", who: "Sam", done: true },
    { item: "Dish soap", who: "Noor", done: false },
    { item: "Olive oil", who: "Liam", done: false },
    { item: "Bin bags (the big ones)", who: "Maya", done: false }
  ],

  // Bills (sample month). Room sizes in square metres, used for the by-room split.
  bills: {
    total: 1840, month: "November",
    lines: [{ k: "Rent", v: 1560 }, { k: "Energy", v: 165 }, { k: "Internet", v: 45 }, { k: "Water", v: 70 }],
    rooms: { Maya: 14, Sam: 11, Liam: 11, Noor: 9 }
  },

  plans: [
    { name: "Free", price: "£0", per: "for good", blurb: "For a home of up to four people.", items: ["Chore rota and spinner", "Shared grocery list", "Even bill split", "One home"], cta: "Set up free" },
    { name: "Hearth Plus", price: "£4", per: "a month per home, not per person", blurb: "For bigger houses and fair splits.", items: ["Up to ten housemates", "Split by room size", "Bill reminders and receipts", "Move-out handover"], cta: "Try Plus for a month", featured: true }
  ],

  faq: [
    { q: "What happens when someone moves out?", a: "Mark their last day. Hearth settles their share of any open bills, takes them off the rota from that date and keeps the history for everyone else." },
    { q: "Do we all need to install an app?", a: "No. Everyone can use Hearth in a browser. The phone app only adds reminders." },
    { q: "Can we use it just for chores?", a: "Yes. Groceries and bills are optional; switch them off in the house settings." },
    { q: "How does the by-room split work?", a: "Each person pays in proportion to their room's floor area. You can add a fixed shared part for the kitchen and living room." },
    { q: "Who can see what I paid?", a: "Housemates see what each person owes for shared bills. Your own payment details stay with your bank." }
  ],

  footer: {
    line: "Shared homes, fewer awkward notes on the fridge. Sample brand.",
    columns: [
      { title: "Hearth", links: [{ label: "Set up a home", href: "setup.html" }, { label: "Chores", href: "index.html#chores" }, { label: "Bills", href: "index.html#bills" }, { label: "Pricing", href: "index.html#pricing" }] },
      { title: "Help", links: [{ label: "Moving out", href: "index.html#faq-title" }, { label: "Privacy", href: "https://example.com/privacy" }, { label: "Contact", href: "mailto:hello@hearth.example" }] }
    ],
    small: "Hearth is a sample brand. Names, prices and dates are sample content."
  }
};

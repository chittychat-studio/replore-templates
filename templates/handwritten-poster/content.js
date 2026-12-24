/*
  content.js: the shared words of the site (event name, menu, line-up, tickets, notes, footer).
  Edit this file and reload. Page sections keep their words in the HTML, each marked with an EDIT
  comment, so the pages still read without JavaScript.

  Everything here is SAMPLE CONTENT. Low Hum, the bands, the venue and the prices are fictional.
  Photographs are Pixabay demo content (see IMAGES.md). Replace them before you publish.
*/
window.SITE = {
  brand: "Low Hum",
  logo: "",
  nav: [
    { label: "Line-up", href: "index.html#lineup", page: "" },
    { label: "The night", href: "index.html#night", page: "" },
    { label: "Getting there", href: "index.html#there", page: "" },
    { label: "Notes", href: "index.html#notes", page: "" }
  ],
  cta: { label: "Get tickets", href: "tickets.html" },

  lineup: [
    { t: "7:30", band: "Pale Gantry", note: "slow guitar drone and tape hiss", aside: "warm up the ears" },
    { t: "8:20", band: "Red Thread", note: "four-piece post-punk from the canal end", aside: "45 min set" },
    { t: "9:15", band: "Glass Kestrel", note: "two voices, tape loops and a cheap synth", aside: "bring a friend" },
    { t: "10:15", band: "Dead Herring", note: "loud, hypnotic, two drummers", aside: "earplugs at the bar", headline: true }
  ],

  tickets: [
    { id: "standard", name: "Standard", price: 12, was: 15, perks: ["All four bands", "A folded paper programme", "Re-entry wristband"] },
    { id: "supporter", name: "Supporter", price: 20, perks: ["Everything in Standard", "A screen-printed poster", "£8 extra goes straight to the bands"] }
  ],

  notes: [
    { title: "18+ only?", text: "Yes. Bring photo ID; the door staff do check.", aside: "no exceptions" },
    { title: "Step-free?", text: "Level entrance from Dock Road, flat floor and an accessible toilet by the stage.", aside: "ask at the door" },
    { title: "Cloakroom?", text: "No cloakroom, but there are coat hooks along the back wall.", aside: "travel light" },
    { title: "Can I pop out?", text: "Yes, with your wristband. Please keep it quiet on the lane after 10pm.", aside: "neighbours" },
    { title: "Refunds?", text: "Full refund up to 48 hours before doors. After that, pass your ticket to a friend.", aside: "no resale mark-up" }
  ],

  faq: [],

  footer: {
    art: "",
    line: "Low Hum, one night of new bands. The Tin Shed, Dock Road.",
    columns: [
      { title: "The night", links: [{ label: "Line-up", href: "index.html#lineup" }, { label: "Getting there", href: "index.html#there" }, { label: "Notes", href: "index.html#notes" }] },
      { title: "Tickets", links: [{ label: "Buy tickets", href: "tickets.html" }, { label: "Refunds", href: "index.html#notes" }] },
      { title: "Contact", links: [{ label: "hello@lowhum.example", href: "mailto:hello@lowhum.example" }] }
    ],
    small: "Sample site made with the Low Hum template. The event, bands and venue are fictional. Photographs from Pixabay."
  }
};

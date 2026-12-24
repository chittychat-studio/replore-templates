/*
  content.js: the shared words of the site (gallery name, menu, works, footer, questions).
  Edit this file and reload. Page sections keep their words in the HTML, each marked with an
  EDIT comment, so the pages still read without JavaScript.

  Everything here is SAMPLE CONTENT. Hollow Moon Gallery, Ines Varga and the other artists,
  the works, dates, prices and the address are fictional. The artworks are renders made for
  this template over Pixabay photographs (see IMAGES.md). Replace them before you publish.
*/
window.SITE = {
  brand: "Hollow Moon",
  logo: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M24 9a12 12 0 0 1 0 22 15 15 0 0 0 0-22Z" fill="currentColor"/></svg>',
  nav: [
    { label: "Exhibition", href: "exhibition.html", page: "exhibition" },
    { label: "Works", href: "index.html#works", page: "" },
    { label: "Coming next", href: "index.html#next", page: "" },
    { label: "Visit", href: "index.html#visit", page: "" }
  ],
  cta: { label: "Book a visit", href: "index.html#visit" },

  // The works in the current exhibition. The home page shows all six; the exhibition page shows
  // each with its room text.
  works: [
    { n: "01", slug: "door", title: "Door for a Low Tide", year: "2026", medium: "Oil on linen", size: "160 x 200 cm", img: "assets/works/door.webp", w: 900, h: 1125, text: "A door left standing after the house has gone. At low tide the light behind it is still on." },
    { n: "02", slug: "arch", title: "A Gate for the Sun", year: "2025", medium: "Oil on linen", size: "150 x 150 cm", img: "assets/works/arch.webp", w: 1000, h: 1000, text: "The sun sets through the same arch every evening, and the arch has started to expect it." },
    { n: "03", slug: "stairs", title: "The Patient Staircase", year: "2026", medium: "Oil and wax on linen", size: "160 x 200 cm", img: "assets/works/stairs.webp", w: 900, h: 1125, text: "Fourteen steps that end in a cloud. The staircase does not seem worried about it." },
    { n: "04", slug: "stone", title: "Stone That Learned to Float", year: "2025", medium: "Oil on panel", size: "120 x 90 cm", img: "assets/works/stone.webp", w: 1200, h: 900, text: "A boulder the size of a room hangs over a quiet sea. One small window is lit." },
    { n: "05", slug: "chair", title: "Chair, Ceiling, Evening", year: "2026", medium: "Oil on linen", size: "100 x 125 cm", img: "assets/works/chair.webp", w: 900, h: 1125, text: "A rose chair rests on a ceiling that is not there, in the hour when rooms forget which way is up." },
    { n: "06", slug: "ladder", title: "Ladder to the Second Moon", year: "2026", medium: "Oil on linen", size: "110 x 155 cm", img: "assets/works/ladder.webp", w: 800, h: 1125, text: "Above the clouds a ladder goes on climbing toward a moon that rose twice tonight." }
  ],

  faq: [],

  footer: {
    art: "",
    line: "Hollow Moon Gallery. Calm, strange pictures, in a former boathouse by the water.",
    columns: [
      { title: "Visit", links: [{ label: "Hours and address", href: "index.html#visit" }, { label: "Book a free ticket", href: "index.html#visit" }] },
      { title: "Gallery", links: [{ label: "Current exhibition", href: "exhibition.html" }, { label: "Coming next", href: "index.html#next" }, { label: "Membership", href: "index.html#members" }] },
      { title: "Contact", links: [{ label: "hello@hollowmoon.example", href: "mailto:hello@hollowmoon.example" }] }
    ],
    small: "Sample site made with the Hollow Moon template. The gallery, artists and works are fictional. Sky and sea photographs from Pixabay."
  }
};

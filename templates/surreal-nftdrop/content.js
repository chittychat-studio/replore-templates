/*
  content.js: every word, number, date and image path the Elsewhere template shows. Edit here; the pages read
  window.SITE. Elsewhere, its painter, the drop date, the price and every edition state are SAMPLE DATA, invented
  for this template. Nothing here is a real sale, price or volume.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Elsewhere",
  nav: [
    { label: "Works", href: "index.html#works", page: "works" },
    { label: "What you get", href: "index.html#get", page: "get" },
    { label: "The drop", href: "index.html#drop", page: "drop" },
    { label: "Questions", href: "index.html#questions", page: "questions" },
  ],
  cta: { label: "Remind me", href: "index.html#remind" },

  hero: {
    kicker: "A digital edition by Mara Ilves (sample artist)",
    title: "Sixty-four windows onto somewhere else.",
    dateLabel: "The drop",
    caption: "No. 01 of 64, The Far Zenith",
    scroll: "Scroll to step through",
  },

  // The drop. All dates are UTC. The page works out which stage is live from the visitor's clock.
  drop: {
    sampleDates: true,        // set to false once these are your real dates
    previewFrom: "2026-10-20T18:00:00Z",
    listFrom: "2026-11-01T18:00:00Z",
    opens: "2026-11-14T18:00:00Z",
    hours: 48,
    samplePrice: 40,          // sample price per edition, in the currency below
    currency: "USD",
    maxPerPerson: 3,
    editions: 64,
  },

  statement: {
    label: "From the painter",
    paragraphs: [
      "I paint the same window over and over: one frame, standing on open ground, and a sky behind it that does not belong to the day around it.",
      "There are sixty-four of them. Each exists once, numbered, and stays as it was painted. That is all this is: a set of pictures, and a plain record of who keeps each one.",
    ],
    sign: "Mara Ilves, sample artist",
  },

  skies: [
    { id: "all", label: "All" },
    { id: "dawn", label: "Dawn" },
    { id: "day", label: "Day" },
    { id: "storm", label: "Storm" },
    { id: "night", label: "Night" },
  ],

  // The twelve previewed works. ground and sky are files in assets/img; frame: white | oak | charcoal;
  // shape: tall | square | wide | arch.
  works: [
    { n: 1, title: "The Far Zenith", sky: "night", skyImg: "sky-milkyway", ground: "ground-haze", frame: "white", shape: "tall", note: "Midnight in a morning field." },
    { n: 7, title: "First Departure", sky: "dawn", skyImg: "sky-peach", ground: "ground-ridge", frame: "oak", shape: "arch", note: "The light before anyone is awake." },
    { n: 14, title: "Vapour Wall", sky: "storm", skyImg: "sky-shelf-storm", ground: "ground-flat", frame: "charcoal", shape: "square", note: "A storm that never reaches the sand." },
    { n: 22, title: "Noon, Held", sky: "day", skyImg: "sky-noon", ground: "ground-snow", frame: "white", shape: "tall", note: "Summer at the edge of a frozen morning." },
    { n: 28, title: "A Room of Stars", sky: "night", skyImg: "sky-starfield", ground: "ground-ridge", frame: "charcoal", shape: "tall", note: "No moon, no horizon, only depth." },
    { n: 33, title: "Low Ember", sky: "dawn", skyImg: "sky-ember", ground: "ground-flat", frame: "white", shape: "wide", note: "The last coal of a sunset." },
    { n: 39, title: "Squall Line", sky: "storm", skyImg: "sky-violet-storm", ground: "ground-haze", frame: "oak", shape: "tall", note: "Weather that has somewhere else to be." },
    { n: 45, title: "Fair Weather", sky: "day", skyImg: "sky-fair", ground: "ground-flat", frame: "white", shape: "square", note: "Small clouds, going nowhere." },
    { n: 51, title: "New Moon Hour", sky: "night", skyImg: "sky-night-cloud", ground: "ground-snow", frame: "oak", shape: "arch", note: "Cloud lit from below by a town you cannot see." },
    { n: 56, title: "The Tall Cloud", sky: "day", skyImg: "sky-tower", ground: "ground-ridge", frame: "white", shape: "tall", note: "A cloud taller than the window." },
    { n: 60, title: "Rose Interval", sky: "dawn", skyImg: "sky-rose", ground: "ground-snow", frame: "charcoal", shape: "tall", note: "Ten minutes of pink, kept." },
    { n: 64, title: "Thunderhead", sky: "storm", skyImg: "sky-thunderhead", ground: "ground-ridge", frame: "white", shape: "wide", note: "The last window, and the loudest." },
  ],

  get: [
    { n: "01", title: "The image, at full size", body: "A 6000 by 7500 pixel file of your window, and a smaller one for screens. Yours to keep and download again at any time.", tag: "Image file" },
    { n: "02", title: "A licence to print it at home", body: "Print your window at any size for your own walls. Selling prints or merchandise is not included.", tag: "Personal print licence" },
    { n: "03", title: "A public record that it is yours", body: "Your edition number is written to a public ledger, so anyone can check who keeps No. 07. You can pass it on later if you want to.", tag: "Record of ownership" },
  ],
  getNote: "What you do not get: no promise that it will be worth more, no tokens, no games, no membership. The network charges a small fee to write the record; you see it before you confirm.",

  faq: [
    { q: "Do I need a crypto wallet?", a: "Yes, to hold the record of ownership. If you have never used one, the drop page links to a short guide and a wallet you can set up in a few minutes. Your image and print licence work either way." },
    { q: "How much does it cost?", a: "The artist sets the price before the reminder list opens. The figure on this page is a sample. The network adds a small fee that is shown before you confirm." },
    { q: "Can I print my window?", a: "Yes, at any size, for your own home. Prints for sale need the artist's written permission." },
    { q: "How many can I collect?", a: "Up to three per person while the drop is open, so the sixty-four reach as many people as possible." },
    { q: "Can I sell it later?", a: "You can pass your edition on. Nobody here promises that it will be worth more than you paid, and we would rather you collected it because you want the picture." },
    { q: "What happens when the 48 hours end?", a: "The edition closes for good. Any number not collected stays unissued; no more windows are ever made in this set." },
  ],

  remind: {
    label: "One email",
    title: "Remind me when it opens",
    body: "One message, sixty minutes before the drop opens. No newsletter, no tracking, and your address is deleted after the drop closes.",
  },

  footer: {
    line: "Sixty-four windows by Mara Ilves. Sample site built with the Elsewhere template.",
    columns: [
      { title: "The edition", links: [{ label: "Works", href: "index.html#works" }, { label: "What you get", href: "index.html#get" }, { label: "Edition map", href: "index.html#map" }] },
      { title: "Help", links: [{ label: "Questions", href: "index.html#questions" }, { label: "hello@elsewhere.example", href: "mailto:hello@elsewhere.example" }] },
    ],
    small: "Elsewhere, Mara Ilves, the dates, the price and every edition state on this site are sample data invented for this template.",
  },
};

// Sample dates only: once the sample drop has passed, move it on in whole weeks so the page always shows a drop ahead.
(function () {
  const d = window.SITE.drop, week = 7 * 864e5;
  if (!d.sampleDates) return;
  const late = Date.now() - (Date.parse(d.opens) - 10 * 864e5);
  if (late <= 0) return;
  const by = Math.ceil(late / week) * week;
  for (const k of ["previewFrom", "listFrom", "opens"]) d[k] = new Date(Date.parse(d[k]) + by).toISOString();
})();

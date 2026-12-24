/*
  content.js: every word, number and link on the site lives here. Edit this file only.
  All of it is SAMPLE content for the template: the conference, the people, the venue, the
  prices and the times are invented. Replace them with your own before you publish.

  Portraits are drawn in code from `portrait`: a list of shapes on a 4 x 4 grid.
    ["b", col, row, w, h]  black block      ["r", col, row, w, h]  red block
    ["g", col, row, w, h]  grey block       ["c", col, row, size]  red circle
  Columns and rows run 0 to 3. No photographs of people are used.
*/
window.CONTENT = {
  site: {
    name: "Grid 26",
    edition: "Edition 04",
    tagline: "Typography and code, two days in Zurich",
    city: "Zurich",
    dates: "24 to 25 October 2026",
    datesShort: "Oct 24-25",
    venue: "Halle 7, Zurich-West",
    email: "hello@grid26.example",
    sampleNote: "Sample content: Grid 26 is an invented conference for this template.",
  },

  nav: [
    { n: "01", label: "Speakers", href: "index.html#speakers" },
    { n: "02", label: "Timetable", href: "index.html#timetable" },
    { n: "03", label: "Venue", href: "index.html#venue" },
    { n: "04", label: "Tickets", href: "index.html#tickets" },
    { n: "05", label: "FAQ", href: "index.html#faq" },
  ],
  ticketCta: { label: "Get a ticket", href: "index.html#tickets" },

  hero: {
    kicker: ["Edition 04", "A conference on grids, type and the code that sets them"],
    coords: "47.3891 N, 8.5172 E",
    title: ["Grids, type", "and the code", "between."],
    dateLabel: "Two days",
    date: "24.10 to 25.10",
    year: "2026",
    place: "Zurich, Switzerland",
    intro:
      "Sixteen talks and four workshops on layout systems, variable type and the tools that put them on screen. One room, one track, no parallel sessions to choose between.",
    primary: { label: "Get a ticket", href: "#tickets" },
    secondary: { label: "See the timetable", href: "#timetable" },
    seats: { label: "Seats", total: 600, sold: 412, note: "Sample figure" },
  },

  speakersIntro:
    "Eight designers, type engineers and teachers, each with one talk and one workshop hour. All names are sample people.",
  speakers: [
    { n: "01", role: "Keynote", name: "Ines Haldimann", org: "Type studio, Basel", talk: "A grid is a promise to the reader", portrait: [["b", 0, 0, 2, 4], ["r", 2, 2, 2, 2], ["g", 2, 0, 1, 1]] },
    { n: "02", role: "Talk", name: "Tomas Reller", org: "Interface lead, Lausanne", talk: "Twelve columns and why we stopped at nine", portrait: [["b", 1, 1, 3, 3], ["c", 0, 0, 2], ["g", 0, 3, 1, 1]] },
    { n: "03", role: "Case study", name: "Mara Okonkwo-Ruf", org: "Wayfinding office, Bern", talk: "Signs that survive a renovation", portrait: [["r", 0, 0, 4, 1], ["b", 0, 1, 1, 3], ["g", 2, 2, 2, 2]] },
    { n: "04", role: "Talk", name: "Jun Aebischer", org: "Variable fonts, Zurich", talk: "One file, eleven weights, zero layout shift", portrait: [["b", 0, 0, 4, 2], ["c", 2, 2, 2], ["g", 0, 3, 2, 1]] },
    { n: "05", role: "Talk", name: "Lea Fontana", org: "Data newsroom, Lugano", talk: "Charts on a baseline grid", portrait: [["g", 0, 0, 2, 2], ["b", 2, 0, 2, 4], ["r", 0, 2, 1, 2]] },
    { n: "06", role: "Workshop", name: "Henrik Vaal", org: "Research engineer, Oslo", talk: "Layout solvers for the browser", portrait: [["r", 1, 0, 2, 2], ["b", 0, 2, 4, 2], ["g", 3, 0, 1, 1]] },
    { n: "07", role: "Research", name: "Sibylle Marti", org: "Design school, Zurich", talk: "Teaching the grid to first years", portrait: [["b", 0, 0, 1, 4], ["b", 2, 0, 1, 4], ["c", 1, 1, 2]] },
    { n: "08", role: "Closing", name: "Paolo Crivelli", org: "Signage studio, Como", talk: "Typesetting a station in a weekend", portrait: [["g", 0, 2, 4, 2], ["r", 0, 0, 2, 2], ["b", 2, 0, 2, 2]] },
  ],

  statement: {
    label: "Why one track",
    words: ["One room", "one track"],
    text:
      "Nobody at Grid 26 has to choose between two talks. Every session happens once, in front of everyone, so the conversation at lunch is about the same ideas.",
    note: "Seats are unreserved. Come early for the front rows.",
  },

  timetableIntro:
    "Talks run 40 minutes with 5 for questions. Mornings are for ideas, afternoons for the work itself. Times are Central European Summer Time.",
  days: [
    {
      id: "day1", label: "Day 01", date: "Fri 24 Oct", title: "Systems",
      note: "Grids, rhythm and the rules behind a layout.",
      slots: [
        { time: "08:30", kind: "Doors", title: "Registration and coffee", who: "Ground floor, Halle 7" },
        { time: "09:30", kind: "Keynote", title: "A grid is a promise to the reader", who: "Ines Haldimann" },
        { time: "10:30", kind: "Talk", title: "Twelve columns and why we stopped at nine", who: "Tomas Reller" },
        { time: "11:30", kind: "Break", title: "Long lunch in the yard", who: "Two hours, on the house" },
        { time: "13:30", kind: "Case study", title: "Signs that survive a renovation", who: "Mara Okonkwo-Ruf" },
        { time: "14:30", kind: "Talk", title: "Charts on a baseline grid", who: "Lea Fontana" },
        { time: "16:00", kind: "Workshop", title: "Build a modular grid in CSS", who: "Room B, 40 seats", highlight: false },
      ],
    },
    {
      id: "day2", label: "Day 02", date: "Sat 25 Oct", title: "Code",
      note: "Type engines, layout solvers and shipping it.",
      slots: [
        { time: "09:00", kind: "Talk", title: "One file, eleven weights, zero layout shift", who: "Jun Aebischer" },
        { time: "10:00", kind: "Workshop", title: "Layout solvers for the browser", who: "Henrik Vaal" },
        { time: "11:30", kind: "Research", title: "Teaching the grid to first years", who: "Sibylle Marti" },
        { time: "12:30", kind: "Break", title: "Lunch and the poster wall", who: "Upper gallery" },
        { time: "14:00", kind: "Panel", title: "What the grid cannot do", who: "All speakers" },
        { time: "15:30", kind: "Closing", title: "Typesetting a station in a weekend", who: "Paolo Crivelli" },
        { time: "17:30", kind: "Party", title: "Closing evening by the river", who: "Drinks and a printed poster for everyone", highlight: true },
      ],
    },
  ],

  venue: {
    intro:
      "Halle 7 is a former print works in Zurich-West: one long hall, north light and a yard for lunch. Ten minutes on foot from the main station.",
    mapLabel: "Zurich-West, site plan",
    pin: "Halle 7",
    notes: [
      { n: "01", title: "One room", text: "600 seats on a single raked floor, so every talk is in front of everyone." },
      { n: "02", title: "Step-free", text: "Level entry, lifts to the gallery and four wheelchair places in the front row." },
      { n: "03", title: "Quiet room", text: "A room off the gallery with no screens, for a break from the crowd." },
    ],
    address: ["Halle 7", "Sample street 12", "8005 Zurich"],
    travel: [
      { label: "Tram", value: "Lines 4 and 13, Escher-Wyss-Platz" },
      { label: "Train", value: "Main station, 10 minutes on foot" },
      { label: "Airport", value: "14 minutes by train" },
    ],
  },

  ticketsIntro:
    "Every ticket covers both days, lunch, the printed programme and the recordings. Prices are in Swiss francs and include VAT. Sample prices.",
  tickets: [
    {
      tier: "Tier 01", name: "Student", price: "180", note: "With a valid student card",
      items: ["Both conference days", "Lunch and coffee", "Printed programme", "Recordings after the event"],
      cta: "Choose Student",
    },
    {
      tier: "Tier 02", name: "Standard", price: "680", note: "For working designers and engineers", featured: true, flag: "Most chosen",
      items: ["Everything in Student", "One workshop seat of your choice", "Closing evening by the river", "Grid 26 poster, printed in two colours"],
      cta: "Choose Standard",
    },
    {
      tier: "Tier 03", name: "Studio", price: "2,400", note: "Five people from one team",
      items: ["Five Standard tickets", "A reserved row", "One invoice for the team", "Swap names until the day before"],
      cta: "Choose Studio",
    },
  ],

  faqIntro: "Practical answers. Write to us for anything not covered here.",
  faq: [
    { q: "What language are the talks in?", a: "English. Slides and the printed programme are in English, with the venue signs in German and English." },
    { q: "Can I pass my ticket on?", a: "Yes, free of charge until 10 October. After that, write to us and we will move the name for you." },
    { q: "Is there a refund?", a: "A full refund up to 30 days before the event. After that, you can pass the ticket on instead." },
    { q: "Will the talks be recorded?", a: "Every talk is filmed and sent to ticket holders within two weeks. Workshops are not recorded." },
    { q: "Is there a code of conduct?", a: "Yes. It applies to everyone in the building and at the closing evening, and a named person on site handles reports." },
    { q: "Do you offer group prices?", a: "The Studio ticket covers teams of five. For larger groups, write to us and we will set up an invoice." },
  ],

  contact: {
    label: "Press and partners",
    title: "Questions about speaking, press or partnering?",
    cta: "Write to the team",
  },

  footer: {
    blurb: "Two days on grids, type and the code that sets them. Sample conference for the Grid template.",
    columns: [
      { title: "Programme", links: [["Speakers", "index.html#speakers"], ["Timetable", "index.html#timetable"], ["Full programme", "programme.html"]] },
      { title: "Visit", links: [["Venue", "index.html#venue"], ["Tickets", "index.html#tickets"], ["FAQ", "index.html#faq"]] },
      { title: "Contact", links: [["hello@grid26.example", "mailto:hello@grid26.example"], ["Code of conduct", "programme.html#conduct"]] },
    ],
    legal: "Grid 26. Sample content. Template by Cardzo.",
  },

  programme: {
    title: "The full programme",
    intro: "Every session across both days, with a short note on each. Filter by kind of session.",
    filters: ["All", "Talk", "Workshop", "Keynote", "Case study", "Research", "Panel"],
    abstracts: {
      "A grid is a promise to the reader": "Why a fixed structure frees the reader to look at the work, and how to keep that promise across a hundred screens.",
      "Twelve columns and why we stopped at nine": "A product team's two-year move to a nine-column grid, with the parts that went wrong.",
      "Signs that survive a renovation": "Wayfinding systems built on modules, so a new wing does not mean a new sign family.",
      "Charts on a baseline grid": "Setting axis labels, legends and notes on the same rhythm as the text around them.",
      "Build a modular grid in CSS": "Hands-on: subgrid, container queries and a baseline you can actually keep. Bring a laptop.",
      "One file, eleven weights, zero layout shift": "Variable fonts in production: subsetting, fallbacks with matched metrics, and loading order.",
      "Layout solvers for the browser": "Constraint solving for layouts that CSS alone cannot express, and when not to bother.",
      "Teaching the grid to first years": "What students get wrong about grids in week one, and the exercises that fix it.",
      "What the grid cannot do": "All eight speakers on the limits of systems, moderated from the floor.",
      "Typesetting a station in a weekend": "A temporary signage system for a rail station, designed and printed in 48 hours.",
    },
    conductTitle: "Code of conduct",
    conduct:
      "Grid 26 is for everyone who cares about type and layout. Harassment of any kind is not accepted. A named person at the front desk takes reports in confidence, and we will act on them during the event.",
  },

  notFound: {
    code: "404",
    title: "This page is off the grid.",
    text: "The link may be old, or the page has moved. The programme and tickets are a click away.",
    links: [["Back to the start", "index.html"], ["Full programme", "programme.html"]],
  },
};

/*
  content.js: every repeated piece of copy on the Big Dot site lives here. Edit it to make the template yours;
  index.html, night.html and 404.html read it as window.CONTENT.
  Big Dot, its venue, acts, prices and times are invented sample content.
*/
window.CONTENT = {
  event: {
    name: "Big Dot",
    tagline: "a pop art party",
    /* The countdown runs to this moment (local time of the visitor's browser). */
    start: "2027-03-13T20:00:00",
    dateLong: "Saturday 13 March 2027",
    dateShort: "13.03.27",
    doors: "Doors 20:00, carriages 02:00",
    venue: "The Old Print Works",
    address: "Unit 4, Ink Lane, Leeds (sample address)",
    email: "hello@bigdot.example",
    footnote: "Big Dot is an invented event. The venue, acts, prices and times on this site are sample content for the Kapow template by Cardzo. Photos are Pixabay demo images, screen-printed in two colours."
  },

  /* The night, panel by panel. colour: yellow, red, cobalt, pink or white. art: a drawn panel from js/art.js, or
     photo: a file in assets/img. size: where the panel sits on the comic page (a, b, c, d, e, f). */
  night: [
    { time: "20:00", title: "Doors", line: "Coats off, dots on. A free fizz for anyone in full costume.", sfx: "Ding dong!", colour: "yellow", art: "door", size: "a" },
    { time: "21:00", title: "The portrait booth", line: "Sit in the big frame and leave as a four-colour print.", sfx: "Click!", colour: "pink", photo: "mirrorball.webp", size: "b" },
    { time: "22:00", title: "The Primaries play", line: "A seven-piece band, loud brass and only songs you know.", sfx: "Wham!", colour: "cobalt", photo: "hands.webp", size: "c" },
    { time: "23:00", title: "Costume parade", line: "Walk the press hall. Three judges, one golden frame.", sfx: "Ta-da!", colour: "red", art: "frame", size: "d" },
    { time: "00:00", title: "The confetti drop", line: "Forty kilos of paper dots from the gantry. Biodegradable, we checked.", sfx: "Kapow!", colour: "white", photo: "confetti.webp", size: "e" },
    { time: "01:30", title: "Last song", line: "One slow one, then everybody out by two.", sfx: "Aww.", colour: "yellow", art: "moon", size: "f" }
  ],

  /* Dress code looks. pattern: dots, stripes or blocks. */
  looks: [
    { id: "dots", name: "All the dots", line: "Ben-Day dots head to toe. Bigger dots, braver you." },
    { id: "stripes", name: "Bold stripes", line: "Two colours, wide stripes, no apologies." },
    { id: "blocks", name: "Colour blocks", line: "Three primaries, cut like a poster." }
  ],
  colours: [
    { id: "red", name: "Pop red", hex: "#FF2E3A" },
    { id: "cobalt", name: "Cobalt", hex: "#2B4BFF" },
    { id: "yellow", name: "Sunflower", hex: "#FFD60A" },
    { id: "pink", name: "Bubblegum", hex: "#FF8AC8" }
  ],

  lineup: [
    { name: "The Primaries", what: "live band, seven piece", time: "22:00", room: "Press hall" },
    { name: "DJ Halftone", what: "records until late", time: "23:15", room: "Press hall" },
    { name: "Benday Brass", what: "a marching band, indoors", time: "00:10", room: "The yard" },
    { name: "MC Splat", what: "hosts the parade", time: "23:00", room: "Press hall" }
  ],

  /* Ticket tiers. Prices are sample prices in pounds. status: "sold" or "on". */
  tickets: [
    { id: "early", name: "Early dot", price: 18, status: "sold", note: "Gone in a day. Thank you." },
    { id: "standard", name: "Standard", price: 24, status: "on", note: "Entry, a fizz on arrival, the confetti drop." },
    { id: "booth", name: "Standard + print", price: 32, status: "on", note: "As standard, plus your framed four-colour booth print to take home." }
  ],
  maxTickets: 6,

  faqs: [
    { q: "Do I have to dress up?", a: "No, but you will want to. There is a dot station by the door with stickers and face-safe paint." },
    { q: "Is it step-free?", a: "Yes. The press hall, the yard, the bar and two toilets are on the ground floor. Tell us if you need a seat kept." },
    { q: "Can I bring a camera?", a: "Phones and small cameras are fine. Please ask before you photograph someone in costume." },
    { q: "Is there food?", a: "Two street kitchens in the yard from 20:00, one fully plant-based. Sample traders." },
    { q: "How old do I need to be?", a: "Eighteen and over. Bring an ID with a photo." }
  ],

  /* The venue map on night.html: rooms with what happens there. */
  rooms: [
    { id: "hall", name: "Press hall", what: "The band, the DJ, the parade and the confetti drop.", when: "22:00 to 02:00" },
    { id: "booth", name: "Portrait booth", what: "The big frame. Queue moves fast; prints in ten minutes.", when: "21:00 to 01:00" },
    { id: "bar", name: "Ink bar", what: "Drinks, soft drinks and the free fizz on arrival.", when: "20:00 to 01:45" },
    { id: "yard", name: "The yard", what: "Street kitchens, Benday Brass and some air.", when: "20:00 to 01:00" },
    { id: "dots", name: "Dot station", what: "Stickers, face-safe paint and someone with a steady hand.", when: "20:00 to 23:00" },
    { id: "cloak", name: "Cloakroom", what: "One pound a coat, all of it to the venue's print school.", when: "20:00 to 02:15" }
  ]
};

/*
  content.js: the one place to edit Casa Anil's words and sample data: menu, rooms, a day here, breakfast,
  rates, getting here and the footer. Rendered by js/site.js, js/home.js and js/rooms.js. Page-only copy sits in
  the HTML, marked with EDIT: comments.
  Casa Anil, Velmora, the rooms, prices and times are sample content.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Casa Anil",
  // the mark: a dyer's vat with one thread (inline SVG, uses currentColor)
  logo: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 13h20l-2.2 12.5a2 2 0 0 1-2 1.5H10.2a2 2 0 0 1-2-1.5Z" fill="currentColor"/><path d="M16 3c-3 3 3 5 0 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  nav: [
    { label: "Rooms", href: "index.html#rooms", page: "" },
    { label: "The house", href: "index.html#house", page: "" },
    { label: "A day here", href: "index.html#day", page: "" },
    { label: "Rates", href: "index.html#rates", page: "" },
    { label: "All rooms", href: "rooms.html", page: "rooms" }
  ],
  cta: { label: "Book a room", href: "rooms.html#request" },

  // rooms: guests is the most the room sleeps; price is per night in the low season (sample, in euros)
  rooms: [
    { id: "dye", name: "The Dye Room", img: "assets/img/room-indigo.webp", w: 1280, h: 859, bed: "Double bed", size: 24, guests: 2, price: 140,
      note: "The old dye store, with a niche in the lime wall and the house's own indigo blanket on the bed.", view: "Onto the lane" },
    { id: "arch", name: "The Arch", img: "assets/img/room-arch.webp", w: 1093, h: 1280, bed: "Double bed under a cotton canopy", size: 30, guests: 2, price: 165,
      note: "One white room under a plaster arch, clay jars on the floor and very little else.", view: "Onto the courtyard" },
    { id: "beams", name: "Beam Suite", img: "assets/img/room-beams.webp", w: 1280, h: 853, bed: "King bed and a sofa bed", size: 38, guests: 4, price: 210,
      note: "Under the old roof beams, with a reading lamp on each side and a stone wall left bare.", view: "Over the roofs to the hills" },
    { id: "garden", name: "Garden Room", img: "assets/img/room-garden.webp", w: 1280, h: 853, bed: "Double bed", size: 26, guests: 2, price: 150,
      note: "Its own door to the arcade and more plants than furniture. Morning sun until ten.", view: "Onto the arcade garden" },
    { id: "linen", name: "Linen Room", img: "assets/img/room-linen.webp", w: 1280, h: 853, bed: "Twin or double", size: 22, guests: 2, price: 125,
      note: "Our smallest room and the quietest, with linen we wash and dry on the roof.", view: "Onto the well" },
    { id: "loft", name: "The Loft", img: "assets/img/room-loft.webp", w: 1280, h: 853, bed: "Double bed and two singles", size: 44, guests: 4, price: 240,
      note: "The top of the house, for a family or two friends who like each other. A desk under the window.", view: "Over the town" }
  ],

  // a day here: five moments, hour on a 24-hour clock (07:00 to 23:00 is the arc the sun travels)
  day: [
    { hour: 7.5, time: "07:30", title: "Bread at the gate", text: "The baker leaves two baskets at the gate. Breakfast starts when the coffee is ready." },
    { hour: 10, time: "10:00", title: "The vats are stirred", text: "Our neighbour still dyes cloth in the back yard. Ask, and she will show you a skein turning blue in the air." },
    { hour: 14.5, time: "14:30", title: "The courtyard goes quiet", text: "Shutters closed, fans on, someone asleep on the bench under the arcade. Nobody books anything for the afternoon." },
    { hour: 18.75, time: "18:45", title: "Up on the roof", text: "The roof terrace faces west over the hills. We bring up a jug of something cold and leave you to it." },
    { hour: 21.5, time: "21:30", title: "Supper under the arcade", text: "Three nights a week, one long table, whatever the market had. Lanterns out at eleven." }
  ],

  breakfast: [
    { item: "Bread from the bakery on the square", note: "Included" },
    { item: "Yoghurt, honey from the hills, fruit from the market", note: "Included" },
    { item: "Eggs any way, with tomatoes and herbs", note: "Included" },
    { item: "Coffee from the pot, fresh mint tea", note: "Included" },
    { item: "Orange juice, squeezed while you wait", note: "4" },
    { item: "Breakfast in your room, on a tray", note: "8" }
  ],

  // rates per night in euros by season (sample); the current season column is marked in the table
  seasons: [
    { id: "low", name: "Low", when: "November to March" },
    { id: "mid", name: "Middle", when: "April to June, October" },
    { id: "high", name: "High", when: "July to September" }
  ],
  rates: {
    dye: [140, 165, 190], arch: [165, 190, 220], beams: [210, 240, 280],
    garden: [150, 175, 200], linen: [125, 145, 165], loft: [240, 275, 320]
  },

  facts: [
    { k: "Rooms", v: "Eleven, around one courtyard and a roof" },
    { k: "Breakfast", v: "7:30 to 11:00, in the arcade" },
    { k: "Getting here", v: "Twelve minutes from Velmora station" }
  ],

  footer: {
    line: "Casa Anil, eleven rooms in an old indigo dyer's house in Velmora.",
    columns: [
      { title: "Stay", links: [{ label: "Rooms", href: "index.html#rooms" }, { label: "All rooms", href: "rooms.html" }, { label: "Rates", href: "index.html#rates" }] },
      { title: "The house", links: [{ label: "A day here", href: "index.html#day" }, { label: "Breakfast", href: "index.html#table" }, { label: "Getting here", href: "index.html#visit" }] },
      { title: "Write", links: [{ label: "stay@casaanil.example", href: "mailto:stay@casaanil.example" }] }
    ],
    small: "Sample site made with the Casa Anil template. The hotel, the town, the rooms, prices and times are fictional. Photographs from Pixabay."
  }
};

/*
  content.js: the one place to edit the album site's words and sample data: artist, menu, tracks (with the
  colour of the sky behind each), editions, tour dates and footer. Rendered by js/site.js, js/home.js and
  js/notes.js. Page-only copy sits in the HTML, marked with EDIT: comments.
  Mira Vale, Salt Hours, Quiet Field Records, venues and prices are sample content.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Mira Vale",
  // the mark: a record half set into the horizon (inline SVG, uses currentColor)
  logo: '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M5 22a12 12 0 0 1 24 0Z" fill="currentColor"/><path d="M2 22h30" stroke="currentColor" stroke-width="1.5"/><circle cx="17" cy="22" r="3.4" fill="var(--accent)"/></svg>',
  nav: [
    { label: "Album", href: "index.html#album", page: "" },
    { label: "Tracks", href: "index.html#tracks", page: "" },
    { label: "Vinyl", href: "index.html#vinyl", page: "" },
    { label: "Tour", href: "index.html#tour", page: "" },
    { label: "Liner notes", href: "notes.html", page: "notes" }
  ],
  cta: { label: "Pre-order", href: "index.html#vinyl" },

  album: { title: "Salt Hours", release: "Out 13 March", label: "Quiet Field Records" },

  // sky: the colour behind the tracklist while that track plays. chord: the notes of its sketch (Hz).
  tracks: [
    { n: 1, title: "Salt Hours", time: "4:12", side: "A", sky: "#E7B79A", chord: [196, 246.9, 293.7, 392], place: "The salt flat, first night", note: "Written in the van with the doors open, the first evening we arrived. Everything else on the record came from waiting for this one to make sense.", lines: ["I left the hours out in the salt to dry,", "and nothing came to take them in."] },
    { n: 2, title: "The Lake Forgets", time: "3:48", side: "A", sky: "#D9C7B4", chord: [174.6, 220, 261.6, 329.6], place: "The lake, early morning", note: "One take, at the edge of the water before the wind. The click you hear in the second verse is the salt cracking as the sun warms it.", lines: ["The lake forgets the shape of us", "as soon as we have gone."] },
    { n: 3, title: "Hexagon Weather", time: "5:02", side: "A", sky: "#C9D3DA", chord: [164.8, 207.7, 246.9, 329.6], place: "The flat, noon", note: "Named after the shapes the salt dries into. A drum machine played through a small amplifier left out on the ground.", lines: ["Six sides to every afternoon,", "and all of them the same."] },
    { n: 4, title: "Low Sun, Long Shadow", time: "3:31", side: "A", sky: "#E9C88F", chord: [146.8, 185, 220, 293.7], place: "The road out, evening", note: "The shortest song, and the oldest: the melody is from a voice memo four years before the album.", lines: ["Low sun, long shadow,", "you were taller than the day."] },
    { n: 5, title: "Mirror Ground", time: "4:40", side: "A", sky: "#E4CFC8", chord: [130.8, 164.8, 196, 246.9], place: "The lake, still water", note: "The guitar was recorded twice and played backwards against itself, the way the ground holds the sky after rain.", lines: ["Walk on the mirror ground", "and the clouds walk under you."] },
    { n: 6, title: "Nobody Drives Here", time: "3:55", side: "B", sky: "#D7B8A6", chord: [146.8, 174.6, 220, 261.6], place: "The road, no traffic", note: "Side B opens with forty seconds of the road itself, recorded with the engine off.", lines: ["Nobody drives here after dark,", "the lights are only stars."] },
    { n: 7, title: "White Noon", time: "4:18", side: "B", sky: "#EFE6D6", chord: [196, 246.9, 293.7, 370], place: "The flat, white noon", note: "The brightest song on the record, written on the one day it was too hot to do anything but sit in the shade of the van.", lines: ["White noon, white ground,", "I could not find my own outline."] },
    { n: 8, title: "Flamingo Static", time: "3:27", side: "B", sky: "#E8A9A0", chord: [220, 261.6, 329.6, 392], place: "The lagoon, late afternoon", note: "The birds on the far side of the lagoon were too far away to record, so the synthesizer plays what they sounded like.", lines: ["Static on the water,", "pink against the blue."] },
    { n: 9, title: "Tide Without Water", time: "5:10", side: "B", sky: "#AFC0D0", chord: [123.5, 155.6, 185, 246.9], place: "The lake, six in the evening", note: "Recorded where the photograph in the liner notes was taken. One microphone, left running for an hour; this is the best four minutes.", lines: ["The tide goes out", "and there was never any water."] },
    { n: 10, title: "The Record Sets", time: "6:04", side: "B", sky: "#B7A4C0", chord: [110, 138.6, 164.8, 220], place: "The salt flat, last night", note: "The last song we wrote and the first one people ask about. The record really does set, at the end, if you listen to the run-out groove.", lines: ["And the record sets,", "and the needle lifts, and it is morning."] }
  ],

  editions: [
    { id: "black", name: "Black, 180 g", note: "The standard pressing. Printed inner sleeve with the lyrics.", price: 32 },
    { id: "salt", name: "Salt white", note: "Milky white vinyl, a numbered sleeve, a limited pressing.", price: 36 },
    { id: "sand", name: "Sand marbled", note: "Swirled sand and terracotta. Only from this shop.", price: 38 }
  ],

  tour: [
    { date: "21 Mar", city: "Lisbon", venue: "Sala Branca", status: "on" },
    { date: "24 Mar", city: "Madrid", venue: "Teatro del Pozo", status: "few" },
    { date: "28 Mar", city: "Lyon", venue: "La Saline", status: "on" },
    { date: "02 Apr", city: "Brussels", venue: "Halle aux Sels", status: "sold" },
    { date: "05 Apr", city: "Rotterdam", venue: "Zoutkamer", status: "on" },
    { date: "09 Apr", city: "Hamburg", venue: "Salzhaus", status: "few" },
    { date: "12 Apr", city: "Copenhagen", venue: "Hvide Sal", status: "on" },
    { date: "16 Apr", city: "London", venue: "The Long Room", status: "sold" }
  ],

  // the liner notes page: credits (sample names)
  credits: [
    { role: "Words and music", who: "Mira Vale" },
    { role: "Guitars, synthesizer", who: "Mira Vale, Tomas Reyes" },
    { role: "Bass, field recordings", who: "Ana Lindqvist" },
    { role: "Drums, drum machine", who: "Oren Haddad" },
    { role: "Recorded", who: "On the salt flat and at the lake, over one winter" },
    { role: "Mixed", who: "Tomas Reyes, at home" },
    { role: "Mastered for vinyl", who: "Halftone Cutting Room" },
    { role: "Sleeve photograph", who: "Graded from a stock photograph (see IMAGES.md)" }
  ],

  footer: {
    line: "Salt Hours, the second album by Mira Vale.",
    columns: [
      { title: "Album", links: [{ label: "Tracks", href: "index.html#tracks" }, { label: "Vinyl", href: "index.html#vinyl" }, { label: "Liner notes", href: "notes.html" }] },
      { title: "Live", links: [{ label: "Tour", href: "index.html#tour" }, { label: "Mailing list", href: "index.html#letter" }] },
      { title: "Contact", links: [{ label: "hello@miravale.example", href: "mailto:hello@miravale.example" }] }
    ],
    small: "Sample site made with the Salt Hours template. Mira Vale, the album, the label, venues and prices are fictional. Track previews are sketches played by your browser."
  }
};

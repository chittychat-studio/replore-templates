/*
  content.js: the one file to edit for the band's details. Every page reads its tour dates, songs, lyrics,
  merch and band notes from here (render.js builds the lists). Plain script, so it also works from disk.
  Everything below is sample content: Saltmarsh Radio, the towns, venues, dates and prices are invented.
  Original work for Cardzo. MIT licence.
*/
window.SITE = {
  band: "Saltmarsh Radio",
  record: { title: "Weather for Two", format: "LP, cassette and download", out: "Friday 14 November (sample)", length: "41 min" },

  // Tour. status: "on-sale", "few-left" or "sold-out". kind: "club", "hall" or "festival".
  tour: [
    { day: "Fri", date: "07", month: "Nov", city: "Saltby", venue: "Harbour Hall", kind: "hall", status: "sold-out", note: "Home town. Doors 19:00" },
    { day: "Sat", date: "08", month: "Nov", city: "Wren Harbour", venue: "The Net Loft", kind: "club", status: "few-left", note: "With Lantern Ferry (sample)" },
    { day: "Tue", date: "11", month: "Nov", city: "Greyhaven", venue: "Corn Exchange", kind: "hall", status: "on-sale", note: "Seated balcony" },
    { day: "Wed", date: "12", month: "Nov", city: "Callow Point", venue: "Lifeboat Club", kind: "club", status: "on-sale", note: "Over-14s with an adult" },
    { day: "Fri", date: "14", month: "Nov", city: "Dunmere", venue: "Old Ropeworks", kind: "hall", status: "few-left", note: "Record release night" },
    { day: "Sat", date: "15", month: "Nov", city: "Port Ellery", venue: "St Brannock's Hall", kind: "hall", status: "on-sale", note: "Acoustic first half" },
    { day: "Tue", date: "18", month: "Nov", city: "Lowford", venue: "The Signal Box", kind: "club", status: "on-sale", note: "Small room, standing" },
    { day: "Thu", date: "20", month: "Nov", city: "Ashcombe Quay", venue: "Custom House", kind: "hall", status: "sold-out", note: "Second night added below" },
    { day: "Fri", date: "21", month: "Nov", city: "Ashcombe Quay", venue: "Custom House", kind: "hall", status: "on-sale", note: "Second night" },
    { day: "Sun", date: "23", month: "Nov", city: "Merrow", venue: "Tidewater Arts", kind: "club", status: "on-sale", note: "Early show, 17:00" },
    { day: "Wed", date: "26", month: "Nov", city: "Kestle Bay", venue: "The Pier Ballroom", kind: "hall", status: "few-left", note: "Last chance this year" },
    { day: "Sat", date: "29", month: "Nov", city: "Saltby", venue: "Harbour Hall", kind: "hall", status: "on-sale", note: "Back home to finish" }
  ],
  past: [
    { date: "14 Jun", city: "Greyhaven", venue: "Riverside Stage", note: "First time playing Low Water" },
    { date: "02 May", city: "Wren Harbour", venue: "The Net Loft", note: "Power cut in the encore" },
    { date: "19 Apr", city: "Saltby", venue: "Harbour Hall", note: "Filmed for the live clip" },
    { date: "28 Mar", city: "Dunmere", venue: "Old Ropeworks", note: "Borrowed a bass amp" }
  ],

  // The record. strips: four images from assets/img/strip-*.webp that make that song's sleeve.
  tracks: [
    { n: "01", side: "A", title: "Low Water", time: "3:52", strips: ["cloud", "marsh", "dial", "saltpans"],
      words: ["The tide went out and took the road,", "we waited where the reeds still showed,", "two cups of tea, one radio,", "and nowhere that we had to go."] },
    { n: "02", side: "A", title: "Shipping Forecast Lullaby", time: "4:10", strips: ["dial", "sunset", "keys", "reeds"],
      words: ["Rain later, good, occasionally poor,", "you read it out behind the door,", "I fell asleep at Fair Isle,", "you kept on reading for a while."] },
    { n: "03", side: "A", title: "Weather for Two", time: "3:31", strips: ["saltpans", "cloud", "boardwalk", "marsh"],
      words: ["One umbrella, one bad plan,", "the bus went past us, so we ran,", "if it rains we'll call it ours,", "a weather system built for two."] },
    { n: "04", side: "A", title: "Boardwalk", time: "4:44", strips: ["boardwalk", "reeds", "cloud", "keys"],
      words: ["Every plank a different sound,", "we counted them the long way round,", "and if you slip I'll slip as well,", "the marsh is good at keeping still."] },
    { n: "05", side: "A", title: "Static", time: "2:58", strips: ["keys", "dial", "marsh", "sunset"],
      words: ["Between the stations, something hums,", "a voice that leaves before it comes,", "I turned the dial and found you there,", "a long way off and in the air."] },
    { n: "06", side: "B", title: "Salt in the Lock", time: "3:47", strips: ["marsh", "keys", "saltpans", "dial"],
      words: ["The key won't turn, the door is swollen,", "the winter came and nothing's stolen,", "just salt in the lock and sand in the hall,", "and your coat still hanging on the wall."] },
    { n: "07", side: "B", title: "Lantern Ferry", time: "4:02", strips: ["sunset", "boardwalk", "dial", "cloud"],
      words: ["Last boat at ten, the lights go small,", "the far side doesn't look far at all,", "I'll wave from here, you wave from there,", "the water carries it somewhere."] },
    { n: "08", side: "B", title: "Reed Bed", time: "5:15", strips: ["reeds", "saltpans", "sunset", "boardwalk"],
      words: ["Lie down where the wind can't find us,", "leave the town a mile behind us,", "the reeds will talk, we needn't say,", "a single thing for half the day."] },
    { n: "09", side: "B", title: "Small Hours", time: "3:20", strips: ["cloud", "keys", "reeds", "marsh"],
      words: ["The kettle clicks, the fridge replies,", "a moth is circling the skies", "inside the lampshade, round and round,", "the only traffic in the town."] },
    { n: "10", side: "B", title: "Come Home Dry", time: "5:41", strips: ["saltpans", "marsh", "sunset", "cloud"],
      words: ["Whatever the forecast says tonight,", "leave the porch and the kitchen light,", "I'll take the coast road, take my time,", "and come home dry, and come home dry."] }
  ],

  // Who plays what. The photos are of instruments, not people, so swap in your own.
  members: [
    { name: "Ines Corrie", role: "guitar, voice", img: "band-guitar", note: "writes the words in the back of the van" },
    { name: "Tom Hale", role: "bass", img: "band-bass", note: "also drives, also the sat-nav" },
    { name: "Ruth Ambler", role: "keys, harmonium", img: "band-keys", note: "the one who knows the shipping forecast by heart" },
    { name: "Sol Weekes", role: "drums", img: "band-drums", note: "plays with brushes on the quiet ones" }
  ],

  // Merch. price in EUR (sample). kind picks the drawing: "lp", "tape", "tee" or "tote".
  merch: [
    { id: "lp", kind: "lp", name: "Weather for Two, LP", detail: "180 g black vinyl, printed inner sleeve with all ten lyrics", price: 26 },
    { id: "tape", kind: "tape", name: "Cassette", detail: "Orange shell, J-card folds out into a tour poster", price: 9 },
    { id: "tee", kind: "tee", name: "Tide Table T-shirt", detail: "Heavy cotton, cream, tour dates on the back", price: 22 },
    { id: "tote", kind: "tote", name: "Reed Bed tote", detail: "Canvas, screen printed in marsh green", price: 14 }
  ]
};

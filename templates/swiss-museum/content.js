/*
  content.js: every word, number and photo on the site lives here. Edit this file, not the HTML.
  Formhaus is an invented sample museum. Dates, prices, rooms, objects and accession numbers are sample data.
  Photographs are Pixabay demo content (see IMAGES.md); replace them with your own before you publish.
  Original work for Cardzo. MIT licence.
*/
window.CONTENT = {
  museum: {
    name: "Formhaus",
    place: "Biel",
    address: ["Uhrmacherweg 12", "2502 Biel", "Switzerland"],
    email: "visit@formhaus.example",
    phone: "+41 32 000 00 00",
    building: "Former watch case factory, hall 3, built 1911",
    footnote: "Formhaus is an invented museum. Every exhibition, object, price and date on this site is sample content; the photographs are Pixabay demo images."
  },

  // 0 = Sunday. null = closed.
  hours: [
    { day: "Sunday", open: "10:00", close: "18:00" },
    { day: "Monday", open: null, close: null },
    { day: "Tuesday", open: "10:00", close: "18:00" },
    { day: "Wednesday", open: "10:00", close: "18:00" },
    { day: "Thursday", open: "10:00", close: "20:00", note: "Late" },
    { day: "Friday", open: "10:00", close: "18:00" },
    { day: "Saturday", open: "10:00", close: "18:00" }
  ],

  admission: [
    { id: "adult", label: "Adult", short: "Adult", price: 18 },
    { id: "reduced", label: "Students, seniors, Biel residents", short: "Reduced", price: 12 },
    { id: "child", label: "Under 16", short: "Under 16", price: 0 }
  ],

  current: {
    year: "1957",
    title: "Posters from one year",
    dates: "14 March to 30 August 2027",
    intro: "One hundred and twelve posters, all printed in the same twelve months, hung in the order they went up on the city's walls. Concerts, cheese, trains, a new bridge, an election. The grid was new; the habits were not.",
    catalogue: "Catalogue no. 57-01"
  },

  rooms: [
    { no: "01", name: "January to March", text: "Winter fairs and concert seasons. Most posters are still drawn by hand, lettering included.", minutes: 8, img: "assets/img/ex-frames.webp", cap: "Room 01 the week before the hang" },
    { no: "02", name: "The new grid", text: "Six posters set entirely in one grotesk. The column count is written in pencil on the proofs.", minutes: 10 },
    { no: "03", name: "Printed in this hall", text: "The factory's own press printed forty of the posters in this exhibition. The press stands where it stood.", minutes: 12 },
    { no: "04", name: "Election summer", text: "Two parties, two typefaces, one month of walls. Hung face to face, as they were on the Zentralplatz.", minutes: 9, img: "assets/img/ex-woodtype.webp", cap: "Wood type from the election posters, room 04" },
    { no: "05", name: "October to December", text: "The year ends with the bridge opening and the first poster set in lowercase only.", minutes: 7, img: "assets/img/ex-stair.webp", cap: "The stair down from room 05 to the river path" }
  ],

  exhibitions: [
    { status: "now", dates: "14.03 to 30.08.2027", title: "1957. Posters from one year", line: "One year of posters, hung in the order they went up.", where: "Floor 2, rooms 01 to 05", img: "assets/img/ex-frames.webp", href: "exhibition.html" },
    { status: "now", dates: "Permanent", title: "The typewriter room", line: "Forty machines from the collection, six of them you may type on.", where: "Floor 1, room 07", img: "assets/img/ex-typebars.webp" },
    { status: "next", dates: "18.09.2027 to 10.01.2028", title: "Signs for a city", line: "Street names, platform numbers and the people who drew them.", where: "Floor 2, rooms 01 to 03", img: "assets/img/ex-stair.webp" },
    { status: "next", dates: "05.02 to 24.05.2028", title: "Blank walls", line: "Twelve designers are given one empty wall each and a week.", where: "Floor 3, hall", img: "assets/img/ex-empty.webp" },
    { status: "past", dates: "12.09.2026 to 07.02.2027", title: "Wood and lead", line: "Type cases, composing sticks and the hands that used them.", where: "Floor 1, rooms 04 to 06", img: "assets/img/ex-woodtype.webp" }
  ],

  collection: [
    { acc: "FH-0412", title: "Composing stick with set line", room: "Room 03", year: "c. 1930", material: "Steel, brass, lead type", size: "31 x 5 cm", src: "assets/img/co-stick.webp", w: 888, h: 666, text: "Used in the factory's print shop until the press was sold. The line in the stick was left as it was found." },
    { acc: "FH-0087", title: "Type case, grotesk, 12 point", room: "Room 03", year: "1951", material: "Pine, lead", size: "82 x 42 cm", src: "assets/img/co-case.webp", w: 1040, h: 1300, text: "One of eleven cases bought the year the shop changed from serif to grotesk for its own posters." },
    { acc: "FH-1190", title: "Capitals, sorted for a headline", room: "Room 02", year: "1957", material: "Lead", size: "Line of 22 cm", src: "assets/img/co-lead.webp", w: 1000, h: 666, text: "The capitals for a poster headline, sorted and bound with string, never set." },
    { acc: "FH-0003", title: "Gear train from the cylinder press", room: "Room 03", year: "1924", material: "Cast iron", size: "Ø 64 cm", src: "assets/img/co-press.webp", w: 1200, h: 1200, text: "The press printed posters in this hall from 1924 to 1968. It still turns by hand on the first Sunday of the month." },
    { acc: "FH-2216", title: "Office typewriter keys", room: "Room 07", year: "c. 1955", material: "Steel, glass, celluloid", size: "Keyboard 29 cm", src: "assets/img/co-keys.webp", w: 996, h: 664, text: "From the factory office. The letters most worn are e, n and the full stop." }
  ],

  friends: [
    { name: "Friend", price: 90, per: "a year", items: ["Free entry for one, all year", "Previews the evening before each opening", "The yearly catalogue, posted"] },
    { name: "Household", price: 140, per: "a year", items: ["Free entry for two adults and children", "Previews the evening before each opening", "Two seats at the first-Sunday press demonstration"] }
  ],

  tours: [
    { day: "Thursday", time: "18:30", text: "Curator tour of 1957, in German and French" },
    { day: "Saturday", time: "11:00", text: "Curator tour of 1957, in English" },
    { day: "First Sunday", time: "14:00", text: "The cylinder press runs, room 03" }
  ]
};

/*
  content.js: every word, number and photo on the site lives here. Edit this file, not the HTML.
  Dotty is an invented sample app. Handles, prices, times and comments are sample data.
  Photographs are Pixabay demo content; the site prints them in three inks in the browser (see IMAGES.md).
  Original work for Cardzo. MIT licence.
*/
window.DOTTY = {
  app: {
    name: "Dotty",
    email: "hello@dotty.example",
    footnote: "Dotty is an invented app. Every handle, print, price and comment on this site is sample content; the photographs are Pixabay demo images printed in the browser."
  },

  // Ink sets: three inks each, printed in this order onto paper. angle is the dot screen angle in degrees.
  inks: {
    classic: { name: "Classic", paper: "#FFF8EC", inks: [{ name: "Sunflower", hex: "#FFD21F", angle: 0 }, { name: "Pink", hex: "#FF5DA2", angle: 75 }, { name: "Cobalt", hex: "#2546F0", angle: 15 }] },
    sunset: { name: "Sunset", paper: "#FFF3E4", inks: [{ name: "Butter", hex: "#FFC93C", angle: 0 }, { name: "Tomato", hex: "#FF4B2B", angle: 75 }, { name: "Plum", hex: "#4A1A6B", angle: 15 }] },
    pool: { name: "Pool", paper: "#F4FBFF", inks: [{ name: "Lime", hex: "#C8F04A", angle: 0 }, { name: "Aqua", hex: "#22C7E8", angle: 75 }, { name: "Navy", hex: "#1C2A7A", angle: 15 }] }
  },

  hero: { id: "p1" },

  steps: [
    { no: "01", name: "Shoot", text: "One photo a day. The camera opens once; what you take is what goes up." },
    { no: "02", name: "Pick three inks", text: "Choose an ink set. Each colour becomes its own plate, like a real screen print." },
    { no: "03", name: "Print", text: "The plates go down one by one, a little out of register, the way ink does." },
    { no: "04", name: "Post", text: "Your print lands on your friends' wall at the same time as theirs land on yours." }
  ],

  prints: [
    { id: "p1", src: "assets/img/busstop.webp", handle: "mo", time: "18:42", ink: "classic", group: "friends", caption: "The bus stop that never has a bus", alt: "A yellow bus stop pole on a pavement, seen from above, printed in sunflower, pink and cobalt dots.", reacts: [12, 4, 7] },
    { id: "p2", src: "assets/img/laundrette.webp", handle: "juniper", time: "09:15", ink: "pool", group: "friends", caption: "Sunday wash, machine 6", alt: "A row of yellow washing machines with round glass doors.", reacts: [8, 9, 2] },
    { id: "p3", src: "assets/img/fruit.webp", handle: "tae", time: "11:03", ink: "sunset", group: "nearby", caption: "Oranges two for one", alt: "Heaps of oranges and pomegranates on a market stall with handwritten price signs.", reacts: [15, 3, 6] },
    { id: "p4", src: "assets/img/bikes.webp", handle: "rosa.b", time: "13:20", ink: "classic", group: "friends", caption: "Four bikes, nobody riding", alt: "A row of white bicycles with brown saddles parked together.", reacts: [5, 11, 4] },
    { id: "p5", src: "assets/img/cornershop.webp", handle: "kit", time: "16:58", ink: "pool", group: "nearby", caption: "Corner shop, still open", alt: "A corner shop with crates of fruit outside and boards in the window.", reacts: [3, 6, 9] },
    { id: "p6", src: "assets/img/buslane.webp", handle: "dev", time: "08:01", ink: "sunset", group: "friends", caption: "Late again, as promised", alt: "The word BUS painted in white on a dark road lane.", reacts: [21, 2, 5] },
    { id: "p7", src: "assets/img/bike-wall.webp", handle: "ifeoma", time: "19:30", ink: "classic", group: "nearby", caption: "Someone painted the wheels", alt: "A green bicycle against a stone wall, its wheels painted like watermelon slices.", reacts: [9, 14, 3] },
    { id: "p8", src: "assets/img/lanterns.webp", handle: "lou", time: "21:12", ink: "sunset", group: "nearby", caption: "The lamp shop at closing", alt: "Paper lanterns glowing inside a narrow shop doorway with a bicycle in front.", reacts: [6, 5, 12] }
  ],

  comments: {
    p1: [["juniper", "Waited there for 40 minutes on Tuesday."], ["dev", "The pink in this one is perfect."], ["kit", "Print it for the zine please."]],
    p2: [["mo", "Machine 6 eats socks."], ["rosa.b", "Love the aqua."]],
    p3: [["lou", "Two for one where?"], ["tae", "Saturday market, stall at the end."]],
    p4: [["ifeoma", "Whose are these?"]],
    p5: [], p6: [["mo", "Classic dev."]], p7: [["kit", "I walk past this every day and never saw it."]], p8: [["juniper", "Sunset ink was made for this."]]
  },

  leaves: [
    { title: "No public likes", text: "Reactions are three coloured dots, and only the person who posted sees the count." },
    { title: "No ads", text: "No ads, no sponsored prints, no selling your circle to anyone." },
    { title: "One a day", text: "One photo, once a day. If you miss a day, your wall waits." },
    { title: "An end", text: "The wall ends when you have seen everyone's print. Then it says goodnight." }
  ],

  plans: [
    { name: "Free", month: 0, year: 0, items: ["One print a day", "Up to 25 friends", "All three ink sets", "Your prints saved forever"], cta: "Start printing" },
    { name: "Dotty Press", month: 6, year: 60, items: ["Everything in Free", "Your month of prints mailed as a 16-page zine", "Six extra ink sets each season", "Full-size print files"], cta: "Get the zine", best: true }
  ],

  questions: [
    { q: "Who can see my prints?", a: "Only the friends you add. There is no public profile and no search by name." },
    { q: "Is my original photo kept?", a: "Only the print is posted. The original stays on your phone unless you choose to keep it in Dotty." },
    { q: "What if I miss a day?", a: "Nothing happens. No streaks, no reminders after the first one. Your wall just waits." },
    { q: "Can I print the try-it page photo?", a: "Yes. It happens in your browser and nothing is uploaded; download the print as a picture." }
  ]
};

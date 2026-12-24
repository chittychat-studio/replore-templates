/*
  content.js: everything about the club in one place. Both pages read it (js/render.js builds the lists).
  Every name, place, time and crew here is SAMPLE content: replace it with your own.
  Original work for Cardzo. MIT licence.
*/
window.OPENWALL = {
  club: "Open Wall",
  open: "15:30", close: "20:00",
  address: "Arch 4, Station Road, Sample Town",
  phone: "01632 960418",
  email: "hello@openwall.example",
  footnote: "Open Wall is an invented youth club. Every name, crew, time and phone number here is sample content; the posters are Pixabay demo photos printed as halftones.",
  roomInfo: [
    { id: "wall", name: "The Wall", img: "assets/img/room-wall.webp", w: 900, h: 675, alt: "Rows of spray cans, printed in black and yellow halftone.", text: "Forty metres of primed brick, twelve panels a month, cans and masks provided. First timers start on practice boards.", tag: "Masks and cans free" },
    { id: "studio", name: "The Studio", img: "assets/img/room-studio.webp", w: 720, h: 900, alt: "A mixing desk with rows of faders, printed in green halftone.", text: "Two booths, a mixing desk, decks and a mic. Record a track in an hour and take it home.", tag: "Headphones for all" },
    { id: "court", name: "The Court", img: "assets/img/room-court.webp", w: 760, h: 760, alt: "A painted court under the arches, printed in coral halftone.", text: "Half court under the arches with painted lines. Basketball, futsal and a Wednesday girls' court.", tag: "Trainers on the rack" },
    { id: "kitchen", name: "The Kitchen", img: "assets/img/room-kitchen.webp", w: 900, h: 600, alt: "A frying pan with an egg, printed in black halftone on white.", text: "A hot meal every night, cooked together. Homework table, printer and toast from half three.", tag: "Free hot meal" }
  ],
  facts: [
    { n: "01", title: "Free, every night", text: "No fees, no kit to buy. Cans, masks, studio time, trainers and the meal are all free." },
    { n: "02", title: "Qualified youth workers", text: "At least three trained youth workers on every session, with a first aider on site." },
    { n: "03", title: "Signed in and out", text: "Young people sign in at the door. We know who is in the building at every moment." },
    { n: "04", title: "Talk to us any time", text: "The duty desk answers during every session. Ring, email, or come in for a tea." }
  ],
  // room ids: wall, studio, court, kitchen. ages: "11-14", "15-18" or "all".
  rooms: {
    wall: { name: "The Wall", colour: "yellow" },
    studio: { name: "The Studio", colour: "green" },
    court: { name: "The Court", colour: "coral" },
    kitchen: { name: "The Kitchen", colour: "white" }
  },
  // The week. day: 1 Monday ... 5 Friday.
  sessions: [
    { day: 1, start: "15:30", end: "16:30", title: "Homework club", room: "kitchen", ages: "all", note: "Laptops, printer, quiet table, toast." },
    { day: 1, start: "16:30", end: "18:00", title: "Paint jam", room: "wall", ages: "11-14", note: "Rollers and cans out. Practice boards for first timers." },
    { day: 1, start: "17:30", end: "19:00", title: "Beat making", room: "studio", ages: "15-18", note: "Two laptops, one controller, headphones for everyone." },
    { day: 1, start: "18:30", end: "20:00", title: "3v3 on the court", room: "court", ages: "15-18", note: "Teams picked fresh every game." },

    { day: 2, start: "15:30", end: "17:00", title: "Cook and eat", room: "kitchen", ages: "11-14", note: "Cook a meal together, then sit down and eat it." },
    { day: 2, start: "16:30", end: "18:00", title: "Court open", room: "court", ages: "11-14", note: "Basketball, football, or just shoot around." },
    { day: 2, start: "17:30", end: "19:00", title: "Stencil workshop", room: "wall", ages: "15-18", note: "Cut your own stencil, spray it on a board you keep." },
    { day: 2, start: "18:30", end: "20:00", title: "Open mic", room: "studio", ages: "all", note: "Bars, songs, poems, jokes. Sign up on the door." },

    { day: 3, start: "15:30", end: "16:30", title: "Homework club", room: "kitchen", ages: "all", note: "Laptops, printer, quiet table, toast." },
    { day: 3, start: "16:30", end: "18:00", title: "Studio first steps", room: "studio", ages: "11-14", note: "Record your first track in an hour." },
    { day: 3, start: "17:30", end: "19:00", title: "Girls' court", room: "court", ages: "all", note: "Court booked for girls only, coach on hand." },
    { day: 3, start: "18:30", end: "20:00", title: "Big piece night", room: "wall", ages: "15-18", note: "Crews who booked a panel paint it tonight." },

    { day: 4, start: "15:30", end: "17:00", title: "Cook and eat", room: "kitchen", ages: "15-18", note: "Budget meals you can make at home for four." },
    { day: 4, start: "16:30", end: "18:00", title: "Paint jam", room: "wall", ages: "11-14", note: "Rollers and cans out. Practice boards for first timers." },
    { day: 4, start: "17:30", end: "19:00", title: "DJ basics", room: "studio", ages: "15-18", note: "Beatmatching on the club's decks." },
    { day: 4, start: "18:30", end: "20:00", title: "Futsal", room: "court", ages: "11-14", note: "Small-sided games, ten minutes each." },

    { day: 5, start: "15:30", end: "17:00", title: "Snacks and board games", room: "kitchen", ages: "all", note: "Bring a game or learn one of ours." },
    { day: 5, start: "16:30", end: "18:00", title: "Court tournament", room: "court", ages: "all", note: "Mixed teams, the winners pick Friday's music." },
    { day: 5, start: "18:00", end: "20:00", title: "Friday showcase", room: "studio", ages: "all", note: "This week's tracks, pieces and plates, shown off." }
  ],

  // The wall rota: twelve panels this month. status: painted | booked | free. art: 0 to 5 picks a drawn shape.
  panels: [
    { n: 1, status: "painted", by: "Crew Tuesdays", art: 0, colours: ["yellow", "tar"] },
    { n: 2, status: "painted", by: "Mo and Ifeoma", art: 1, colours: ["coral", "white"] },
    { n: 3, status: "free" },
    { n: 4, status: "painted", by: "Year 8 jam", art: 2, colours: ["green", "yellow"] },
    { n: 5, status: "booked", by: "Kit and Dev" },
    { n: 6, status: "painted", by: "Stencil group", art: 3, colours: ["sky", "tar"] },
    { n: 7, status: "free" },
    { n: 8, status: "painted", by: "Friday crew", art: 4, colours: ["coral", "yellow"] },
    { n: 9, status: "free" },
    { n: 10, status: "booked", by: "Lou" },
    { n: 11, status: "painted", by: "Girls' court team", art: 5, colours: ["green", "white"] },
    { n: 12, status: "free" }
  ]
};

/* Shared helpers. */
(function (W) {
  W.DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  W.MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  W.mins = function (t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; };
  W.on = function (day) { return W.sessions.filter(function (s) { return s.day === day; }); };
  // Today's sessions, or the next open day's if the club is shut today or has closed for the night.
  W.tonight = function (now) {
    now = now || new Date();
    var d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
    if (d >= 1 && d <= 5 && m < W.mins(W.close)) return { day: d, when: "today", list: W.on(d), now: m };
    for (var i = 1; i <= 7; i++) {
      var nd = (d + i) % 7;
      if (nd >= 1 && nd <= 5) return { day: nd, when: i === 1 ? "tomorrow" : W.DAYS[nd], list: W.on(nd), now: -1 };
    }
  };
  // The next few weekday dates with a paint session on the wall, for the rota booking.
  W.wallDates = function (count) {
    var out = [], d = new Date(); d.setHours(12, 0, 0, 0);
    var wallDays = {};
    W.sessions.forEach(function (s) { if (s.room === "wall") wallDays[s.day] = s.title + " " + s.start; });
    for (var i = 1; out.length < count && i < 40; i++) {
      var x = new Date(d); x.setDate(d.getDate() + i);
      if (wallDays[x.getDay()]) out.push(W.DAYS[x.getDay()] + " " + x.getDate() + " " + W.MONTHS[x.getMonth()] + ", " + wallDays[x.getDay()]);
    }
    return out;
  };
})(window.OPENWALL);

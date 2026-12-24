/*
  content.js: the one file to edit for the gym's details. Both pages read the timetable, classes, coaches, plans,
  plates and the PB wall from here (render.js builds them). Plain script, so it also works from disk.
  Everything below is sample content: Arch 9 Barbell, the coaches, members, times and prices are invented.
  Original work for Cardzo. MIT licence.
*/
window.GYM = {
  name: "Arch 9 Barbell",

  // Class types. key is used by the timetable and the filters.
  types: [
    { key: "strength", name: "Strength", level: "All levels", length: "60 min", coach: "Tess",
      what: "Squat, press, pull and carry, taught in small groups of eight. You get a written plan and a coach who watches every set.",
      bring: "Flat shoes, water. We have chalk." },
    { key: "olympic", name: "Barbell Club", level: "After 4 strength sessions", length: "75 min", coach: "Dev",
      what: "Snatch and clean and jerk from the floor up, on wooden platforms with bumper plates. Technique first, weight later.",
      bring: "Flat shoes or lifters, a notebook." },
    { key: "conditioning", name: "Conditioning", level: "All levels", length: "45 min", coach: "Rosa",
      what: "Rowers, sleds, kettlebells and carries in short rounds. Hard, honest and over before you can get bored.",
      bring: "Trainers, a towel." },
    { key: "boxing", name: "Boxing", level: "Beginners welcome", length: "60 min", coach: "Kofi",
      what: "Footwork, pad rounds with a partner and bag work. No sparring unless you ask for it, and then only with gloves we lend you.",
      bring: "Hand wraps if you have them. Gloves are on the wall." },
    { key: "mobility", name: "Mobility", level: "All levels", length: "40 min", coach: "Rosa",
      what: "Slow work for hips, ankles and shoulders, so the heavy days feel better. Mats, bands and a quiet corner of the arch.",
      bring: "Something comfortable." }
  ],

  // The week. day 0 is Monday. time is 24-hour.
  week: [
    { day: 0, time: "06:30", type: "strength" }, { day: 0, time: "12:15", type: "conditioning" }, { day: 0, time: "18:30", type: "strength" }, { day: 0, time: "19:45", type: "boxing" },
    { day: 1, time: "07:00", type: "mobility" }, { day: 1, time: "18:00", type: "olympic" }, { day: 1, time: "19:30", type: "conditioning" },
    { day: 2, time: "06:30", type: "strength" }, { day: 2, time: "12:15", type: "boxing" }, { day: 2, time: "18:30", type: "strength" }, { day: 2, time: "19:45", type: "mobility" },
    { day: 3, time: "07:00", type: "conditioning" }, { day: 3, time: "18:00", type: "olympic" }, { day: 3, time: "19:30", type: "boxing" },
    { day: 4, time: "06:30", type: "strength" }, { day: 4, time: "17:30", type: "conditioning" },
    { day: 5, time: "09:00", type: "olympic" }, { day: 5, time: "10:30", type: "strength" }, { day: 5, time: "12:00", type: "boxing" },
    { day: 6, time: "10:00", type: "mobility" }
  ],
  days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],

  coaches: [
    { name: "Tess Okoro", role: "Head coach, strength", img: "coach-plate", note: "Twelve years under a bar. Writes every plan by hand." },
    { name: "Dev Marlow", role: "Barbell Club", img: "coach-bar", note: "Former county lifter. Will fix your hook grip." },
    { name: "Rosa Lind", role: "Conditioning, mobility", img: "coach-rack", note: "Runs the 06:30 like a train timetable." },
    { name: "Kofi Asante", role: "Boxing", img: "coach-gloves", note: "Taught half the street to throw a straight jab." }
  ],

  // Membership. Prices in GBP (sample). yearly is the monthly price when you pay for the year.
  plans: [
    { id: "drop", name: "Drop in", monthly: 14, yearly: 14, unit: "a class", lines: ["Any class, any day", "Pay at the door or online", "Kit and chalk included"] },
    { id: "full", name: "Full arch", monthly: 79, yearly: 66, unit: "a month", lines: ["Every class, every week", "Open gym 06:00 to 22:00", "A written plan every 6 weeks", "First week free"], featured: true },
    { id: "pack", name: "10 class pack", monthly: 120, yearly: 120, unit: "for 10", lines: ["Use within 3 months", "Share it with one friend", "Kit and chalk included"] }
  ],

  // Load the bar. kg per plate, its colour and its height on the drawing (percent of the bar's plate space).
  bar: 20,
  plates: [
    { kg: 25, color: "#D7263D", ink: "#FFFFFF", h: 100, w: 30 },
    { kg: 20, color: "#2741FF", ink: "#FFFFFF", h: 100, w: 26 },
    { kg: 15, color: "#F2C230", ink: "#121212", h: 100, w: 22 },
    { kg: 10, color: "#1E9E5A", ink: "#FFFFFF", h: 100, w: 18 },
    { kg: 5, color: "#EFEDE8", ink: "#121212", h: 62, w: 14 },
    { kg: 2.5, color: "#121212", ink: "#EFEDE8", h: 50, w: 11 }
  ],
  sleeve: 150,   // plate width units that fit on one sleeve

  // The PB wall. Sample members, first names only.
  pbs: [
    { name: "Mo", lift: "Deadlift", kg: 140, note: "18 months in" },
    { name: "Ama", lift: "Back squat", kg: 95, note: "first time over bodyweight" },
    { name: "Jules", lift: "Clean and jerk", kg: 62, note: "Saturday Barbell Club" },
    { name: "Priya", lift: "Strict press", kg: 45, note: "after a shoulder rebuild" },
    { name: "Len", lift: "Farmer carry", kg: 2 * 40, note: "40 kg a hand, 30 m" },
    { name: "Sasha", lift: "Bench press", kg: 70, note: "age 61" }
  ],

  hours: [
    { days: "Monday to Friday", open: "06:00 to 22:00" },
    { days: "Saturday", open: "08:00 to 18:00" },
    { days: "Sunday", open: "09:00 to 14:00" }
  ]
};

/*
  content.js: everything about the club in one place. Both pages read it (js/render.js builds the lists).
  Every name, place, date, price and number here is SAMPLE content: replace it with your own.

  Dates are worked out from the rules below (for example "third Saturday of the month"), so the site never
  shows a cafe that has already happened.
  Original work for Cardzo. MIT licence.
*/
window.MEND = {
  club: "Mend Club",
  currency: "£",
  firstTicket: 400,          // ticket numbers count up from here, one per cafe since the start month below
  startMonth: [2025, 0],     // [year, month index] of the first cafe, for the ticket number

  // Cafe series. week: which weekday of the month (1 = first, 3 = third); day: 0 Sunday ... 6 Saturday.
  // months: the month indexes it runs in (0 = January); leave out for every month.
  series: [
    { id: "cafe", name: "Saturday repair cafe", short: "Repair cafe", week: 3, day: 6, start: "10:00", end: "14:00",
      place: "St Brigid's Hall", address: "14 Kiln Lane, ground floor, step-free",
      takes: "Electricals, textiles, bikes, woodwork, toys" },
    { id: "evening", name: "Evening mending", short: "Evening mending", week: 1, day: 4, start: "18:30", end: "20:30",
      place: "Kiln Lane Library", address: "Reading room, first floor, lift",
      takes: "Textiles only: darning, patches, hems, zips" },
    { id: "bikes", name: "Bike clinic", short: "Bike clinic", week: 2, day: 0, start: "11:00", end: "15:00",
      place: "The yard behind the hall", address: "14 Kiln Lane, side gate",
      takes: "Bikes, scooters, prams", months: [3, 4, 5, 6, 7, 8] }
  ],

  // What we fix: the board on the home page. size: tall | wide | square. Photos in assets/img/.
  fixes: [
    { img: "fix-lamp", w: 720, h: 900, size: "tall", cat: "Electrical", n: "01", title: "Desk lamp with a dead switch",
      fault: "Flickered, then went dark. Loose wire at the switch.", fix: "Re-wired with new flex and a fresh plug, safety tested.",
      time: "35 min at the bench", alt: "A brass desk lamp lighting a typewriter in a dark room" },
    { img: "fix-tyre", w: 840, h: 560, size: "wide", cat: "Cycles", n: "02", title: "Flat back tyre, twice in a week",
      fault: "A thorn still sat in the tyre and kept puncturing the tube.", fix: "Thorn found and pulled, tube patched, owner shown how.",
      time: "25 min at the bench", alt: "A flat bicycle tyre resting on dry leaves" },
    { img: "fix-jumper", w: 720, h: 720, size: "square", cat: "Textile", n: "03", title: "Wool jumper, two moth holes",
      fault: "Holes at both elbows, one starting to run.", fix: "Darned in a contrast blue so the mend shows on purpose.",
      time: "50 min at the bench", alt: "A folded navy and grey striped wool jumper" },
    { img: "fix-radio", w: 760, h: 608, size: "wide", cat: "Audio", n: "04", title: "Portable radio, no sound",
      fault: "Dial lit, speaker silent. A cracked solder joint.", fix: "Joint re-soldered, dial cord re-strung while it was open.",
      time: "30 min at the bench", alt: "A red portable radio with a round dial on a paint-splashed table" },
    { img: "fix-toaster", w: 640, h: 800, size: "tall", cat: "Kitchen", n: "05", title: "Toaster that will not stay down",
      fault: "Lever springs straight back up. Crumbs jammed the catch.", fix: "Opened, cleaned, catch re-seated, tested at the safety table.",
      time: "40 min at the bench", alt: "A white toaster with a slice of toast popped up" },
    { img: "fix-sewing", w: 840, h: 560, size: "wide", cat: "Textile", n: "06", title: "Hand-crank sewing machine",
      fault: "Skipped every third stitch.", fix: "Needle was in backwards. Re-threaded, oiled, and it ran sweetly.",
      time: "20 min at the bench", alt: "An antique black sewing machine with gold decoration on a wooden base" }
  ],

  // Will we take it? Matched by any of the words. verdict: yes | maybe | no.
  canFix: [
    { words: ["lamp", "light", "anglepoise"], verdict: "yes", say: "Yes. Bring the plug and the bulb. Lamps are tested at the safety table before they go home." },
    { words: ["kettle", "toaster", "iron", "blender", "mixer", "hairdryer", "hair dryer", "fan"], verdict: "yes", say: "Yes, small kitchen and household electricals are our most common job. Clean it first, please." },
    { words: ["radio", "speaker", "headphones", "record player", "turntable", "cassette"], verdict: "yes", say: "Yes, the audio table loves these. Bring any remote, lead or power supply." },
    { words: ["jumper", "sweater", "jeans", "trousers", "coat", "jacket", "shirt", "dress", "zip", "button", "hem", "sock"], verdict: "yes", say: "Yes. Textiles go to the sewing table, or come to Evening mending at the library." },
    { words: ["bike", "bicycle", "puncture", "tyre", "tire", "brake", "chain", "scooter", "pram"], verdict: "yes", say: "Yes. Saturday cafes take bikes all year; the Bike clinic runs April to September." },
    { words: ["chair", "stool", "table", "drawer", "shelf", "frame", "toy", "umbrella", "bag"], verdict: "yes", say: "Yes, if you can carry it in. The woodwork table has clamps, glue and patience." },
    { words: ["sewing machine"], verdict: "yes", say: "Yes. Bring the foot pedal and the manual if you still have it." },
    { words: ["laptop", "computer", "tablet", "printer", "console"], verdict: "maybe", say: "Maybe. We can look at hinges, keyboards, fans and chargers, and help you back up. No screen swaps, and back up first." },
    { words: ["phone", "mobile"], verdict: "maybe", say: "Maybe. Cases, ports and buttons yes; swollen batteries and cracked screens we cannot do safely." },
    { words: ["microwave"], verdict: "no", say: "Sorry, no. Microwaves hold a dangerous charge even when unplugged. We can point you to a registered repairer." },
    { words: ["gas", "boiler", "heater", "cooker", "oven"], verdict: "no", say: "Sorry, no. Gas appliances and anything wired into the wall need a registered engineer." },
    { words: ["fridge", "freezer", "washing machine", "dishwasher", "tumble"], verdict: "no", say: "Sorry, too big for the hall. We are happy to talk you through what to ask a repairer." }
  ],
  canFixUnknown: "Bring it and ask at the front table. If no one can fix it, we will say so honestly and suggest who can.",

  // What your money mends: the tags in section 04. Sample prices.
  gifts: [
    { amount: 5, tone: "manila", title: "Fuses and thread", buys: "A card of plug fuses and a spool of strong thread: enough for a morning of small fixes.", label: "Small parts" },
    { amount: 10, tone: "mint", title: "A puncture kit and a tube", buys: "Patches, levers and a spare inner tube, so a stranger cycles home instead of walking.", label: "Most chosen" },
    { amount: 25, tone: "paper", title: "A multimeter", buys: "A new meter for the electrical table, so two fixers can test at once.", label: "Bench tools" },
    { amount: 50, tone: "orange", title: "A morning in the hall", buys: "Hall hire, heating and lights for one Saturday cafe.", label: "Hall sponsor" }
  ],
  defaultGift: 10
};

/* Date helpers, shared by both pages. */
(function (M) {
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function nth(year, month, week, day) {
    var d = new Date(year, month, 1);
    var off = (day - d.getDay() + 7) % 7;
    return new Date(year, month, 1 + off + (week - 1) * 7);
  }
  // The next `count` dates of a series, from today (today counts until the cafe ends).
  M.upcoming = function (s, count, from) {
    var now = from || new Date();
    var endH = parseInt(s.end, 10), out = [];
    var y = now.getFullYear(), m = now.getMonth();
    for (var i = 0; out.length < count && i < 36; i++) {
      var mm = (m + i) % 12, yy = y + Math.floor((m + i) / 12);
      if (s.months && s.months.indexOf(mm) < 0) continue;
      var d = nth(yy, mm, s.week, s.day);
      var ends = new Date(d); ends.setHours(endH, 0, 0, 0);
      if (ends >= now) out.push(d);
    }
    return out;
  };
  M.ticketNo = function (d) {
    var n = (d.getFullYear() - M.startMonth[0]) * 12 + d.getMonth() - M.startMonth[1];
    return String(M.firstTicket + Math.max(0, n)).padStart(4, "0");
  };
  M.fmt = {
    long: function (d) { return DAYS[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()]; },
    day: function (d) { return String(d.getDate()); },
    mon: function (d) { return MONTHS[d.getMonth()].slice(0, 3); },
    month: function (d) { return MONTHS[d.getMonth()]; },
    weekday: function (d) { return DAYS[d.getDay()]; }
  };
  M.daysUntil = function (d) {
    var t = new Date(); t.setHours(0, 0, 0, 0);
    var x = new Date(d); x.setHours(0, 0, 0, 0);
    return Math.round((x - t) / 86400000);
  };
  // A calendar file for one cafe (local time, so it opens at the right hour wherever the hall is).
  M.ics = function (s, d) {
    function stamp(t) {
      var p = t.split(":");
      return d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0") + "T" + p[0] + p[1] + "00";
    }
    var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Mend Club sample//EN", "BEGIN:VEVENT",
      "UID:" + s.id + "-" + stamp(s.start) + "@mendclub.example", "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z",
      "DTSTART:" + stamp(s.start), "DTEND:" + stamp(s.end),
      "SUMMARY:" + M.club + ": " + s.name, "LOCATION:" + s.place + ", " + s.address.replace(/,/g, "\\,"),
      "DESCRIPTION:Free. Bring the broken thing\\, its plug or parts\\, and an hour.", "END:VEVENT", "END:VCALENDAR"];
    return lines.join("\r\n");
  };
})(window.MEND);

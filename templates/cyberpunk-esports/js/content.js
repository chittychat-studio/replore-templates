/*
  content.js: everything the pages share. Edit the team, roster, matches and the replay round here.
  Every team, player, score, setting, date and price is SAMPLE content for the Null Vector template.
  The league and its game are invented; no real game, team or sponsor is named.
  Original work for Cardzo. MIT licence.
*/
window.NV = {
  // Sample fixtures move forward in whole weeks, so the next match is always ahead.
  // Set this to false when you enter your own dates.
  sampleDates: true,
  team: "Null Vector",
  tag: "NV",
  // the next match (local time of the venue). The hero countdown counts to this.
  next: { opp: "Kite Seven", oppTag: "KS", when: "2026-10-31T19:00:00+01:00", label: "Sat 31 Oct, 19:00 CET", stage: "Upper bracket semifinal", format: "Best of 3" },

  results: [
    { opp: "Harbor Static", score: "2-0", win: true, stage: "Upper quarterfinal" },
    { opp: "Lowline", score: "2-1", win: true, stage: "Group B" },
    { opp: "Ninefold", score: "1-2", win: false, stage: "Group B" },
    { opp: "Glass Choir", score: "2-0", win: true, stage: "Group B" },
    { opp: "Static Moth", score: "2-1", win: true, stage: "Group B" },
    { opp: "Kite Seven", score: "0-2", win: false, stage: "Showmatch" }
  ],

  roster: [
    { handle: "kestrel", role: "Entry, clutch", cc: "NL", dpi: 800, sens: 0.31, xh: { color: "#2DF6FF", gap: 3, len: 6, thick: 2, dot: false } },
    { handle: "vanta", role: "Duelist", cc: "SE", dpi: 1600, sens: 0.18, xh: { color: "#E8F4F6", gap: 2, len: 4, thick: 2, dot: true } },
    { handle: "mire", role: "Controller", cc: "PL", dpi: 400, sens: 0.72, xh: { color: "#9CFF57", gap: 4, len: 8, thick: 1, dot: false } },
    { handle: "solus", role: "Sentinel", cc: "PT", dpi: 800, sens: 0.40, xh: { color: "#2DF6FF", gap: 0, len: 0, thick: 4, dot: true } },
    { handle: "ion", role: "In-game leader", cc: "GB", dpi: 800, sens: 0.35, xh: { color: "#FFE14D", gap: 2, len: 5, thick: 2, dot: false } }
  ],

  // season schedule (newest first). status: "next" | "upcoming" | "done"
  matches: [
    { date: "2026-11-07", label: "Sat 7 Nov", opp: "Winner of Lowline and Ninefold", stage: "Grand final", format: "Best of 5", status: "upcoming", note: "If we win on 31 Oct" },
    { date: "2026-10-31", label: "Sat 31 Oct", opp: "Kite Seven", stage: "Upper semifinal", format: "Best of 3", status: "next" },
    { date: "2026-10-24", label: "Sat 24 Oct", opp: "Harbor Static", stage: "Upper quarterfinal", format: "Best of 3", status: "done", score: "2-0", win: true, maps: ["Foundry 13-9", "Causeway 13-11"] },
    { date: "2026-10-17", label: "Sat 17 Oct", opp: "Lowline", stage: "Group B", format: "Best of 3", status: "done", score: "2-1", win: true, maps: ["Causeway 10-13", "Foundry 13-6", "Gantry 13-11"] },
    { date: "2026-10-10", label: "Sat 10 Oct", opp: "Ninefold", stage: "Group B", format: "Best of 3", status: "done", score: "1-2", win: false, maps: ["Gantry 13-8", "Foundry 9-13", "Causeway 11-13"] },
    { date: "2026-10-03", label: "Sat 3 Oct", opp: "Glass Choir", stage: "Group B", format: "Best of 3", status: "done", score: "2-0", win: true, maps: ["Foundry 13-4", "Gantry 13-10"] },
    { date: "2026-09-26", label: "Sat 26 Sep", opp: "Static Moth", stage: "Group B", format: "Best of 3", status: "done", score: "2-1", win: true, maps: ["Causeway 13-7", "Gantry 7-13", "Foundry 13-11"] }
  ],

  jersey: { price: 69, sizes: ["XS", "S", "M", "L", "XL", "XXL"] },

  // The replay: round 13 on the invented map Foundry. Times are seconds into the round (round clock 1:40).
  // Positions are in the map's 800 x 560 drawing. A path is [t, x, y] stops; "dies" is when the player falls.
  round: {
    label: "R13 / 24, Foundry, vs Harbor Static (sample)",
    length: 100,
    plant: { t: 45, x: 642, y: 168, by: "solus" },
    players: [
      { id: "kestrel", side: "nv", path: [[0, 470, 500], [14, 560, 470], [30, 640, 350], [44, 660, 238], [62, 700, 205], [70, 690, 150], [78, 600, 120], [86, 560, 160], [100, 560, 160]] },
      { id: "vanta", side: "nv", path: [[0, 380, 500], [16, 600, 440], [32, 615, 270]], dies: 34 },
      { id: "mire", side: "nv", path: [[0, 560, 500], [18, 640, 430], [36, 625, 260], [48, 600, 205]], dies: 60 },
      { id: "solus", side: "nv", path: [[0, 290, 500], [20, 650, 410], [40, 650, 220], [45, 642, 168]], dies: 63 },
      { id: "ion", side: "nv", path: [[0, 470, 460], [20, 400, 380], [40, 395, 300]], dies: 52 },
      { id: "drift", side: "ks", path: [[0, 470, 62], [14, 620, 120], [28, 620, 250]], dies: 32 },
      { id: "hollow", side: "ks", path: [[0, 560, 62], [16, 690, 140], [34, 650, 260]], dies: 36 },
      { id: "pike", side: "ks", path: [[0, 290, 62], [16, 170, 150], [38, 300, 210], [50, 395, 265], [64, 470, 200], [80, 520, 150]], dies: 86 },
      { id: "tamsin", side: "ks", path: [[0, 380, 62], [18, 200, 120], [44, 330, 120], [58, 560, 130], [68, 650, 140]], dies: 70 },
      { id: "cobalt", side: "ks", path: [[0, 220, 90], [20, 150, 200], [46, 380, 160], [62, 600, 110], [76, 610, 110]], dies: 78 }
    ],
    feed: [
      { t: 32, a: "vanta", b: "drift" },
      { t: 34, a: "hollow", b: "vanta" },
      { t: 36, a: "mire", b: "hollow" },
      { t: 45, plant: true, a: "solus" },
      { t: 52, a: "pike", b: "ion" },
      { t: 60, a: "tamsin", b: "mire" },
      { t: 63, a: "cobalt", b: "solus" },
      { t: 70, a: "kestrel", b: "tamsin" },
      { t: 78, a: "kestrel", b: "cobalt" },
      { t: 86, a: "kestrel", b: "pike", win: true }
    ]
  }
};
(function (NV) {
  var next = new Date(NV.next.when), weeks = Math.ceil((Date.now() - next) / 6048e5);
  if (!NV.sampleDates || weeks < 1) return;
  var months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
  function moved(text) {
    return text.replace(/(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, function (_, d, m) {
      var t = new Date(2026, months.indexOf(m), +d + weeks * 7);
      return t.getDate() + " " + months[t.getMonth()];
    });
  }
  NV.next.when = new Date(+next + weeks * 6048e5).toISOString();
  NV.next.label = moved(NV.next.label);
  NV.matches.forEach(function (m) {
    var t = new Date(m.date + "T12:00:00Z");
    t.setUTCDate(t.getUTCDate() + weeks * 7);
    m.date = t.toISOString().slice(0, 10);
    m.label = moved(m.label);
    if (m.note) m.note = moved(m.note);
  });
})(window.NV);

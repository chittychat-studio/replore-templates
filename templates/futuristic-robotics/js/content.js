/*
  content.js: the one file to edit for the product's details. Both pages read the readouts, callouts, the night
  timeline, steps, plans, questions and the spec sheet from here (render.js builds them). Plain script, so it also
  works from disk. Everything is sample content: Corvid Robotics, Reach 7 and every figure below are invented.
  Original work for Cardzo. MIT licence.
*/
window.CORVID = {
  company: "Corvid Robotics",
  product: "Reach 7",

  // The strip under the hero. Sample figures.
  readouts: [
    { k: "Reach", v: "1.3", u: "m" },
    { k: "Payload", v: "7", u: "kg" },
    { k: "Picks per hour", v: "540", u: "avg, sample" },
    { k: "Footprint", v: "2.4 x 2.4", u: "m" }
  ],

  // Joint readouts drawn over the hero video (degrees). The display drifts around these.
  joints: [12.4, -38.1, 71.6, 0.8, 44.2, -90.0],

  // Callouts on the cell photo. x and y are percent of the photo.
  callouts: [
    { n: "01", name: "Wrist, joint six", x: 47, y: 18, text: "Turns 360 degrees without unwinding, so a picked box can be rotated to fit the tote." },
    { n: "02", name: "Two-finger gripper", x: 66, y: 41, text: "Soft-faced fingers with force sensing in both pads. Swaps for a suction cup in under a minute." },
    { n: "03", name: "Air and signal lines", x: 17, y: 34, text: "Run inside a single sleeve, clipped every 20 cm so nothing catches on a shelf edge." },
    { n: "04", name: "Base joint", x: 10, y: 72, text: "Bolts to a steel plate, not the floor. Two people can move the whole cell to a new aisle." }
  ],

  // One night shift. picks are sample numbers for the chart.
  night: [
    { t: "22:00", picks: 120, note: "Day staff leave. Reach takes the pick list." },
    { t: "23:00", picks: 510 },
    { t: "00:00", picks: 560, note: "Peak: two trolleys, one aisle." },
    { t: "01:00", picks: 540 },
    { t: "02:00", picks: 380, note: "Restock pause while the shuttle refills." },
    { t: "03:00", picks: 550 },
    { t: "04:00", picks: 530 },
    { t: "05:00", picks: 300, note: "Tidy-up run: returns and odd sizes." },
    { t: "06:00", picks: 0, note: "Totes are on the dock for the first van." }
  ],

  steps: [
    { day: "Day 1", name: "Survey", text: "We walk your aisles with a tape and a laser and tell you where the cell fits, or if it does not." },
    { day: "Day 3", name: "Crate arrives", text: "One pallet, one steel plate. No drilling, no new power: a normal 16 A socket." },
    { day: "Day 5", name: "Teach the shelves", text: "Reach scans every bay overnight and builds its own map of what sits where." },
    { day: "Day 7", name: "Shadow nights", text: "Two nights at half speed beside your night lead, so everyone sees how it moves before it works alone." },
    { day: "Day 9", name: "First live shift", text: "Your night lead watches the first shift from a tablet, with a stop button that works from anywhere." }
  ],

  // Lease or buy. Prices in EUR, sample.
  plans: [
    { id: "lease", name: "Lease", price: "2,900", unit: "a month", lines: ["Three-year term", "Service, parts and updates included", "Swap to a bigger cell at any renewal"], featured: true },
    { id: "buy", name: "Buy", price: "118,000", unit: "once", lines: ["Yours outright", "First year of service included", "Service after that: 650 EUR a month"] }
  ],

  questions: [
    { q: "Is it safe to work next to?", a: "Yes, within limits. A laser scanner slows the arm when someone walks within 2 m and stops it at 0.8 m. It is fenced on two sides by default; you choose the other two." },
    { q: "Does it replace the night team?", a: "It replaces the walking. Most sites keep one person on nights to load trolleys, handle returns and deal with anything the arm leaves on the exception shelf." },
    { q: "What happens when it gets stuck?", a: "It puts the item on the exception shelf, carries on, and sends the night lead a photo. If it stops completely, our support line answers around the clock." },
    { q: "What can it not pick?", a: "Anything over 7 kg, liquids in open containers, and items smaller than a matchbox. The survey on day one checks your stock against these limits." }
  ],

  // The spec sheet on specs.html
  specs: [
    { group: "Arm", rows: [["Axes", "6"], ["Reach", "1.3 m"], ["Payload", "7 kg"], ["Repeatability", "0.05 mm"], ["Weight", "48 kg"]] },
    { group: "Gripper", rows: [["Fingers", "2, soft-faced, force sensing"], ["Grip force", "5 to 140 N"], ["Swap time", "under 1 min"], ["Option", "Suction cup, 4 sizes"]] },
    { group: "Perception", rows: [["Depth cameras", "2, wrist and mast"], ["Item library", "Learns from your shelves"], ["Lighting", "Works in the dark"]] },
    { group: "Site", rows: [["Footprint", "2.4 x 2.4 m"], ["Power", "230 V, 16 A"], ["Network", "Wired or Wi-Fi"], ["Floor", "Level within 5 mm over 2 m"]] }
  ],
  options: [
    { name: "Reach 7", fit: "Small warehouses, one aisle", price: "from 2,900 EUR a month" },
    { name: "Reach 7 Twin", fit: "Two aisles, shared mast camera", price: "from 5,200 EUR a month" }
  ]
};

/*
  content.js: everything the pages show, in one place. Aubade is an invented smart home app; the house, its
  readings, the schedule, prices and questions are SAMPLE content for the Aubade template.
  Times are 24 hour. The 3D house, the day log and the rooms page all read the same schedule.
  Original work for Cardzo. MIT licence.
*/
window.AU = {
  brand: "Aubade",
  place: "Sample house, 52 N",
  sunrise: "06:48",
  sunset: "19:52",
  outside: [9, 11, 14, 17, 18, 16, 13, 11], // sample outside temperature every ~2h from 06:00

  // rooms: id, name, floor (0 ground, 1 upper), [x, z, width, depth] on the plan in metres
  rooms: [
    { id: "living", name: "Living room", floor: 0, box: [0, 0, 7, 6], temp: 21.5, aspect: "South and west windows" },
    { id: "kitchen", name: "Kitchen", floor: 0, box: [7, 0, 5, 3], temp: 20.5, aspect: "East window over the sink" },
    { id: "study", name: "Study", floor: 0, box: [7, 3, 5, 3], temp: 21, aspect: "North light, no glare" },
    { id: "bedroom", name: "Bedroom", floor: 1, box: [0, 0, 6, 6], temp: 18.5, aspect: "East blinds that open with the sunrise" },
    { id: "kids", name: "Small bedroom", floor: 1, box: [6, 0, 6, 3], temp: 19, aspect: "South window, blackout blind" },
    { id: "bath", name: "Bathroom", floor: 1, box: [6, 3, 6, 3], temp: 22, aspect: "Warm floor before 06:30" },
  ],

  // the day: time, what Aubade did, and the light level (0 to 1) it set in each room from then on
  day: [
    { t: "06:00", title: "Night setback ends", text: "Bathroom floor warms to 22 C before anyone is up.", set: { bath: 0 } },
    { t: "06:30", title: "Gentle wake", text: "Bedroom lamp rises to 30 percent over ten minutes.", set: { bedroom: 0.3 } },
    { t: "06:48", title: "Sunrise", text: "East blinds open as the sun clears the roofs. Bedroom lamp off.", set: { bedroom: 0, kitchen: 0.5, bath: 0.6 }, blinds: 1 },
    { t: "07:40", title: "Breakfast", text: "Kitchen at 50 percent, living room stays off: the sun does it.", set: { bath: 0 } },
    { t: "08:30", title: "Last one out", text: "Away mode: doors locked, heating to 17 C, every light off.", set: { kitchen: 0, living: 0, study: 0, bedroom: 0, kids: 0, bath: 0 }, away: true },
    { t: "12:45", title: "Midday glare", text: "South blinds drop to 40 percent to keep the living room cool.", set: {}, blinds: 0.6 },
    { t: "15:30", title: "Study occupied", text: "Someone works from home: study heats to 21 C, desk light on.", set: { study: 0.6 }, away: false },
    { t: "17:40", title: "Home again", text: "Front door unlocks for a known phone; heating back to 21.5 C.", set: { living: 0.35 } },
    { t: "18:30", title: "Cooking", text: "Kitchen to 80 percent, extractor follows the hob.", set: { kitchen: 0.8, living: 0.5 } },
    { t: "19:52", title: "Sunset", text: "Blinds close, living room lamps go warm at 2,700 K.", set: { living: 0.75, kitchen: 0.4, kids: 0.5 }, blinds: 0 },
    { t: "21:00", title: "Wind down", text: "Small bedroom to 10 percent for the night light; landing dims.", set: { kids: 0.1, bedroom: 0.45, study: 0 } },
    { t: "22:30", title: "Lights low", text: "Living room off, bedroom at 20 percent for reading.", set: { living: 0, kitchen: 0, bedroom: 0.2 } },
    { t: "23:00", title: "Night", text: "Doors checked and locked, heating sets back to 18 C.", set: { bedroom: 0, kids: 0.05 } },
  ],

  // heating: planned setpoints over the day (workday and weekend), comfort band, sample
  heating: {
    band: [19.5, 22],
    workday: [[0, 18], [6, 21], [8.5, 17], [15.5, 21], [17.5, 21.5], [23, 18], [24, 18]],
    weekend: [[0, 18], [7.5, 21], [11, 21.5], [23.5, 18], [24, 18]],
  },

  away: [
    ["0 s", "Every door locks and reports back"],
    ["0 s", "Lights off in every room, even the forgotten one"],
    ["2 s", "Heating sets back to 17 C"],
    ["5 s", "South blinds half close against the afternoon sun"],
    ["Later", "Heating starts again 40 minutes before the first phone heads home"],
  ],

  devices: [
    ["Lights", "Bulbs, strips, dimmers and wall switches"],
    ["Heating", "Radiator valves, underfloor zones and thermostats"],
    ["Blinds and curtains", "Motors on rollers, venetians and tracks"],
    ["Locks", "Front and back doors, gates and garage"],
    ["Sensors", "Motion, doors and windows, temperature, humidity"],
    ["Power", "Plugs and meters that show what each room uses"],
  ],
  standards: "Works over Thread, Matter, Zigbee and Wi-Fi (sample list). No hub to buy if your router speaks Thread.",

  plans: [
    { name: "Home", month: 0, year: 0, note: "One house, every room", items: ["Lights, heating and blinds", "Sunrise and sunset schedule", "Away mode", "Runs on the hub, works offline"] },
    { name: "Home Plus", month: 4, year: 40, note: "For houses that learn", items: ["Everything in Home", "Heating that learns your week", "Up to three homes", "Energy report every Sunday"] },
  ],

  faq: [
    ["Does Aubade need the internet to work?", "No. The schedule, the sun times and every switch run on the hub in your house. The app reaches it from outside when you allow it."],
    ["How does it know when the sun rises?", "From your postcode and the date. It works out sunrise, sunset and the sun's height for each window, so the blinds move for your house, not a city average."],
    ["Will it switch things on while I am away?", "Only what you ask for. Away mode turns everything off; you can add a lamp that comes on at dusk so the house looks lived in."],
    ["Can I keep my light switches?", "Yes. Wall switches keep working and Aubade notices: switch a light off by hand and it will not switch it back on that evening."],
  ],
};

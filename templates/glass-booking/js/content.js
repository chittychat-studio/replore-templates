/*
  content.js: everything the pages show, in one place. Edit the huts, the trail, prices and questions here.
  Every name, altitude, price and bunk count is SAMPLE content for the Saddleback template (an invented traverse;
  no real huts). Bunk availability is made up from the date so the demo behaves like a live booking.
  Original work for Cardzo. MIT licence.
*/
window.SB = {
  brand: "Saddleback",
  currency: "EUR",
  season: { opens: "2026-06-20", closes: "2026-09-20" },
  defaultStart: "2026-07-28",
  dormSize: 12,

  // the five huts in walking order; price = half board per walker per night (member, non-member)
  huts: [
    { id: "col", name: "Col Refuge", alt: 2180, km: 6.5, warden: "Open, pass clear", price: [62, 82], next: "4 h 30 min", nextVia: "via the Larch Shoulder",
      note: "Stone refuge under the first col; the dormitory looks back down the valley you came up.", dorm: "Dormitory A, 12 bunks under the eaves" },
    { id: "cloud", name: "Cloud Ridge Hut", alt: 2640, km: 15.5, warden: "Open, snow patches on the north side", price: [68, 88], next: "5 h 10 min", nextVia: "via the North Col (2,810 m)",
      note: "On the ridge itself, above the icefall; most mornings start above the cloud.", dorm: "Dormitory B, timber loft, 12 bunks" },
    { id: "basin", name: "Glacier Basin Hut", alt: 2410, km: 22, warden: "Open, path rerouted at the moraine", price: [64, 84], next: "6 h 20 min", nextVia: "via the Pinnacle Col (2,950 m)",
      note: "Below the glacier snout, with a drying room that earns its name.", dorm: "Dormitory C, 12 bunks, window side east" },
    { id: "pinnacle", name: "Pinnacle Bivouac", alt: 2890, km: 29, warden: "Open, the highest night of the route", price: [74, 94], next: "4 h 40 min", nextVia: "down the West Couloir path",
      note: "Small and high; the warden rings a bell at 05:30 for the sunrise on the ridge.", dorm: "Bunk room, 12 bunks in two tiers" },
    { id: "lake", name: "Lake Sentry", alt: 1950, km: 36.5, warden: "Open, last night of the traverse", price: [58, 78], next: "1 h 30 min", nextVia: "to the valley bus at Tarn Bridge",
      note: "Beside a green tarn; the last dinner of the traverse and a short walk out.", dorm: "Lake dormitory, 12 bunks" },
  ],

  // the trail as [km, altitude] points; the profile, the walker and the stage numbers are drawn from this
  trail: [
    [0, 1240], [2.2, 1520], [4.4, 1860], [6.5, 2180], [8.6, 2390], [10.4, 2560], [12.8, 2420], [15.5, 2640],
    [17.4, 2760], [18.9, 2810], [20.4, 2600], [22, 2410], [24.2, 2640], [26.1, 2950], [27.6, 2860], [29, 2890],
    [31, 2600], [33.2, 2280], [36.5, 1950], [38.4, 1880], [40.2, 1820],
  ],
  start: { name: "Valley Gate", alt: 1240 },
  finish: { name: "Tarn Bridge bus stop", alt: 1820 },

  included: [
    ["Dinner", "Three courses at 18:30: soup, a hot main from the hut kitchen, something sweet. Tell the hut about diets when you book."],
    ["Breakfast", "From 05:30: bread, muesli, cheese, jam and as much tea or coffee as the morning needs. Flask filling included."],
    ["A bunk and blankets", "Pillow and blankets on every bunk. Bring a light sleeping-bag liner; huts sell them if you forget."],
    ["The drying room", "Boots, socks and wet layers go in the warm room by the door. Hooks and racks for everyone."],
    ["Water", "Drinking water at every hut, filtered from the spring. Showers only at Lake Sentry, coins at the bar."],
    ["The warden's briefing", "Each evening: the weather for the next stage, the path conditions and the time you should leave."],
  ],

  faq: [
    ["What happens if bad weather closes a pass?", "The warden decides each evening. If the next stage is closed you stay a second night, or take the low path to the next hut. Nights you cannot use because of a closure are moved or refunded in full."],
    ["Do I need a sleeping bag?", "No. Every bunk has a pillow and blankets. A light sleeping-bag liner is required for hygiene; you can buy one at the first hut."],
    ["Can the huts cook for my diet?", "Yes, vegetarian, vegan and gluten-free dinners are cooked at all five huts. Add a note to your request and it reaches every hut on your route."],
    ["Can I book only some of the nights?", "Yes. Pick any run of nights in order; the traverse works from either end and you can start or leave at any hut with a valley path."],
    ["How does cancelling work?", "Free up to 14 days before your first night. After that, each hut keeps one night's half board unless they can give your bunks to the waitlist."],
  ],
};

/*
  content.js: the one place to edit Waymark's words and sample data. The header, footer, hero routes,
  sample itinerary, packing list, trips, plans and questions are rendered from here by js/site.js,
  js/home.js and js/trip.js. Page-only copy sits in the HTML, marked with EDIT: comments.
  Waymark, its towns, times and fares are sample content. No real operator, timetable or price.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Waymark",
  logo: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 37s-12-12.5-12-21a12 12 0 0 1 24 0c0 8.5-12 21-12 21Z" fill="var(--coral)" stroke="var(--line)" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="16" r="4.5" fill="var(--paper)" stroke="var(--line)" stroke-width="2.5"/></svg>',
  nav: [
    { label: "Trips", href: "index.html#trips", page: "" },
    { label: "Planner", href: "index.html#planner", page: "" },
    { label: "Packing", href: "index.html#packing", page: "" },
    { label: "Sample trip", href: "trip.html", page: "trip" },
    { label: "Plans", href: "index.html#plans", page: "" }
  ],
  cta: { label: "Get the app", href: "index.html#plans" },

  // Hero: three sample routes drawn on the same panorama. "path" ids live in index.html (#route-*).
  routes: {
    coast: { tab: "Coast", from: "Halden", to: "Port Ess", date: "Sat 14 Jun", mode: "Train", time: "09:12", seat: "Coach C, 41", legs: "2 trains, 1 walk", note: "Over the viaduct, then along the sea wall." },
    lakes: { tab: "Lakes", from: "Halden", to: "Lake Orm", date: "Mon 16 Jun", mode: "Bus", time: "08:40", seat: "Any seat", legs: "1 bus, 1 boat", note: "Up the valley road to the water." },
    islands: { tab: "Islands", from: "Port Ess", to: "Skerry", date: "Wed 18 Jun", mode: "Ferry", time: "14:40", seat: "Deck", legs: "1 ferry", note: "Fifty minutes across, if the sea agrees." }
  },

  // The sample itinerary (home planner and trip.html). Map coordinates are in the 600 x 440 map viewBox.
  days: [
    {
      day: "Day 1", title: "Halden to Port Ess", sum: "2 h 05 min moving, 3 legs",
      stops: [{ n: 1, x: 90, y: 330, name: "Halden" }, { n: 2, x: 300, y: 250, name: "Viaduct halt" }, { n: 3, x: 470, y: 150, name: "Port Ess" }],
      legs: [
        { time: "09:12", mode: "Train", what: "Halden to Viaduct halt", dur: "48 min", note: "Sit on the left for the arches." },
        { time: "10:20", mode: "Walk", what: "Down to the river path", dur: "25 min", note: "Flat, signed, a bench halfway." },
        { time: "11:05", mode: "Train", what: "Viaduct halt to Port Ess", dur: "52 min", note: "Last coach stops nearest the harbour." }
      ]
    },
    {
      day: "Day 2", title: "Port Ess and the sea wall", sum: "On foot all day",
      stops: [{ n: 1, x: 470, y: 150, name: "Port Ess" }, { n: 2, x: 520, y: 260, name: "Lighthouse" }, { n: 3, x: 400, y: 330, name: "Salt pans" }],
      legs: [
        { time: "09:30", mode: "Walk", what: "Harbour to the lighthouse", dur: "40 min", note: "Along the sea wall. Windy after noon." },
        { time: "13:00", mode: "Walk", what: "Lighthouse to the salt pans", dur: "55 min", note: "Lunch at the pans kiosk (sample)." },
        { time: "16:10", mode: "Bus", what: "Salt pans back to Port Ess", dur: "18 min", note: "Route 4, hourly. Card or cash." }
      ]
    },
    {
      day: "Day 3", title: "Across to Skerry", sum: "50 min at sea",
      stops: [{ n: 1, x: 470, y: 150, name: "Port Ess" }, { n: 2, x: 540, y: 370, name: "Skerry" }],
      legs: [
        { time: "14:40", mode: "Ferry", what: "Port Ess to Skerry", dur: "50 min", note: "Plan B if it is cancelled: the 17:10." },
        { time: "15:45", mode: "Walk", what: "Quay to the guest house", dur: "12 min", note: "Uphill. Bags on wheels are fine." }
      ]
    },
    {
      day: "Day 4", title: "The long way home", sum: "3 h 10 min moving, 3 legs",
      stops: [{ n: 1, x: 540, y: 370, name: "Skerry" }, { n: 2, x: 470, y: 150, name: "Port Ess" }, { n: 3, x: 210, y: 110, name: "Lake Orm" }, { n: 4, x: 90, y: 330, name: "Halden" }],
      legs: [
        { time: "08:15", mode: "Ferry", what: "Skerry to Port Ess", dur: "50 min", note: "First boat. Coffee on board." },
        { time: "09:30", mode: "Bus", what: "Port Ess to Lake Orm", dur: "1 h 05 min", note: "Valley road. Stop for an hour at the lake." },
        { time: "12:20", mode: "Bus", what: "Lake Orm to Halden", dur: "1 h 15 min", note: "Same route, the other way round." }
      ]
    }
  ],

  // Packing list. "shape" picks the drawing that lands in the suitcase.
  packing: [
    { id: "coat", label: "Rain jacket", group: "Wear", shape: "coat" },
    { id: "socks", label: "Two pairs of wool socks", group: "Wear", shape: "socks" },
    { id: "shoes", label: "Shoes you can walk in all day", group: "Wear", shape: "shoes" },
    { id: "tickets", label: "Tickets (saved offline)", group: "Papers", shape: "tickets" },
    { id: "id", label: "ID card", group: "Papers", shape: "card" },
    { id: "charger", label: "Charger and plug", group: "Bits", shape: "charger" },
    { id: "bottle", label: "Water bottle", group: "Bits", shape: "bottle" },
    { id: "book", label: "One book for the ferry", group: "Bits", shape: "book" }
  ],

  // Sample trips (home "trips" row and trip.html links).
  trips: [
    { name: "The coast line", nights: "4 nights", legs: "Train, walk, ferry", tone: "sea", href: "trip.html" },
    { name: "Three lakes by bus", nights: "5 nights", legs: "Bus, boat", tone: "palm", href: "trip.html" },
    { name: "Islands, slowly", nights: "6 nights", legs: "Ferry, bike", tone: "sun", href: "trip.html" },
    { name: "Night train south", nights: "3 nights", legs: "Sleeper, tram", tone: "coral", href: "trip.html" }
  ],

  plans: [
    {
      name: "Free", price: "0", per: "forever",
      blurb: "Plan one trip at a time and keep it offline.",
      items: ["One trip at a time", "Day-by-day planner", "Offline maps for that trip", "Packing list"],
      action: "Start planning", href: "#plans"
    },
    {
      name: "Explorer", price: "3", per: "a month",
      blurb: "For people who are always half planning the next one.",
      items: ["Every trip you like", "Share a trip with up to six people", "Plan B for every ferry and train", "Weather along the route", "Cancel in two taps"],
      action: "Try Explorer for 14 days", href: "#plans", featured: true
    }
  ],

  faq: [
    { q: "Does Waymark sell tickets?", a: "No. Waymark (a sample brand) plans the trip and keeps your tickets in one place. You buy them from the operator and add them to the trip." },
    { q: "Does it work with no signal?", a: "Yes. Each trip's maps, times and tickets are saved to your phone when you plan it, so a tunnel or a ferry crossing changes nothing." },
    { q: "What happens when a ferry is cancelled?", a: "On Explorer, every leg has a Plan B: the next sailing or another way round, ready before you need it." },
    { q: "Can my friends edit the trip?", a: "On Explorer you can share a trip with up to six people. Everyone sees the same days, the same list and who is packing what." },
    { q: "Can I cancel Explorer?", a: "Any time, in two taps. Your trips stay, and you keep one active trip on Free." }
  ],

  footer: {
    line: "Slow trips by train, ferry and the odd bus, planned on one map.",
    columns: [
      { title: "Plan", links: [{ label: "Planner", href: "index.html#planner" }, { label: "Packing", href: "index.html#packing" }, { label: "Sample trip", href: "trip.html" }] },
      { title: "Waymark", links: [{ label: "Trips", href: "index.html#trips" }, { label: "Plans", href: "index.html#plans" }, { label: "Questions", href: "index.html#questions" }] },
      { title: "Contact", links: [{ label: "hello@waymark.example", href: "mailto:hello@waymark.example" }] }
    ],
    small: "Sample site made with the Waymark template. Waymark, its towns, times and fares are fictional."
  }
};

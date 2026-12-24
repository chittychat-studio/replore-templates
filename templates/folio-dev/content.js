/*
  content.js: every word, number, link and image path on the site lives here.
  Edit this file, save, refresh. You do not need to touch index.html, css/ or js/ to change
  what the site says.

  Rules of thumb
  - Text is inserted as plain text, so any character is safe. Inside paragraphs you may use
    `code` (backticks) and [a link](https://example.com); nothing else is interpreted.
  - Slugs (project and post addresses) are lowercase words joined by dashes.
  - Leave a link's href as "" to hide it.
  - Images live in assets/. IMAGES.md lists every slot with its size and subject.

  SAMPLE CONTENT: Nadia Rahimi, her clients, numbers, quotes and projects are fictional.
  Replace all of it before you publish.
*/
window.FOLIO = {
  site: {
    title: "Nadia Rahimi, product engineer",
    description: "Nadia Rahimi builds offline-first and realtime software for field teams, transit and logistics. Sample portfolio.",
    // Shown in the footer. Delete the text (set it to "") once the content is yours.
    sampleNote: "Sample content. Nadia Rahimi, her clients, figures and quotes are fictional; replace them with your own."
  },

  person: {
    name: "Nadia Rahimi",
    // Carried in the hero's 3D field and used as the browser tab icon text. One or two letters.
    initials: "NR",
    role: "Product engineer",
    location: "Rotterdam, working across Europe",
    email: "nadia@example.com",
    cv: { label: "Download CV", href: "assets/cv/nadia-rahimi-cv.pdf", file: "nadia-rahimi-cv.pdf", size: "PDF, 4 KB" },
    portrait: {
      src: "assets/portrait.svg",
      alt: "Placeholder for a portrait of Nadia Rahimi",
      width: 960,
      height: 1200
    },
    availability: "Taking on two new projects from February 2027.",
    socials: [
      { label: "GitHub", href: "https://github.com/your-username" },
      { label: "Mastodon", href: "https://mastodon.social/@your-username" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/your-username" },
      { label: "RSS", href: "" }
    ]
  },

  // Navigation in the header and the first entries of the command palette.
  nav: [
    { label: "Work", href: "#/projects" },
    { label: "Writing", href: "#/writing" },
    { label: "Uses", href: "#/uses" },
    { label: "Contact", href: "#/contact" }
  ],

  hero: {
    // Keep it to about 32 characters so it holds two lines at every width.
    headline: "I build software for bad signal.",
    lead: "Offline-first and realtime apps for field teams, transit and logistics. I also maintain Tidepool, an open-source sync engine.",
    primary: { label: "See selected work", href: "#/projects" },
    secondary: { label: "Download CV" }
  },

  // The proof row under the hero. Use real figures only.
  proof: [
    { value: "9", label: "years shipping production software" },
    { value: "34", label: "projects shipped, from prototypes to platforms" },
    { value: "14.2k", label: "GitHub stars across my open-source work" }
  ],

  home: {
    workHeading: "Selected work",
    workLink: "All projects",
    // Three slugs from projects below, in the order they appear.
    featured: ["tidepool", "maasline-departures", "fieldbook"],

    aboutHeading: "About",
    about: [
      "I have spent nine years on software that has to keep working when the network does not: a survey app used on mudflats three weeks from a charger, departure boards on 1,900 tram stops, and the sync engine underneath both.",
      "I work best as the engineer who sits between product and infrastructure. I write the RFC, build the first version, measure it in the field and hand over something the team can run without me. Before code I studied cartography, which explains the maps."
    ],
    stackHeading: "Stack",
    stack: [
      { group: "Languages", items: ["TypeScript", "Rust", "SQL", "Kotlin", "Swift, reading level"] },
      { group: "Product", items: ["React and React Native", "Web components", "Service workers", "MapLibre", "Accessibility audits"] },
      { group: "Sync and data", items: ["CRDTs", "SQLite and PGlite", "Postgres", "Server-sent events", "WebSockets"] },
      { group: "Running it", items: ["Cloudflare Workers", "Fly.io", "OpenTelemetry", "Grafana", "GitHub Actions"] }
    ],

    experienceHeading: "Experience",
    experienceIntro: "Nine years, four teams, one theme: software that holds up when conditions are poor.",

    writingHeading: "Writing",
    writingLink: "All posts",

    testimonialsHeading: "Kind words",

    contactHeading: "Contact",
    contactText: "Tell me what has to keep working when the signal drops. I reply within two working days.",
    copyLabel: "Copy email",
    copiedLabel: "Copied to clipboard",
    copyFailedLabel: "Press Ctrl+C to copy"
  },

  experience: [
    {
      period: "2024 to now",
      current: true,
      role: "Independent product engineer",
      company: "Self-employed",
      place: "Rotterdam",
      summary: "Short engagements with teams whose apps fail in the field. Most start as a two-week audit and end with a shipped sync layer.",
      highlights: [
        "Rebuilt the Groen & Co checkout: largest paint from 4.8 s to 1.6 s on a mid-range phone.",
        "Maintain Tidepool full time on sponsorship and support contracts."
      ]
    },
    {
      period: "2021 to 2024",
      role: "Staff engineer, realtime platform",
      company: "Maasline Transit",
      place: "Rotterdam",
      summary: "Led the team of five that replaced polling with a push pipeline for departure data across trams, buses and ferries.",
      highlights: [
        "Departure updates reach stop displays in 600 ms at the 95th percentile, down from 4.1 s.",
        "Wrote the incident runbook still used for the 1,900 displays on the network."
      ]
    },
    {
      period: "2019 to 2021",
      role: "Senior frontend engineer",
      company: "Kade Labs",
      place: "Amsterdam",
      summary: "Agency work for public-sector and logistics clients, mostly offline-capable web apps and design systems.",
      highlights: [
        "Built Fieldbook, the offline survey app for the Wadden Survey Trust.",
        "Started the internal accessibility review every launch now passes through."
      ]
    },
    {
      period: "2017 to 2019",
      role: "Software engineer",
      company: "Polder Health",
      place: "Utrecht",
      summary: "First job out of a cartography degree: a home-care scheduling app for nurses who spend the day in basements and lifts.",
      highlights: [
        "Shipped the offline visit log that started my interest in sync."
      ]
    }
  ],

  /*
    Projects. Each one gets a page at #/projects/<slug>.
      cover: 16:10 image (see IMAGES.md). tags: used by the filters on the Projects page.
      architecture: boxes on a small grid (col 0 to 4, row 0 to 2) and arrows between them.
        kind: "client" | "service" | "store" | "external". ours: true highlights what you built.
  */
  projects: [
    {
      slug: "tidepool",
      title: "Tidepool",
      summary: "An open-source sync engine that lets web and mobile apps work offline and merge cleanly when they reconnect.",
      year: "2021 to now",
      tags: ["Open source", "Offline-first", "Developer tools"],
      cover: { src: "assets/covers/tidepool.svg", alt: "Tidepool's conflict view: two device timelines merging into one shared log" },
      facts: [
        { label: "Role", value: "Creator and maintainer" },
        { label: "Team", value: "Me and 140 contributors" },
        { label: "Licence", value: "MIT" },
        { label: "Status", value: "Version 3, stable" }
      ],
      problem: [
        "Every offline-first app I had built carried its own fragile sync code: a queue of pending writes, a retry loop, and a merge function nobody dared to touch. Each one broke in a different way when two people edited the same record on a train.",
        "Tidepool moves that into a library. Apps write to a local SQLite database as if the network did not exist; Tidepool records each change as an operation, ships it when it can, and merges with rules the app declares per field."
      ],
      stack: [
        { name: "TypeScript", why: "The client library and the type-safe schema builder." },
        { name: "Rust and WebAssembly", why: "The merge core, shared by the browser, Node and React Native." },
        { name: "SQLite and PGlite", why: "Local storage on devices; Postgres on the server speaks the same operations." },
        { name: "Cloudflare Workers", why: "The reference relay, cheap to run close to every user." }
      ],
      architecture: {
        caption: "Writes land locally first. The relay only forwards operations; the merge runs the same code on every device.",
        nodes: [
          { id: "app", label: "Your app", note: "React, React Native", col: 0, row: 0, kind: "client" },
          { id: "local", label: "Local SQLite", note: "source of truth offline", col: 0, row: 2, kind: "store" },
          { id: "core", label: "Merge core", note: "Rust, compiled to Wasm", col: 1, row: 1, kind: "service", ours: true },
          { id: "relay", label: "Relay", note: "Workers, WebSocket", col: 3, row: 1, kind: "service", ours: true },
          { id: "pg", label: "Postgres", note: "durable log", col: 4, row: 0, kind: "store" },
          { id: "peer", label: "Other devices", note: "same core", col: 4, row: 2, kind: "client" }
        ],
        edges: [
          { from: "app", to: "core", label: "writes" },
          { from: "core", to: "local", label: "applies" },
          { from: "core", to: "relay", label: "operations" },
          { from: "relay", to: "pg", label: "appends" },
          { from: "relay", to: "peer", label: "fans out" }
        ]
      },
      results: [
        { value: "11.8k", label: "GitHub stars" },
        { value: "140", label: "contributors" },
        { value: "0", label: "lost writes reported since version 2" }
      ],
      resultsText: "Tidepool runs in production at transit, healthcare and field-research teams. Version 3 cut the client bundle from 210 KB to 74 KB by moving the merge core to WebAssembly.",
      links: [
        { label: "Source on GitHub", href: "https://github.com/your-username/tidepool" },
        { label: "Documentation", href: "https://example.com/tidepool" }
      ]
    },
    {
      slug: "maasline-departures",
      title: "Maasline departures",
      summary: "A push pipeline that gets live departure times onto 1,900 tram, bus and ferry stop displays in under a second.",
      year: "2021 to 2024",
      tags: ["Realtime", "Performance"],
      cover: { src: "assets/covers/maasline.svg", alt: "A Maasline stop display listing the next trams with minutes to departure" },
      facts: [
        { label: "Role", value: "Staff engineer, tech lead" },
        { label: "Client", value: "Maasline Transit" },
        { label: "Team", value: "Five engineers" },
        { label: "Duration", value: "Three years" }
      ],
      problem: [
        "Stop displays polled a central API every 30 seconds, so a delayed tram could show as arriving for half a minute after it had already gone. On a busy line that is a crowd of people waiting for nothing.",
        "We needed every display, app and website to agree on the same departure time within a second, on a network of old displays with patchy 4G modems."
      ],
      stack: [
        { name: "Kotlin", why: "The ingest service that reads vehicle positions and timetable changes." },
        { name: "Postgres with logical replication", why: "One durable source of departures, streamed out as changes." },
        { name: "Server-sent events", why: "One long-lived connection per display; survives proxies better than WebSockets." },
        { name: "TypeScript web components", why: "A display client small enough for the oldest hardware on the network." }
      ],
      architecture: {
        caption: "Vehicles report positions, the predictor turns them into departures, and every screen subscribes to the stops it shows.",
        nodes: [
          { id: "avl", label: "Vehicle feed", note: "positions every 5 s", col: 0, row: 0, kind: "external" },
          { id: "tt", label: "Timetable", note: "planned trips", col: 0, row: 2, kind: "external" },
          { id: "pred", label: "Predictor", note: "Kotlin", col: 1, row: 1, kind: "service", ours: true },
          { id: "db", label: "Departures", note: "Postgres", col: 2, row: 1, kind: "store" },
          { id: "fan", label: "Fan-out", note: "server-sent events", col: 3, row: 1, kind: "service", ours: true },
          { id: "disp", label: "Stop displays", note: "1,900 screens", col: 4, row: 0, kind: "client", ours: true },
          { id: "apps", label: "App and website", note: "same stream", col: 4, row: 2, kind: "client" }
        ],
        edges: [
          { from: "avl", to: "pred", label: "" },
          { from: "tt", to: "pred", label: "" },
          { from: "pred", to: "db", label: "writes" },
          { from: "db", to: "fan", label: "changes" },
          { from: "fan", to: "disp", label: "per stop" },
          { from: "fan", to: "apps", label: "per stop" }
        ]
      },
      results: [
        { value: "600 ms", label: "95th percentile, update to display, down from 4.1 s" },
        { value: "92%", label: "fewer requests to the central API" },
        { value: "1,900", label: "stop displays on the new pipeline" }
      ],
      resultsText: "Complaints about wrong departure times fell by two thirds in the first quarter after launch. The same stream now feeds the app and the website, so all three always agree.",
      links: [
        { label: "Talk: a departure board that never lies", href: "#/writing/a-departure-board-that-never-lies" }
      ]
    },
    {
      slug: "fieldbook",
      title: "Fieldbook",
      summary: "An offline survey app for ecologists counting birds on the Wadden mudflats, weeks away from a reliable connection.",
      year: "2020",
      tags: ["Offline-first", "Mobile", "Data viz"],
      cover: { src: "assets/covers/fieldbook.svg", alt: "Fieldbook's map: survey plots on a tidal flat with counted species pinned" },
      facts: [
        { label: "Role", value: "Lead engineer" },
        { label: "Client", value: "Wadden Survey Trust" },
        { label: "Team", value: "Two engineers, one designer" },
        { label: "Duration", value: "Seven months" }
      ],
      problem: [
        "Survey teams recorded counts on paper, then typed them up after each trip. A season of data took two months to reach the researchers, and smudged sheets cost about one count in twenty.",
        "The app had to work for three weeks without a connection, on cheap Android tablets, in rain and with gloves on, and sync over a satellite link measured in kilobytes per second."
      ],
      stack: [
        { name: "React Native", why: "One codebase for the tablets the trust already owned." },
        { name: "SQLite", why: "Every count is written locally first, with the plot and the time." },
        { name: "MapLibre with offline tiles", why: "Plots and tide lines visible with no signal at all." },
        { name: "A delta sync over HTTP", why: "Compressed batches small enough for a satellite uplink." }
      ],
      architecture: {
        caption: "Each tablet is complete on its own. Sync sends compressed deltas whenever any link is up, in either direction.",
        nodes: [
          { id: "tab", label: "Tablet app", note: "React Native", col: 0, row: 1, kind: "client", ours: true },
          { id: "sqlite", label: "SQLite", note: "counts and plots", col: 1, row: 2, kind: "store" },
          { id: "tiles", label: "Offline tiles", note: "MapLibre", col: 1, row: 0, kind: "store" },
          { id: "sync", label: "Delta sync", note: "batched, gzip", col: 2, row: 1, kind: "service", ours: true },
          { id: "sat", label: "Satellite link", note: "when available", col: 3, row: 1, kind: "external" },
          { id: "api", label: "Trust database", note: "Postgres and exports", col: 4, row: 1, kind: "store" }
        ],
        edges: [
          { from: "tab", to: "sqlite", label: "writes" },
          { from: "tab", to: "tiles", label: "reads" },
          { from: "sqlite", to: "sync", label: "changes" },
          { from: "sync", to: "sat", label: "deltas" },
          { from: "sat", to: "api", label: "" }
        ]
      },
      results: [
        { value: "2 days", label: "from field to researchers, down from two months" },
        { value: "21 days", label: "longest stretch used fully offline" },
        { value: "0", label: "counts lost in the first two seasons" }
      ],
      resultsText: "The trust now runs all twelve of its survey programmes on Fieldbook. The sync design became the first version of Tidepool.",
      links: [
        { label: "Case study (PDF)", href: "" }
      ]
    },
    {
      slug: "kassa-checkout",
      title: "Kassa checkout",
      summary: "A rebuild of an online grocer's checkout that made it fast on the mid-range phones most customers use.",
      year: "2025",
      tags: ["Performance"],
      cover: { src: "assets/covers/kassa.svg", alt: "A network waterfall before and after the checkout rebuild" },
      facts: [
        { label: "Role", value: "Independent engineer" },
        { label: "Client", value: "Groen & Co" },
        { label: "Team", value: "Me and their web team of three" },
        { label: "Duration", value: "Ten weeks" }
      ],
      problem: [
        "The checkout loaded 1.9 MB of JavaScript before a customer could tap Pay, most of it analytics and an unused component library. On a three-year-old Android phone the page took almost five seconds to show the basket.",
        "The rebuild had to keep every payment method and every tracking agreement the business relied on, and ship without a freeze on their weekly releases."
      ],
      stack: [
        { name: "Server-rendered HTML", why: "The basket and totals arrive in the first response." },
        { name: "Islands of TypeScript", why: "Script only for address lookup and payment, loaded when needed." },
        { name: "Partytown-style worker", why: "Third-party tags moved off the main thread." },
        { name: "Real-user monitoring", why: "Measured on customers' phones, not on our laptops." }
      ],
      architecture: {
        caption: "The page is HTML first; payment and address lookup load as small islands, and tags run in a worker.",
        nodes: [
          { id: "edge", label: "Edge render", note: "basket and totals", col: 0, row: 1, kind: "service", ours: true },
          { id: "html", label: "Checkout page", note: "HTML first", col: 1, row: 1, kind: "client", ours: true },
          { id: "addr", label: "Address island", note: "on focus", col: 2, row: 0, kind: "client" },
          { id: "pay", label: "Payment island", note: "on view", col: 2, row: 2, kind: "client" },
          { id: "worker", label: "Tag worker", note: "off main thread", col: 3, row: 1, kind: "service", ours: true },
          { id: "psp", label: "Payment provider", note: "", col: 4, row: 2, kind: "external" }
        ],
        edges: [
          { from: "edge", to: "html", label: "streams" },
          { from: "html", to: "addr", label: "" },
          { from: "html", to: "pay", label: "" },
          { from: "html", to: "worker", label: "events" },
          { from: "pay", to: "psp", label: "" }
        ]
      },
      results: [
        { value: "1.6 s", label: "largest paint on a mid-range phone, from 4.8 s" },
        { value: "+6.2%", label: "completed checkouts over the following quarter" },
        { value: "310 KB", label: "JavaScript on the page, from 1.9 MB" }
      ],
      resultsText: "The team kept the measurement dashboard and a budget check in their pipeline, so the page has not grown back.",
      links: [
        { label: "Write-up: shaving three seconds off a checkout", href: "#/writing/shaving-three-seconds-off-a-checkout" }
      ]
    },
    {
      slug: "inkwell",
      title: "Inkwell",
      summary: "A small library for collaborative rich text on top of Tidepool, with cursors, comments and undo per person.",
      year: "2023 to now",
      tags: ["Open source", "Realtime", "Developer tools"],
      cover: { src: "assets/covers/inkwell.svg", alt: "Two people editing one paragraph, each with a named cursor" },
      facts: [
        { label: "Role", value: "Creator" },
        { label: "Team", value: "Me and 30 contributors" },
        { label: "Licence", value: "MIT" },
        { label: "Status", value: "Version 1.4" }
      ],
      problem: [
        "Teams using Tidepool kept asking how to put a shared document inside their app. Existing editors either brought their own sync server or lost formatting when two people edited the same sentence.",
        "Inkwell is a text type for Tidepool: it stores characters and marks as a sequence that merges without conflicts, and leaves the editor surface to the app."
      ],
      stack: [
        { name: "TypeScript", why: "The sequence type, marks and the undo manager." },
        { name: "ProseMirror binding", why: "The reference editor surface; others are welcome." },
        { name: "Tidepool", why: "Transport, storage and presence come for free." }
      ],
      architecture: {
        caption: "Inkwell is a data type, not a server: the editor talks to it, and Tidepool moves its operations.",
        nodes: [
          { id: "ed", label: "Editor", note: "ProseMirror", col: 0, row: 1, kind: "client" },
          { id: "ink", label: "Inkwell", note: "sequence and marks", col: 1, row: 1, kind: "service", ours: true },
          { id: "undo", label: "Undo per person", note: "", col: 2, row: 0, kind: "service", ours: true },
          { id: "tp", label: "Tidepool", note: "sync and presence", col: 3, row: 1, kind: "service" },
          { id: "others", label: "Collaborators", note: "", col: 4, row: 1, kind: "client" }
        ],
        edges: [
          { from: "ed", to: "ink", label: "steps" },
          { from: "ink", to: "undo", label: "" },
          { from: "ink", to: "tp", label: "operations" },
          { from: "tp", to: "others", label: "" }
        ]
      },
      results: [
        { value: "2.1k", label: "GitHub stars" },
        { value: "14 KB", label: "gzipped, without the editor" },
        { value: "30", label: "contributors" }
      ],
      resultsText: "Inkwell powers shared notes in two of the field apps built on Tidepool.",
      links: [
        { label: "Source on GitHub", href: "https://github.com/your-username/inkwell" }
      ]
    },
    {
      slug: "berth-board",
      title: "Berth board",
      summary: "A live planning board for a container terminal, showing every vessel, berth and crane across the next 72 hours.",
      year: "2020",
      tags: ["Realtime", "Data viz"],
      cover: { src: "assets/covers/berth.svg", alt: "Berth board: vessels as bars along a quay timeline, coloured by status" },
      facts: [
        { label: "Role", value: "Frontend lead" },
        { label: "Client", value: "Nieuwe Kade Terminals" },
        { label: "Team", value: "Four engineers" },
        { label: "Duration", value: "Five months" }
      ],
      problem: [
        "Planners moved vessels between berths on a whiteboard and a spreadsheet, then phoned the crane crews. A late ship meant an hour of calls and a photo of the whiteboard in a group chat.",
        "We built a board everyone sees at once: planners drag a vessel, crews see the change on their tablets within seconds."
      ],
      stack: [
        { name: "TypeScript and Canvas", why: "Smooth dragging of hundreds of bars on wall-sized screens." },
        { name: "WebSockets", why: "Two-way updates between planners and crews." },
        { name: "Postgres", why: "Every move stored with who made it and why." }
      ],
      architecture: {
        caption: "One planning service owns the schedule; boards and tablets are views that send intents and receive the result.",
        nodes: [
          { id: "ais", label: "Ship positions", note: "AIS feed", col: 0, row: 0, kind: "external" },
          { id: "plan", label: "Planning service", note: "", col: 1, row: 1, kind: "service" },
          { id: "db", label: "Schedule", note: "Postgres", col: 2, row: 2, kind: "store" },
          { id: "hub", label: "Live hub", note: "WebSockets", col: 2, row: 0, kind: "service", ours: true },
          { id: "board", label: "Planning board", note: "Canvas", col: 4, row: 0, kind: "client", ours: true },
          { id: "crew", label: "Crew tablets", note: "", col: 4, row: 2, kind: "client", ours: true }
        ],
        edges: [
          { from: "ais", to: "plan", label: "" },
          { from: "plan", to: "db", label: "stores" },
          { from: "plan", to: "hub", label: "changes" },
          { from: "hub", to: "board", label: "" },
          { from: "hub", to: "crew", label: "" }
        ]
      },
      results: [
        { value: "3 s", label: "from a planner's change to every crew tablet" },
        { value: "40 min", label: "saved per late vessel, by the terminal's own count" }
      ],
      resultsText: "The whiteboard is still on the wall. Nobody has written on it since the second month.",
      links: []
    },
    {
      slug: "swatch",
      title: "Swatch",
      summary: "A command-line tool that turns a design token file into CSS, Swift and Kotlin, and fails the build when contrast drops below AA.",
      year: "2022",
      tags: ["Open source", "Developer tools"],
      cover: { src: "assets/covers/swatch.svg", alt: "Swatch's output: a token file on the left, generated CSS and a contrast report on the right" },
      facts: [
        { label: "Role", value: "Creator" },
        { label: "Licence", value: "MIT" },
        { label: "Status", value: "Maintained, feature complete" }
      ],
      problem: [
        "Design tokens drifted between the web, iOS and Android apps at Maasline, and nobody noticed when a new colour failed contrast until an audit months later.",
        "Swatch reads one token file and writes every platform's format, then checks every text and background pair the tokens declare."
      ],
      stack: [
        { name: "Rust", why: "A single fast binary with no runtime to install in CI." },
        { name: "WCAG 2.2 contrast maths", why: "The same formula the audits use." }
      ],
      architecture: {
        caption: "One file in, three formats and a report out. The report can fail the build.",
        nodes: [
          { id: "tokens", label: "tokens.json", note: "", col: 0, row: 1, kind: "store" },
          { id: "cli", label: "Swatch", note: "Rust binary", col: 1, row: 1, kind: "service", ours: true },
          { id: "css", label: "CSS", note: "", col: 3, row: 0, kind: "client" },
          { id: "native", label: "Swift and Kotlin", note: "", col: 3, row: 1, kind: "client" },
          { id: "report", label: "Contrast report", note: "fails CI", col: 3, row: 2, kind: "client", ours: true }
        ],
        edges: [
          { from: "tokens", to: "cli", label: "reads" },
          { from: "cli", to: "css", label: "" },
          { from: "cli", to: "native", label: "" },
          { from: "cli", to: "report", label: "" }
        ]
      },
      results: [
        { value: "300", label: "GitHub stars" },
        { value: "12 ms", label: "for a 2,000-token file" }
      ],
      resultsText: "Small, finished and boring on purpose. It has needed two bug fixes in three years.",
      links: [
        { label: "Source on GitHub", href: "https://github.com/your-username/swatch" }
      ]
    },
    {
      slug: "lowband",
      title: "Lowband",
      summary: "A browser extension that replays real recordings of bad networks, a tram tunnel, a ferry, a festival, against your app.",
      year: "2024",
      tags: ["Developer tools", "Offline-first"],
      cover: { src: "assets/covers/lowband.svg", alt: "Lowband's panel: a recorded ferry crossing as a bandwidth trace with the app's requests on top" },
      facts: [
        { label: "Role", value: "Creator" },
        { label: "Licence", value: "MIT" },
        { label: "Status", value: "Beta" }
      ],
      problem: [
        "Browser throttling presets are steady: slow, but always on. Real networks drop out for eight seconds in a tunnel and come back at full speed, which is exactly where sync code breaks.",
        "Lowband records a real journey with a phone, then replays its bandwidth, latency and dropouts in the browser so the failure can be reproduced on a desk."
      ],
      stack: [
        { name: "WebExtension APIs", why: "Works in Chrome and Firefox from one codebase." },
        { name: "A tiny Android recorder", why: "Samples bandwidth and latency every 250 ms on a real trip." }
      ],
      architecture: {
        caption: "Record once on a phone, replay as often as needed in the browser.",
        nodes: [
          { id: "phone", label: "Recorder", note: "Android", col: 0, row: 1, kind: "client", ours: true },
          { id: "trace", label: "Trace file", note: "JSON", col: 1, row: 1, kind: "store" },
          { id: "ext", label: "Lowband", note: "extension", col: 2, row: 1, kind: "service", ours: true },
          { id: "app", label: "Your app", note: "under test", col: 4, row: 1, kind: "client" }
        ],
        edges: [
          { from: "phone", to: "trace", label: "records" },
          { from: "trace", to: "ext", label: "loads" },
          { from: "ext", to: "app", label: "shapes traffic" }
        ]
      },
      results: [
        { value: "18", label: "recorded journeys in the shared library" }
      ],
      resultsText: "Every sync bug in Tidepool's last two releases was reproduced with a Lowband trace before it was fixed.",
      links: [
        { label: "Source on GitHub", href: "https://github.com/your-username/lowband" }
      ]
    }
  ],

  /*
    Posts. Each one gets a page at #/writing/<slug>.
    body: a list of blocks, in order:
      { h: "A subheading" }
      { p: "A paragraph. `code` and [links](https://example.com) work inside." }
      { list: ["One", "Two"] }
      { quote: "A pulled sentence." }
      { code: "the code", lang: "ts" | "js" | "css" | "html" | "json" | "bash", file: "name.ts" }
  */
  posts: [
    {
      slug: "your-app-is-offline-more-often-than-you-think",
      title: "Your app is offline more often than you think",
      date: "2026-09-14",
      readTime: "7 min read",
      summary: "Most outages your users meet are not yours. They are a lift, a tunnel or a crowded platform. Here is how to design for them.",
      body: [
        { p: "When we instrumented the Maasline app, 1 in 9 sessions had at least one request fail for network reasons. Not server errors: requests that never arrived. The phone said it had signal. It was lying, or rather, it had signal and no bandwidth." },
        { p: "Most teams treat that as an edge case. It is the normal case for anyone who commutes, works in a warehouse or lives in a building with thick walls." },
        { h: "Write locally, send later" },
        { p: "The single change that helps most is to stop waiting for the server before showing the result. Write to local storage, update the screen, and put the change in an outbox that drains whenever it can." },
        { code: "type Change = { id: string; table: string; row: Record<string, unknown>; at: number };\n\nexport async function save(change: Change) {\n  await db.put(change.table, change.row);      // the screen updates from here\n  await outbox.add(change);                    // durable, survives a reload\n  drain();                                     // try now, but do not wait\n}\n\nasync function drain() {\n  if (draining) return;\n  draining = true;\n  try {\n    for (const change of await outbox.peek(50)) {\n      const ok = await send(change).catch(() => false);\n      if (!ok) break;                          // keep order: stop at the first failure\n      await outbox.remove(change.id);\n    }\n  } finally {\n    draining = false;\n  }\n}", lang: "ts", file: "outbox.ts" },
        { p: "Two details matter. The outbox is stored, not held in memory, so a reload does not lose writes. And it drains in order and stops at the first failure, so the server never sees an edit before the record it edits." },
        { h: "Retry on signals, not on timers" },
        { p: "A fixed retry every five seconds burns battery in a tunnel and waits too long when the signal returns. Retry when something changes: the `online` event, the tab becoming visible, or a successful request elsewhere in the app." },
        { code: "addEventListener(\"online\", drain);\ndocument.addEventListener(\"visibilitychange\", () => {\n  if (document.visibilityState === \"visible\") drain();\n});", lang: "js", file: "retry.js" },
        { h: "Say what is happening, quietly" },
        { p: "Users do not need a red banner. They need to know their work is safe. A small line such as \"Saved on this phone, will sync\" does more for trust than any spinner." },
        { list: ["Show the saved state immediately.", "Mark unsynced items, but do not block them.", "Only interrupt when a conflict needs a human decision."] },
        { quote: "Offline is not an error state. It is a place your users visit every day." },
        { p: "If you want to test all this on a desk instead of a train, [Lowband](#/projects/lowband) replays recorded journeys in the browser." }
      ]
    },
    {
      slug: "last-writer-wins-is-a-product-decision",
      title: "Last-writer-wins is a product decision",
      date: "2026-06-02",
      readTime: "6 min read",
      summary: "Conflict resolution is usually left to whoever writes the sync code. It should be decided field by field, with the people who own the product.",
      body: [
        { p: "Two dispatchers change the same vehicle's driver while one of them is in a lift. Who wins? The default answer in most sync code is whoever reached the server last. That is a product decision, made by accident." },
        { h: "Merge rules belong in the schema" },
        { p: "In Tidepool each field declares how it merges. Most fields are fine with last-writer-wins. Counters should add. Sets should union. A few fields should never merge silently and must ask a person." },
        { code: "import { table, text, counter, set, ask } from \"tidepool\";\n\nexport const vehicles = table(\"vehicles\", {\n  name: text(),                    // last writer wins\n  kilometres: counter(),           // concurrent additions both count\n  tags: set(),                     // union of both sides\n  driver: ask({                    // two different drivers? ask a human\n    message: \"Two dispatchers assigned different drivers.\",\n  }),\n});", lang: "ts", file: "schema.ts" },
        { p: "Writing the rules next to the fields means the conversation happens in code review, where the product owner can see it, instead of in an incident review." },
        { h: "Clocks lie" },
        { p: "Last-writer-wins needs an order, and device clocks are not one. Use a hybrid logical clock: the wall time, plus a counter that only moves forward when two events share a millisecond or a clock runs behind." },
        { code: "export function tick(local: Hlc, now = Date.now()): Hlc {\n  const wall = Math.max(local.wall, now);\n  const count = wall === local.wall ? local.count + 1 : 0;\n  return { wall, count, node: local.node };\n}", lang: "ts", file: "hlc.ts" },
        { p: "With that, \"last\" means the same thing on every device, even the one whose owner set the clock forward to cheat at a game." }
      ]
    },
    {
      slug: "a-departure-board-that-never-lies",
      title: "A departure board that never lies",
      date: "2025-11-20",
      readTime: "9 min read",
      summary: "How we moved 1,900 stop displays from polling to server-sent events, and what we learned about old 4G modems.",
      body: [
        { p: "A stop display has one job: tell people when the next tram leaves. When it is wrong, people miss trams or stand in the rain for nothing. Polling every 30 seconds meant it was wrong for up to 30 seconds after every change." },
        { h: "Why server-sent events" },
        { p: "WebSockets were our first choice and our first failure. Some of the oldest displays sat behind carrier proxies that closed any connection that looked unusual. Server-sent events are plain HTTP, and the proxies left them alone." },
        { code: "const source = new EventSource(\"/stops/\" + stopId + \"/departures\");\n\nsource.addEventListener(\"departures\", (event) => {\n  const next = JSON.parse(event.data);\n  render(next);\n  lastUpdate = Date.now();\n});\n\n// EventSource reconnects by itself and resends Last-Event-ID,\n// so the server can replay what the display missed.\nsource.addEventListener(\"error\", () => showStale(lastUpdate));", lang: "js", file: "display.js" },
        { h: "Say when you are unsure" },
        { p: "A display that loses its stream should not freeze on old times. After 45 seconds without news it dims the minutes and shows the planned time instead. Honest and slightly less useful beats confident and wrong." },
        { code: ".departure[data-stale] .minutes {\n  opacity: 0.55;\n}\n.departure[data-stale] .planned {\n  display: inline;\n}", lang: "css", file: "display.css" },
        { p: "The result: updates reach displays in 600 ms at the 95th percentile, and complaints about wrong times fell by two thirds." }
      ]
    },
    {
      slug: "shaving-three-seconds-off-a-checkout",
      title: "Shaving three seconds off a checkout",
      date: "2025-07-08",
      readTime: "5 min read",
      summary: "Most of the work was deleting things. The rest was moving the basket into the first response.",
      body: [
        { p: "The Groen & Co checkout took 4.8 seconds to show the basket on a mid-range phone. Nothing in the code was slow on its own; there was simply far too much of it." },
        { h: "Put the answer in the first response" },
        { p: "The basket and totals used to arrive by script after the page loaded. Rendering them on the server put the most important thing on screen with the first bytes." },
        { code: "<link rel=\"preload\" href=\"/fonts/text.woff2\" as=\"font\" type=\"font/woff2\" crossorigin>\n<main>\n  <h1>Your basket</h1>\n  <ul class=\"basket\"><!-- rendered on the server --></ul>\n  <payment-island loading=\"visible\"></payment-island>\n</main>", lang: "html", file: "checkout.html" },
        { h: "Load the rest when it is needed" },
        { list: ["Address lookup loads when the address field gets focus.", "Payment loads when its section scrolls into view.", "Third-party tags run in a worker, off the main thread."] },
        { p: "The page went from 1.9 MB of script to 310 KB, and completed checkouts rose 6.2% over the following quarter." }
      ]
    },
    {
      slug: "testing-on-a-train",
      title: "Testing on a train",
      date: "2024-12-03",
      readTime: "4 min read",
      summary: "Throttling presets are too polite. Record a real journey and replay it instead.",
      body: [
        { p: "Every network preset in browser tools is steady. Real networks are not: they drop out for eight seconds in a tunnel and come back at full speed. That transition is where sync code breaks." },
        { p: "Lowband records a journey with a phone and replays it in the browser. A trace is a plain JSON file, so you can write one by hand for a specific case." },
        { code: "{\n  \"name\": \"Maastunnel, northbound\",\n  \"sampleMs\": 250,\n  \"samples\": [\n    { \"downKbps\": 8200, \"upKbps\": 1900, \"rttMs\": 48 },\n    { \"downKbps\": 120, \"upKbps\": 40, \"rttMs\": 900 },\n    { \"downKbps\": 0, \"upKbps\": 0, \"rttMs\": null },\n    { \"downKbps\": 9100, \"upKbps\": 2100, \"rttMs\": 41 }\n  ]\n}", lang: "json", file: "maastunnel.json" },
        { p: "To load a trace in the command-line runner used in CI:" },
        { code: "npx lowband run --trace traces/maastunnel.json --url http://localhost:5173\n# exit code 1 if any write is lost during the replay", lang: "bash", file: "terminal" }
      ]
    }
  ],

  testimonials: [
    {
      quote: "Nadia found the bug that had haunted our sync for a year in her first week, then wrote the test that proved it could not come back.",
      name: "Joris van Beek",
      role: "Head of engineering, Maasline Transit"
    },
    {
      quote: "Our surveyors stopped carrying paper. That sounds small; it gave our researchers a whole extra season of analysis.",
      name: "Dr. Aaltje Smit",
      role: "Programme lead, Wadden Survey Trust"
    },
    {
      quote: "Clear about trade-offs before writing code, and calm when production was not.",
      name: "Priya Raman",
      role: "Product director, Groen & Co"
    }
  ],

  uses: {
    heading: "Uses",
    lead: "The hardware, software and small habits behind the work. Nobody is paying me to list any of it.",
    updated: "Updated October 2026",
    groups: [
      {
        name: "Hardware",
        items: [
          { name: "14-inch laptop, 32 GB memory", note: "Enough to run three phone simulators and a database without the fans." },
          { name: "A three-year-old mid-range Android phone", note: "My real test device. If it is fast here, it is fast." },
          { name: "27-inch display at 4K", note: "Text at 150 percent, one editor and one browser side by side." },
          { name: "Split keyboard with brown switches", note: "Bought for my wrists, kept for the quiet." }
        ]
      },
      {
        name: "Editor and terminal",
        items: [
          { name: "Neovim with a small config", note: "About 200 lines, read top to bottom once a year." },
          { name: "A plain terminal and tmux", note: "One session per project, named after the client." },
          { name: "A monospace font with clear zeros", note: "Departure times taught me to care about 0 and O." }
        ]
      },
      {
        name: "Apps",
        items: [
          { name: "A plain-text notes folder in git", note: "Daily notes, decisions and the occasional rant." },
          { name: "A local-first task list", note: "It syncs when it can. Naturally." },
          { name: "Grafana", note: "For clients and for my own sites." }
        ]
      },
      {
        name: "Away from the desk",
        items: [
          { name: "A folding bike", note: "Rotterdam to most clients in under 25 minutes." },
          { name: "Paper Ordnance Survey maps", note: "Old habit from the cartography years." }
        ]
      }
    ]
  },

  projectsPage: {
    heading: "Projects",
    lead: "Products, platforms and open-source tools from the last nine years. Filter by what you are looking for.",
    filterLabel: "Filter by tag",
    allLabel: "All",
    emptyHeading: "Nothing here with that tag",
    emptyText: "No project carries that tag yet. Clear the filter to see everything.",
    clearLabel: "Clear filter"
  },

  writingPage: {
    heading: "Writing",
    lead: "Notes on offline-first software, realtime systems and making the web fast on ordinary phones."
  },

  notFound: {
    heading: "This page lost its signal.",
    text: "The address may be mistyped, or the page may have moved. Everything that still exists is one search away.",
    homeLabel: "Back to the start",
    searchLabel: "Search the site"
  },

  palette: {
    placeholder: "Jump to a page, project or post",
    empty: "No match. Try a project name, a tag or a page.",
    hint: "Enter to open, arrow keys to move, Esc to close"
  },

  footer: {
    note: "Built by hand, without trackers. Fonts and images are served from this site."
  }
};

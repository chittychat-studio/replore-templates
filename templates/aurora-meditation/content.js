/*
  content.js: every word, price, session and image on the site lives here.
  Edit this file and reload; nothing else needs to change.

  A classic script (not a module), so the pages also render when opened straight from disk.

  Everything below is SAMPLE CONTENT. Stillwater, its members, sessions and prices are
  fictional. Replace them before you publish. Photos and the video loop are Pixabay demo media
  (see IMAGES.md); swap them for your own.

  The breathing pattern (breath.inhale / hold / exhale, in seconds) drives the hero phone,
  the breathing section and the 404 page.
*/
window.STILLWATER = {
  site: {
    name: "Stillwater",
    description: "Stillwater is a meditation and sleep app for the last hour of the day: ten quiet minutes of breathing, sound and rest.",
    sampleNotice: "Sample content. Stillwater, its members, sessions and prices are fictional.",
    email: "hello@stillwater.example",
    year: 2026,
    cta: { label: "Start a free week", href: "#plans" },
  },

  nav: [
    { label: "Practice", href: "index.html#practice" },
    { label: "Sessions", href: "sessions.html" },
    { label: "Rhythm", href: "index.html#rhythm" },
    { label: "Plans", href: "index.html#plans" },
  ],

  breath: { inhale: 4, hold: 4, exhale: 6 },

  hero: {
    kicker: "A meditation app for the last hour of the day",
    title: ["Ten quiet minutes,", "every evening."],
    intro: "Slow breathing, low sound and nothing to keep score of. Put the phone face down and let the room go dark.",
    primary: { label: "Start a free week", href: "#plans" },
    secondary: { label: "Try one breath", action: "breathe" },
    notes: ["Works with the screen off", "No streaks, no badges", "Downloads for offline nights"],
    media: { src: "assets/aurora-loop.mp4", poster: "assets/aurora-loop-poster.webp", alt: "Northern lights moving slowly over a dark forest" },
    phone: {
      label: "Tonight",
      session: "Evening wind-down",
      detail: "Voice and low rain, 10 min",
      footer: "Paced breathing",
      step: "Round 1 of 6",
    },
  },

  practice: {
    label: "The practice",
    title: "Breathe in four, out six",
    intro: "A longer breath out than in tells the body the day is over. Stillwater keeps the count for you with light and sound, never a ticking clock.",
    steps: [
      { key: "inhale", name: "Breathe in", note: "Through the nose, into the belly." },
      { key: "hold", name: "Hold", note: "Soft shoulders, a still jaw." },
      { key: "exhale", name: "Breathe out", note: "Slowly, through the mouth." },
    ],
    start: "Begin a round",
    stop: "Stop",
    idle: "Ready when you are",
    rounds: 6,
  },

  modes: {
    label: "Three ways in",
    title: "Pick tonight by how the day felt",
    items: [
      {
        key: "sleep",
        tag: "Sleep",
        title: "Sleep landscapes",
        text: "Long, slow soundscapes that thin out as you drift, then fade to silence on their own.",
        sessions: [{ name: "Night lake", minutes: 45 }, { name: "Pine cabin rain", minutes: 60 }, { name: "Far shore", minutes: 30 }],
        image: { src: "assets/river-aurora.webp", alt: "Green aurora over a still river and a moored boat", width: 1200, height: 1000 },
      },
      {
        key: "focus",
        tag: "Focus",
        title: "Quiet focus",
        text: "One steady tone and a little room noise for reading, journaling or the last emails.",
        sessions: [{ name: "Reading lamp", minutes: 25 }, { name: "Low hum", minutes: 20 }, { name: "Journal hour", minutes: 15 }],
        image: { src: "assets/dawn-lake.webp", alt: "A calm lake at dawn with soft pink cloud reflections", width: 1200, height: 1000 },
      },
      {
        key: "breathe",
        tag: "Breathe",
        title: "Breath journeys",
        text: "Paced breathing in light and sound, from a three-minute reset to a ten-minute wind-down.",
        sessions: [{ name: "4, 4, 6 wind-down", minutes: 10 }, { name: "Box breath", minutes: 6 }, { name: "Doorway reset", minutes: 3 }],
        image: { src: "assets/sleep-mountains.webp", alt: "Green aurora over snowy peaks at night", width: 1200, height: 1000 },
      },
    ],
  },

  rhythm: {
    label: "Your week",
    title: "A record, not a scoreboard",
    intro: "Stillwater keeps a calm log of the evenings you came back. Miss a night and nothing breaks.",
    week: [
      { day: "Mon", time: "22:15", minutes: 12, kind: "Breathe" },
      { day: "Tue", time: "22:40", minutes: 15, kind: "Sleep" },
      { day: "Wed", time: "", minutes: 0, kind: "" },
      { day: "Thu", time: "22:05", minutes: 10, kind: "Breathe" },
      { day: "Fri", time: "23:15", minutes: 30, kind: "Sleep" },
      { day: "Sat", time: "22:30", minutes: 15, kind: "Focus" },
      { day: "Sun", time: "", minutes: 0, kind: "", tonight: true },
    ],
    summaryLabels: { minutes: "Minutes this week", evenings: "Evenings", usual: "Usual time" },
    note: "Sample week",
  },

  quote: {
    text: "I used to scroll until midnight. Now the phone goes face down at ten, and the last thing I hear is rain.",
    who: "Sample member",
    where: "Evening practice since spring",
  },

  plans: {
    label: "Membership",
    title: "One membership, every session",
    intro: "Start with a free week. Cancel in two taps, any time.",
    toggle: { monthly: "Monthly", yearly: "Yearly" },
    items: [
      {
        name: "Evening",
        monthly: { price: "$9", per: "per month" },
        yearly: { price: "$72", per: "per year, $6 a month" },
        features: ["Every sleep, focus and breath session", "Downloads for offline nights", "Two devices"],
        cta: "Start a free week",
      },
      {
        name: "Household",
        featured: true,
        badge: "For two or more",
        monthly: { price: "$14", per: "per month" },
        yearly: { price: "$108", per: "per year, $9 a month" },
        features: ["Everything in Evening", "Up to five people, each with their own record", "Children's wind-down stories", "Sleep timer on speakers"],
        cta: "Start a free week",
      },
    ],
    note: "Sample prices in US dollars.",
  },

  faq: {
    label: "Questions",
    title: "Before your first evening",
    items: [
      { q: "Can I listen with the screen off?", a: "Yes. Every session plays in the background with the screen locked, and the sleep timer fades the sound out on its own." },
      { q: "Why a longer breath out?", a: "Breathing out for longer than you breathe in is a simple, well known way to slow down. Stillwater paces it with light and sound so you never have to count." },
      { q: "Do you track or sell my data?", a: "No trackers and no ads. Your evening record stays on your phone unless you turn on sync." },
      { q: "Does it work offline?", a: "Download any session and it plays without a connection, on a plane or in a cabin." },
    ],
  },

  footer: {
    columns: [
      { title: "App", links: [{ label: "Sessions", href: "sessions.html" }, { label: "Plans", href: "index.html#plans" }, { label: "Questions", href: "index.html#faq" }] },
      { title: "Company", links: [{ label: "Write to us", href: "mailto:hello@stillwater.example" }, { label: "Privacy", href: "https://example.com/privacy" }, { label: "Terms", href: "https://example.com/terms" }] },
    ],
    line: "Made for quiet evenings.",
  },

  sessions: {
    title: "Sessions for tonight",
    intro: "Every session in the library. Filter by how you feel, or search by name.",
    image: { src: "assets/lake-night.webp", alt: "Aurora over a frozen lake and a dark forest", width: 1280, height: 640 },
    filters: [
      { key: "all", label: "All" },
      { key: "sleep", label: "Sleep" },
      { key: "focus", label: "Focus" },
      { key: "breathe", label: "Breathe" },
    ],
    searchLabel: "Search sessions",
    empty: "No session matches that. Try a shorter word, or clear the search.",
    nowPlaying: "Now playing",
    play: "Play",
    pause: "Pause",
    items: [
      { kind: "sleep", title: "Night lake", minutes: 45, voice: "Sound only", text: "Water at the shore, a loon far off, then silence." },
      { kind: "sleep", title: "Pine cabin rain", minutes: 60, voice: "Sound only", text: "Steady rain on a wooden roof, thinning after half an hour." },
      { kind: "sleep", title: "Far shore", minutes: 30, voice: "Voice", text: "A slow body scan that ends in sound." },
      { kind: "sleep", title: "Snowfield", minutes: 40, voice: "Sound only", text: "Wind over open snow, very low." },
      { kind: "focus", title: "Reading lamp", minutes: 25, voice: "Sound only", text: "Room tone, a clock in the next room, pages." },
      { kind: "focus", title: "Low hum", minutes: 20, voice: "Sound only", text: "One warm tone that never changes." },
      { kind: "focus", title: "Journal hour", minutes: 15, voice: "Voice", text: "Three questions, then quiet to write." },
      { kind: "breathe", title: "4, 4, 6 wind-down", minutes: 10, voice: "Voice", text: "The house rhythm: in for four, hold for four, out for six." },
      { kind: "breathe", title: "Box breath", minutes: 6, voice: "Voice", text: "Four even sides, guided by a soft chime." },
      { kind: "breathe", title: "Doorway reset", minutes: 3, voice: "Voice", text: "For the moment you get home." },
      { kind: "breathe", title: "Long exhale", minutes: 8, voice: "Sound only", text: "Light and sound only. Follow the swell." },
    ],
  },

  notFound: {
    title: "This page drifted off",
    text: "The link may be old, or the page has moved. Take one slow breath, then head back.",
    home: "Back to the start",
    sessions: "Browse sessions",
  },
};

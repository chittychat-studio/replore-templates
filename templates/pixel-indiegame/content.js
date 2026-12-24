/*
  content.js: every word, character, screenshot, devlog post and number on the site lives here.
  Edit this file and reload; nothing else needs to change.

  A classic script (not a module), so the pages also render when opened straight from disk.

  Everything below is SAMPLE CONTENT. Lantern Hollow, Pine Cone Studio, the characters, posts and
  dates are fictional. Replace them before you publish. All art is drawn in code (js/sprites.js):
  change a sprite there, or swap a scene's canvas for your own screenshot image.
*/
window.HOLLOW = {
  site: {
    name: "Lantern Hollow",
    studio: "Pine Cone Studio",
    description: "Lantern Hollow is a cozy pixel-art adventure about lighting the way home. No combat, no timers.",
    sampleNotice: "Sample content. Lantern Hollow and Pine Cone Studio are fictional.",
    email: "hello@pinecone.example",
    year: 2026,
    cta: { label: "Wishlist", href: "index.html#release" },
  },

  nav: [
    { label: "Game", href: "index.html#about" },
    { label: "Characters", href: "index.html#characters" },
    { label: "Devlog", href: "devlog.html" },
    { label: "Press", href: "mailto:hello@pinecone.example" },
  ],

  hero: {
    title: "Lantern Hollow",
    tagline: "A cozy adventure about lighting the way home",
    primary: { label: "Wishlist the game", href: "#release" },
    secondary: { label: "Meet the cast", href: "#characters" },
    platforms: ["PC", "Mac", "Handheld"],
    platformsLabel: "Coming to",
    sceneLabel: "Pip walks a forest path at night, lighting lanterns one by one on the way to a cottage.",
  },

  about: {
    number: "01",
    title: "About the valley",
    lines: [
      { speaker: "Elder Corvus", sprite: "corvus", title: "Explore a hand-drawn valley", text: "Pine woods, an old mill and a misty pond. Every path is drawn pixel by pixel, and you can take them in any order." },
      { speaker: "Pip", sprite: "pip", title: "Light forty lanterns", text: "Each lantern you light wakes a little more of the valley, and opens a shortcut for the walk home." },
      { speaker: "Barnaby", sprite: "barnaby", title: "No combat, no timers", text: "Brew tea, fix music boxes, help neighbours. Nothing chases you. Save anywhere and stop when you like." },
    ],
  },

  characters: {
    number: "02",
    title: "Valley residents",
    hint: "Pick a resident to read their story.",
    items: [
      { key: "pip", name: "Pip", role: "The wanderer", bio: "A small lamplighter's apprentice, back home after a long winter away. Carries a lantern that never quite goes out." },
      { key: "barnaby", name: "Barnaby", role: "The clockmaker", bio: "A badger who mends music boxes and knows every bridge in the valley. Will talk about gears for hours." },
      { key: "mallow", name: "Mallow", role: "The messenger", bio: "A moth who carries notes folded in dried lavender. Always early, always a little dusty." },
      { key: "sylvan", name: "Old Sylvan", role: "The guardian", bio: "A moss spirit who sleeps by the mill and wakes only when the lanterns are lit." },
    ],
  },

  shots: {
    number: "03",
    title: "Valley snapshots",
    items: [
      { scene: "pond", title: "The mill pond at dusk", caption: "Water, reeds and the old wheel." },
      { scene: "kitchen", title: "The herbalist's kitchen", caption: "Kettle on, thyme drying." },
      { scene: "bridge", title: "Whispering stone bridge", caption: "Two lanterns, one river." },
      { scene: "glade", title: "Firefly glade", caption: "Where the path ends." },
    ],
  },

  devlog: {
    number: "04",
    title: "From the devlog",
    link: { label: "All posts", href: "devlog.html" },
    posts: [
      { id: "kettle", date: "12 Oct 2026", entry: 14, title: "Making the tea-brewing minigame", text: "We recorded a real cast-iron kettle and built the brewing puzzle around how long each tea needs to steep.", body: ["Tea in Lantern Hollow is a small puzzle: each leaf wants a different water temperature and steeping time, and the kettle tells you with sound, not numbers.", "We recorded a cast-iron kettle from cold to whistle and cut the sound into five stages. The player learns them by ear, the way you learn your own kettle at home.", "Next week: the music boxes, and why Barnaby hums when he works."] },
      { id: "lanterns", date: "25 Sep 2026", entry: 13, title: "Forty lanterns, forty shapes", text: "Every lantern in the valley has its own silhouette, so you can tell where you are from the lights alone.", body: ["Early playtesters kept getting lost after dark. Instead of a map marker, we gave every lantern its own outline.", "Mill lanterns are square, bridge lanterns are tall, and the ones near the pond have a little fish cut into the glass."] },
      { id: "handheld", date: "14 Sep 2026", entry: 12, title: "Crisp pixels on a handheld", text: "Integer scaling, a 320 by 180 canvas and why we never smooth a single pixel.", body: ["The game renders at 320 by 180 and scales by whole numbers only, so every pixel stays square on any screen.", "On the handheld that means a 4x scale with a thin border, which we fill with the valley's night colour."] },
    ],
  },

  release: {
    number: "05",
    status: "In production",
    title: "Coming spring",
    text: "Made by two people and a cat in a small room above a bakery. Leave your email and we will write once, on launch day.",
    progressLabel: "Lanterns lit: our development progress",
    progress: { done: 28, total: 40 },
    progressNote: "Sample progress",
    label: "Email address",
    placeholder: "you@example.com",
    button: "Tell me on launch day",
    success: "Lantern lit. We will write on launch day, and only then.",
    error: "That email looks incomplete. Check it and try again.",
  },

  footer: {
    links: [
      { label: "Devlog", href: "devlog.html" },
      { label: "Press kit", href: "mailto:hello@pinecone.example" },
      { label: "Privacy", href: "https://example.com/privacy" },
    ],
  },

  devlogPage: {
    title: "Devlog",
    intro: "Notes from the workbench, every other week.",
    back: "Back to the game",
    readMore: "Read the post",
    close: "Close",
  },

  notFound: {
    title: "Path not found",
    text: "This trail ends in the dark. Pip has a lantern, though. Press continue to head back.",
    continue: "Continue",
    devlog: "Read the devlog",
  },
};

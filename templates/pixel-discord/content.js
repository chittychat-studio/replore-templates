/*
  content.js: every shared word and sample message for Moss Club lives here (EDIT this file first).
  Moss Club, its members, channels, events and messages are sample content for the template. Member names are
  handles; every avatar is a creature generated from the handle (js/pixels.js).
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Moss Club",
  logo: '<svg class="logo" viewBox="0 0 16 16" width="28" height="28" shape-rendering="crispEdges" aria-hidden="true"><rect x="3" y="6" width="10" height="8" fill="#5E8C4A"/><rect x="2" y="7" width="1" height="6" fill="#2A2433"/><rect x="13" y="7" width="1" height="6" fill="#2A2433"/><rect x="3" y="5" width="10" height="1" fill="#2A2433"/><rect x="3" y="14" width="10" height="1" fill="#2A2433"/><rect x="5" y="8" width="2" height="2" fill="#FFFDF5"/><rect x="9" y="8" width="2" height="2" fill="#FFFDF5"/><rect x="6" y="9" width="1" height="1" fill="#2A2433"/><rect x="10" y="9" width="1" height="1" fill="#2A2433"/><rect x="7" y="2" width="1" height="3" fill="#8DBA6A"/><rect x="8" y="1" width="2" height="2" fill="#8DBA6A"/></svg>',
  nav: [
    { label: "Channels", href: "index.html#channels", page: "" },
    { label: "This week", href: "index.html#week", page: "" },
    { label: "Prompt", href: "index.html#prompt", page: "" },
    { label: "Roles", href: "index.html#roles", page: "" },
    { label: "Rules", href: "rules.html", page: "rules" }
  ],
  cta: { label: "Join the server", href: "index.html#join" },

  // the hero chat: messages arrive one by one (handles become creature avatars)
  chat: [
    { who: "fernling", at: "18:02", text: "first time posting, 16x16 mushroom. be gentle" },
    { who: "pebblecat", at: "18:03", text: "the cap reads really well. maybe one darker pixel under it for the shadow?" },
    { who: "fernling", at: "18:05", text: "oh that is SO much better" },
    { who: "glowmoth", at: "18:06", text: "palette swap tonight at 20:00, bring your worst palette" },
    { who: "bramble", at: "18:08", text: "finished my walk cycle, 4 frames, it only took a week" },
    { who: "pebblecat", at: "18:09", text: "the bounce on frame 3 is lovely" }
  ],
  replies: ["welcome in!", "nice one, keep posting", "the fire is warm, pull up a log", "say hi in #daily-sketch too"],

  channels: [
    { id: "daily-sketch", topic: "One small drawing a day. The prompt changes at midnight.", posts: [
      { who: "bramble", text: "today: a teapot. 3 colours max", art: "teapot" },
      { who: "glowmoth", text: "mine has steam, does that count as a fourth colour", art: null },
      { who: "fernling", text: "teapot but it is a frog", art: "frog" } ] },
    { id: "feedback", topic: "Ask for feedback. Say what kind you want: colour, shape or motion.", posts: [
      { who: "tidepool", text: "colour feedback please, the sea feels flat", art: "sea" },
      { who: "pebblecat", text: "try a lighter row just under the horizon", art: null } ] },
    { id: "palette-swap", topic: "Fridays: everyone redraws the same sprite with a palette from the jar.", posts: [
      { who: "glowmoth", text: "this week's jar: coral, ink, sun, teal", art: null },
      { who: "acornbit", text: "coral cat attempt", art: "cat" } ] },
    { id: "game-jam", topic: "Monthly two-day jam. Small teams, small games.", posts: [
      { who: "acornbit", text: "theme announced Saturday 10:00", art: null },
      { who: "bramble", text: "looking for someone who does sound", art: null } ] },
    { id: "show-and-tell", topic: "Finished something? Show it here, big or small.", posts: [
      { who: "tidepool", text: "my first finished game: a 3-room snail adventure", art: "snail" } ] }
  ],

  week: [
    { d: "Mon", what: "Prompt drop", time: "00:00" },
    { d: "Tue", what: "Quiet drawing call", time: "19:30" },
    { d: "Wed", what: "Critique circle", time: "19:00" },
    { d: "Thu", what: "Animation hour", time: "20:00" },
    { d: "Fri", what: "Palette swap", time: "20:00" },
    { d: "Sat", what: "Jam planning", time: "10:00" },
    { d: "Sun", what: "Show and tell", time: "17:00" }
  ],

  prompts: ["a teapot", "a sleepy snail", "a lantern", "a mushroom house", "a potion", "a tiny boat", "a cactus", "a key", "a slice of cake", "a moth"],

  roles: [
    { id: "artist", name: "Artist", gets: "Posts in #daily-sketch count towards a monthly zine page." },
    { id: "animator", name: "Animator", gets: "Animation hour on Thursdays and a frame-by-frame critique thread." },
    { id: "coder", name: "Coder", gets: "Jam team matching and a channel for engine questions." },
    { id: "musician", name: "Musician", gets: "Chiptune swaps and first pick of jam teams that need sound." },
    { id: "lurker", name: "Lurker", gets: "Read everything, post nothing. Nobody will ping you. Promise." }
  ],

  rules: [
    { t: "Be kind and be specific.", d: "\"I like it\" is nice. \"The outline on the left is thicker than the right\" helps." },
    { t: "Ask before you give feedback.", d: "Posts in #show-and-tell are for cheering. Feedback lives in #feedback." },
    { t: "Credit what you trace or remix.", d: "Learning from others is the point. Say whose work you started from." },
    { t: "No AI-made images.", d: "This is a place to practise by hand, pixel by pixel." },
    { t: "Keep it all-ages.", d: "Members are fourteen and up. Keep posts and jokes fit for everyone." },
    { t: "Mods are volunteers.", d: "Report with the flag; do not argue in the channel. A mod will answer within a day." }
  ],

  faq: [
    { q: "Do I need to be good at pixel art?", a: "No. Most members started here. The prompts are small on purpose: 16 by 16 pixels, three colours." },
    { q: "Which app do I need?", a: "Any pixel editor works, and the drawing grid on this page is enough to start. The server runs in a browser too." },
    { q: "Is it free?", a: "Yes. Moss Club is run by volunteers. There is an optional tip jar for the zine printing." },
    { q: "How old do I need to be?", a: "Fourteen or older. Some channels for jam teams are eighteen and up." },
    { q: "Can I just watch?", a: "Pick the Lurker role. You will see everything and nobody will ping you." }
  ],

  footer: {
    line: "A small chat server for people learning pixel art. Sample community.",
    columns: [
      { title: "Club", links: [{ label: "Channels", href: "index.html#channels" }, { label: "This week", href: "index.html#week" }, { label: "Rules", href: "rules.html" }] },
      { title: "Help", links: [{ label: "Code of conduct", href: "rules.html" }, { label: "Contact the mods", href: "https://example.com/mods" }, { label: "Join", href: "index.html#join" }] }
    ],
    small: "Moss Club is a sample community. Handles, messages and events are sample content."
  }
};

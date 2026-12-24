/*
  content.js: every repeated piece of copy on the Morrow site lives here. Edit this file to make
  the template yours; index.html and joined.html read it as window.CONTENT.
  Morrow, its dates, price and specification are invented sample content.
*/
window.CONTENT = {
  site: {
    name: "Morrow",
    batch: "First batch: 500 lights, spring 2027.",
    price: "149 dollars when your light ships. No deposit.",
    footnote: "Morrow is an invented product. Every date, price and figure on this site is sample content for the Dawn template by Cardzo.",
    contact: "hello@morrow.example"
  },

  /* A morning: the four stops of the thirty-minute sunrise. size = the circle's diameter in px. */
  morning: [
    { time: "06:30", title: "A red ember", text: "The disc wakes at one percent, the colour of the last coal in a fire. Your eyes notice before you do.", size: 14, tone: 1 },
    { time: "06:45", title: "Warm amber", text: "The light climbs slowly toward the colour of a low sun. The room comes back, shape by shape.", size: 34, tone: 2 },
    { time: "06:55", title: "A quiet sound", text: "If you want one: rain on a window, a far-off blackbird, or a single low bell. Never a beep.", size: 58, tone: 3 },
    { time: "07:00", title: "Daylight", text: "Full, cool white, bright enough to read by. Most mornings you are already up.", size: 86, tone: 3 }
  ],

  /* The object: label and value rows. */
  specs: [
    ["Size", "14 cm across, 4 cm deep, on a 9 cm stand"],
    ["Body", "Recycled aluminium, bead blasted. Bone or Night."],
    ["Light", "Ember red to cool daylight, set with one dial"],
    ["Sound", "Three recorded sounds, or none"],
    ["Controls", "One dial, one button. No app needed."],
    ["Power", "USB-C, with a two-metre fabric cable"]
  ],

  /* What it leaves out: each line is struck through as it scrolls in. */
  leavesOut: ["An account", "A camera", "A microphone", "A subscription", "A screen", "Notifications"],

  /* How the waitlist works. */
  steps: [
    { n: "01", title: "Leave your email", text: "One field. We keep your address for this list and nothing else." },
    { n: "02", title: "We write once", text: "When your light is built and boxed, you get a single email with a link to order it." },
    { n: "03", title: "Pay then, or not at all", text: "No deposit, no card now. If you have changed your mind, ignore the email and you are off the list." }
  ],

  /* Questions. */
  faq: [
    { q: "When will my light ship?", a: "The first batch of 500 is planned for spring 2027. We write to you in the order you joined. These dates are sample content." },
    { q: "Do I need my phone to set it up?", a: "No. Turn the dial to the time you want to be up and press the button once. The light keeps its own time and resets itself for summer time." },
    { q: "Can it be a reading light at night?", a: "Yes. Press the button twice for a warm, low light that fades out over twenty minutes, like the sunrise in reverse." },
    { q: "What happens to my email?", a: "It sits on this one list. We never sell it or share it, and the single email we send has a link that removes you at once." },
    { q: "Which countries are in the first batch?", a: "The sample plan covers the UK, the EU, the US and Canada, with plugs and cables for each." }
  ]
};

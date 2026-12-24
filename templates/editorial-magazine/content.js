/*
  content.js: every word, link and image on the site lives here. Edit this file only.
  All of it is SAMPLE content for the template: The Lowland Review, its writers, stories and prices are
  invented. Photos are Pixabay demo images (see IMAGES.md). Replace them with your own before you publish.
*/
window.CONTENT = {
  site: {
    name: "The Lowland Review",
    short: "Lowland",
    tagline: "Design, food and slow towns of the low countries",
    issue: "Issue 12",
    season: "Autumn 2026",
    email: "letters@lowland.example",
    sampleNote: "Sample content: The Lowland Review is an invented magazine for this template.",
  },

  sections: ["Places", "Food", "Craft", "Design", "Letters"],

  cover: {
    kicker: "Cover story",
    section: "Places",
    title: "The town that decided to stop growing",
    standfirst:
      "Westerhaven has held its population at 9,000 for thirty years. We spent a season finding out how, and what it cost.",
    author: "Words by Anouk Verbeek",
    photographer: "Photographs from the archive",
    read: "18 min read",
    href: "article.html",
    image: { src: "assets/cover-1600.webp", small: "assets/cover-800.webp", w: 1600, h: 1100, alt: "A row of narrow brick houses reflected in still canal water" },
    caption: "Row houses on the harbour, in the hour before the market opens.",
  },

  latest: [
    {
      section: "Food", title: "A bakery that only sells one loaf", dek: "Every morning at six, one rye, four hundred times.",
      author: "Pieter Hagen", read: "9 min", href: "article.html",
      image: { src: "assets/bread-800.webp", w: 800, h: 1000, alt: "A dark round loaf of bread on a wooden board, cut open" },
    },
    {
      section: "Craft", title: "Wheels, clay and a year of mistakes", dek: "Notes from a potter's first twelve months on her own.",
      author: "Lise de Wit", read: "12 min", href: "article.html",
      image: { src: "assets/clay-800.webp", w: 800, h: 600, alt: "Hands shaping wet clay on a turning potter's wheel" },
    },
    {
      section: "Design", title: "The case for the plain desk", dek: "Why the most copied office of the decade has almost nothing in it.",
      author: "Joris Smit", read: "7 min", href: "article.html",
      image: { src: "assets/desk-800.webp", w: 800, h: 600, alt: "A pale wooden desk and chair by a window in an empty room" },
    },
  ],

  pull: {
    text: "Nobody here voted against growth. They simply kept voting for the things that growth would have taken away.",
    who: "From the cover story",
  },

  essay: {
    section: "Letter from the editor",
    title: "On reading slowly",
    body: [
      "This issue took longer than any before it, and we are not sorry. Every story in it was reported in person, over weeks rather than days, by writers who stayed long enough to be bored.",
      "Boredom is underrated in journalism. It is the moment the official version runs out and people start telling you what actually happened. Most of the best lines in this issue were said on the second or third visit.",
      "So read it the way it was made: one piece at a time, with the phone in another room.",
    ],
    sign: "Marit Jansen, editor",
  },

  wide: {
    section: "Places",
    title: "Walking the dyke from end to end",
    dek: "Forty-one kilometres, two ferries and the flattest silence in Europe.",
    author: "Bram Visser",
    read: "15 min",
    href: "article.html",
    image: { src: "assets/polder-1600.webp", small: "assets/polder-800.webp", w: 1600, h: 900, alt: "A straight waterway lined with pollarded willows running to a flat horizon" },
  },

  contents: {
    title: "In this issue",
    items: [
      { n: "06", section: "Places", title: "The town that decided to stop growing" },
      { n: "24", section: "Food", title: "A bakery that only sells one loaf" },
      { n: "32", section: "Craft", title: "Wheels, clay and a year of mistakes" },
      { n: "44", section: "Design", title: "The case for the plain desk" },
      { n: "52", section: "Places", title: "Walking the dyke from end to end" },
      { n: "68", section: "Food", title: "Market day, hour by hour" },
      { n: "76", section: "Letters", title: "Your replies to issue 11" },
    ],
  },

  subscribe: {
    title: "Four issues a year, on paper.",
    text: "A print subscription comes with the weekly letter by email. Sample price: 48 euros a year, posted anywhere in Europe.",
    placeholder: "Email address",
    button: "Get the weekly letter",
    print: { label: "Subscribe to print", href: "mailto:letters@lowland.example?subject=Print%20subscription" },
    success: "Thank you. The next letter goes out on Friday (sample form, nothing is sent).",
    error: "Please enter an email address, like name@example.com.",
  },

  footer: {
    about: "An independent quarterly on design, food and slow towns. Sample magazine for the Lowland template by Cardzo.",
    columns: [
      { title: "Read", links: [["Latest", "index.html#latest"], ["In this issue", "index.html#contents"], ["Cover story", "article.html"]] },
      { title: "Magazine", links: [["Subscribe", "index.html#subscribe"], ["Write to us", "mailto:letters@lowland.example"]] },
    ],
    legal: "The Lowland Review. Sample content. Photos are Pixabay demo images.",
  },

  // The inner page: one long-form article.
  article: {
    section: "Places",
    title: "The town that decided to stop growing",
    standfirst:
      "Westerhaven has held its population at 9,000 for thirty years. We spent a season finding out how, and what it cost.",
    author: "Anouk Verbeek",
    date: "October 2026",
    read: "18 min read",
    image: { src: "assets/cover-1600.webp", small: "assets/cover-800.webp", w: 1600, h: 1100, alt: "A row of narrow brick houses reflected in still canal water" },
    caption: "Row houses on the harbour. Demo photo, Pixabay.",
    blocks: [
      { t: "p", text: "The first thing you notice in Westerhaven is what is missing. There is no ring road, no business park, no new estate of identical houses on the edge of town. The fields start where the last street ends, exactly as they did in 1996." },
      { t: "p", text: "That is not an accident. Every four years since then, the town council has been asked to approve a plan for growth, and every four years it has said no. The plans have come from developers, from the province and once from the town's own mayor." },
      { t: "h", text: "A rule nobody wrote down" },
      { t: "p", text: "There is no law that caps the town at 9,000 people. What there is, people told me again and again, is an understanding: the school has room for so many children, the doctor for so many patients, the harbour for so many boats. When one of those is full, the town waits." },
      { t: "quote", text: "We are not against anyone moving here. We are against having to become a different place to make room for them." },
      { t: "p", text: "Waiting has a price. House prices here are among the highest in the province, and many of the young people who grew up in town now live in the city forty minutes away. Some of them come back for the market on Saturdays and leave again by evening." },
      { t: "fig", src: "assets/polder-800.webp", w: 800, h: 450, alt: "A straight waterway lined with willows running to the horizon", caption: "The polder road out of town, unchanged since the 1990s. Demo photo, Pixabay." },
      { t: "h", text: "What growth would have taken" },
      { t: "p", text: "Ask people what they are protecting and the answers are small: the walk to the baker, the fact that the harbour master knows every boat, the quiet after nine. None of it would show up in a planning report, which is perhaps why the reports keep losing." },
      { t: "p", text: "The next vote is in the spring. For the first time, the plan on the table comes from the town's own young people, who want forty small houses near the school. Nobody I spoke to would say which way it will go." },
    ],
    aside: { title: "About this story", text: "Reported over three visits between June and September 2026. Names of residents are changed at their request. Sample article for the template." },
    next: { label: "Next story", title: "A bakery that only sells one loaf", href: "article.html" },
  },

  notFound: {
    title: "This page is out of print.",
    text: "The link may be from an older issue, or the page has moved. The latest stories are on the front page.",
    links: [["Front page", "index.html"], ["Cover story", "article.html"]],
  },
};

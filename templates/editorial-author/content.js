/*
  content.js: every repeated piece of copy on the Ruth Calder site lives here. Edit it to make the template yours;
  index.html and chapter.html read it as window.CONTENT.
  Ruth Calder, her novels, essays, events, dates and the chapter are invented sample content.
*/
window.CONTENT = {
  site: {
    author: "Ruth Calder",
    email: "letters@ruthcalder.example",
    agent: "Rights: Hale & Moor Literary (sample agency), rights@halemoor.example",
    footnote: "Ruth Calder is an invented author. Every book, date, event and line of prose on this site is sample content for the Margin template by Cardzo."
  },

  /* The new book, as it appears on the open book in the hero and on the chapter page. */
  book: {
    title: "The Salt Year",
    out: "4 March 2027",
    dedication: "For M., who kept the light on",
    firstLines: [
      "The year the causeway flooded twice, my father stopped writing the tides in the kitchen book and started writing them on the wall.",
      "He said a wall could not be lost. He said a book could be borrowed by the sea, and that the sea did not return what it borrowed.",
      "The wall was the one behind the stove, the warm one. He used a carpenter's pencil and wrote small, in columns, the way the old keepers had written in the ledgers he kept in a tin box under the stairs."
    ]
  },

  /* A line from the novel, set as a pull quote. */
  quote: { text: "The sea kept the year's accounts better than my father did, and it never once rounded down.", page: "p. 112" },

  /* Books, newest first. jacket: the jacket colour; ink: the title colour. */
  books: [
    { title: "The Salt Year", year: "2027", jacket: "#1E3A5C", ink: "#F7F4EE", kicker: "Novel, forthcoming",
      text: "A girl and her father keep the light on a tidal island for one last year before the beacon goes automatic. A novel about counting, and what will not be counted.", href: "chapter.html", link: "Read the first chapter" },
    { title: "Low Water", year: "2022", jacket: "#C9B99A", ink: "#1A1A1A", kicker: "Novel",
      text: "Three sisters, one ferry and the summer the harbour was dredged. Each chapter happens at low tide, when the town can see what it usually hides.", href: "#letter", link: "Ask for an extract" },
    { title: "The Lighthouse Accounts", year: "2019", jacket: "#2B2B28", ink: "#E9E3D6", kicker: "Stories",
      text: "Eleven stories built from the ledgers of a real lighthouse service: lamp oil, broken panes, visitors refused and one wedding allowed.", href: "#letter", link: "Ask for an extract" }
  ],

  /* Notebook (essays). The first is featured with a photo. */
  essays: [
    { date: "2026-09-18", title: "On writing a book you can walk across", dek: "The island in the novel is real enough to drown in. Notes on mapping it at low tide with a pencil and a borrowed tide table.", mins: 9, photo: "assets/img/horizon.webp", alt: "A flat grey sea under a pale sky, the horizon a soft line." },
    { date: "2026-06-02", title: "Why the father never gets a name", dek: "Every draft that named him was worse. A short essay about leaving gaps on purpose.", mins: 5 },
    { date: "2026-02-11", title: "Lamp oil, by the gallon", dek: "What a lighthouse ledger from 1911 taught me about plot.", mins: 7 }
  ],

  /* Readings. status: open, few, full. */
  events: [
    { date: "2027-03-04", town: "Edinburgh", venue: "Launch at the Old Library Room", status: "full" },
    { date: "2027-03-11", town: "Kirkwall", venue: "Harbour Hall, with the island choir", status: "few" },
    { date: "2027-03-19", town: "Bristol", venue: "Readers' night at Quayside Books", status: "open" },
    { date: "2027-04-02", town: "London", venue: "In conversation, Riverside Library", status: "open" },
    { date: "2027-04-24", town: "Dublin", venue: "Festival of the Short Novel", status: "few" }
  ],

  /* The first chapter (chapter.html). Paragraphs; a line starting with "## " is a section break title. */
  chapter: {
    number: "One",
    title: "The kitchen book",
    paragraphs: [
      "The year the causeway flooded twice, my father stopped writing the tides in the kitchen book and started writing them on the wall. He said a wall could not be lost. He said a book could be borrowed by the sea, and that the sea did not return what it borrowed, or if it did, it returned it with the pages stuck together.",
      "The wall was the one behind the stove, the warm one. He used a carpenter's pencil and wrote small, in columns, the way the old keepers had written in the ledgers he kept in a tin box under the stairs. High water, low water, the height of each in feet and inches, and beside them a mark for the weather: a dot for calm, a stroke for wind, a cross for the kind of night when the lamp room hummed.",
      "By March the wall was full to the height of my shoulder. By May he had to stand on the milk crate.",
      "## The causeway",
      "The causeway was a road for six hours of the day and the sea for the rest. Twice a day the island became an island. Twice a day it stopped being one. My mother, before she left, used to say that this was the only honest thing about the place: it told you plainly when you could leave.",
      "I learned to read the causeway before I learned to read. A wet line on the third post meant an hour. Weed lying flat meant the water was coming, weed lifting meant it had turned. Gulls standing on the road meant nothing at all; gulls will stand anywhere.",
      "That spring a man from the lighthouse board came across at the bottom of the tide with a clipboard and a pair of shoes that were not made for weed. He stayed for two hours and drank three cups of tea and measured the lamp room with a tape that clicked. When he left, he shook my father's hand for a long time, the way people do at funerals.",
      "## The letter",
      "The letter came in June. The light would be made automatic at the end of the year. A keeper would no longer be required. The board thanked my father for his service and for that of his father, and his father's father, and enclosed a form.",
      "He read it at the table, and then he read it again, and then he stood on the milk crate and wrote the date high up on the wall above the tides, in larger letters than the rest, and drew a box around it.",
      "“There,” he said. “Now we know how long the year is.”",
      "I was eleven. I thought a year was something that happened to you. That was the year I learned you could keep one, like a light, if you were careful and did not sleep."
    ]
  }
};

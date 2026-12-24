/*
  content.js: every repeated piece of copy on the Tangent site lives here. Edit it to make the template yours;
  index.html and episode.html read it as window.CONTENT.
  Tangent, its hosts, episodes, shows and every line of chat are invented sample content.
*/
window.CONTENT = {
  site: {
    name: "Tangent",
    email: "post@tangent.example",
    feed: "https://tangent.example/feed.xml",
    footnote: "Tangent is an invented podcast. Every episode, host, date and line of chat on this site is sample content for the Sidetrack template by Cardzo."
  },

  topics: ["eels", "the moon", "a lost sock", "tax law", "karaoke", "pigeons", "bread", "the number seven", "lighthouses", "jelly", "spoons", "eels again"],

  /* Episodes, newest first. colour: one of pink, lime, tangerine, sky, cream. thing: the drawn object on the cover.
     route: the stops of the episode's tangent, minute marks in "mm:ss", the line said at each stop. */
  episodes: [
    { n: 88, title: "From eels to eels", date: "2026-10-20", length: "52:40", tag: "Nonsense", colour: "pink", thing: "eel",
      dek: "We start on eel migration and somehow end up arguing about karaoke tax. Then eels again.",
      route: [
        { t: "00:00", topic: "Eels", line: "Nobody knows where eels are born. Nobody. Scientists just shrug." },
        { t: "07:12", topic: "The moon", line: "They might swim by the moon. Which brings me to the moon." },
        { t: "15:40", topic: "A lost sock", line: "The moon is basically where lost socks go. That is a theory now." },
        { t: "24:05", topic: "Tax law", line: "Could you claim a lost sock as a business expense? I looked it up." },
        { t: "33:30", topic: "Karaoke", line: "Reading tax law aloud is just karaoke with fewer key changes." },
        { t: "46:10", topic: "Eels again", line: "And the best karaoke song about eels is... hold on, we are back." }
      ] },
    { n: 87, title: "The bread that ate Tuesday", date: "2026-10-13", length: "48:15", tag: "Food", colour: "lime", thing: "bread",
      dek: "A sourdough starter named Gary, the history of toast, and a short trial for crimes against crumpets.",
      route: [
        { t: "00:00", topic: "Gary the starter", line: "Gary is eleven years old and has outlived two kitchens." },
        { t: "11:20", topic: "Toast", line: "Toast is just bread that has been through something." },
        { t: "22:45", topic: "Crumpets", line: "A crumpet is a sponge with ambitions." },
        { t: "35:10", topic: "Courtrooms", line: "Order. Order. The crumpet will be seated." },
        { t: "44:00", topic: "Gary again", line: "Gary has been listening the whole time. Hi Gary." }
      ] },
    { n: 86, title: "Seven is a weird number", date: "2026-10-06", length: "50:02", tag: "Science", colour: "sky", thing: "seven",
      dek: "Why people pick seven, why the week has seven days, and a ranking of every seven we could think of." },
    { n: 85, title: "Lighthouse keepers had it all", date: "2026-09-29", length: "45:30", tag: "History", colour: "tangerine", thing: "lighthouse",
      dek: "Solitude, a big lamp and a strict ledger. We apply for the job and get very far into the form." },
    { n: 84, title: "Pigeons are doing fine, thanks", date: "2026-09-22", length: "53:11", tag: "Science", colour: "cream", thing: "pigeon",
      dek: "A defence of the pigeon, a brief history of pigeon post and one host's long feud with a specific pigeon." },
    { n: 83, title: "Jelly that wobbles back", date: "2026-09-15", length: "41:48", tag: "Food", colour: "pink", thing: "jelly",
      dek: "Moulded jellies of the past, a jelly that was too tall to serve and the physics of the wobble." },
    { n: 82, title: "All the spoons", date: "2026-09-08", length: "47:20", tag: "Nonsense", colour: "lime", thing: "spoon",
      dek: "We count the spoons in our kitchens live on air. It goes badly. There is a spoon we cannot explain." },
    { n: 81, title: "The calendar that lost ten days", date: "2026-09-01", length: "49:55", tag: "History", colour: "sky", thing: "calendar",
      dek: "In 1582 some people went to bed and woke up ten days later. We are still not over it." },
    { n: 80, title: "Karaoke has rules", date: "2026-08-25", length: "51:06", tag: "Nonsense", colour: "tangerine", thing: "mic",
      dek: "An unofficial rulebook for karaoke, drafted live, with a long appendix on duets." },
    { n: 79, title: "Is soup a drink", date: "2026-08-18", length: "44:37", tag: "Food", colour: "cream", thing: "bowl",
      dek: "We settle it. We do not settle it. A listener vote at the end makes it worse." }
  ],

  hosts: [
    { name: "Dee Okafor", mug: "pink", line: "Starts every episode with a plan. Has never once finished one.", fact: "Mug: chipped, says WORLD'S OKAYEST" },
    { name: "Ollie Brandt", mug: "lime", line: "Asks the follow-up question that sends us somewhere else. Keeps a list of every tangent.", fact: "Mug: a jar, technically" }
  ],

  live: [
    { city: "Leeds", date: "2027-11-13", venue: "The Coat Hook (sample venue)", status: "Few seats" },
    { city: "Glasgow", date: "2027-11-20", venue: "Room Two (sample venue)", status: "On sale" },
    { city: "Bristol", date: "2027-12-04", venue: "The Ferry Shed (sample venue)", status: "Sold out" }
  ]
};

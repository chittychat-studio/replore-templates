/*
  content.js: the one place to edit Small Hours' shared words. The header, footer, contents list, topics and
  the "now" box are rendered from here by js/site.js and js/home.js. Essays live in their own HTML pages
  (post.html is the sample), marked with EDIT: comments.
  Small Hours and its writer are a sample blog; every post is sample writing.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Small Hours",
  nav: [
    { label: "Essays", href: "index.html#contents", page: "" },
    { label: "Latest", href: "post.html", page: "post" },
    { label: "About", href: "index.html#about", page: "" },
    { label: "Letter", href: "index.html#letter", page: "" }
  ],

  topics: [
    { key: "walks", label: "walks" },
    { key: "kitchen", label: "kitchen" },
    { key: "reading", label: "reading" },
    { key: "weather", label: "weather" }
  ],

  posts: [
    { title: "The bakery light comes on at ten to six", date: "4 Nov", topic: "walks", mins: 6, href: "post.html" },
    { title: "A soup for the first cold week", date: "28 Oct", topic: "kitchen", mins: 4, href: "post.html" },
    { title: "Fog does not fall, it arrives", date: "21 Oct", topic: "weather", mins: 5, href: "post.html" },
    { title: "Reading slow books on fast trains", date: "14 Oct", topic: "reading", mins: 7, href: "post.html" },
    { title: "Six benches I have sat on in the dark", date: "7 Oct", topic: "walks", mins: 5, href: "post.html" },
    { title: "Bread I keep getting wrong", date: "30 Sep", topic: "kitchen", mins: 8, href: "post.html" },
    { title: "Frost on the wrong side of the leaf", date: "23 Sep", topic: "weather", mins: 3, href: "post.html" },
    { title: "The street sweeper's route, mapped", date: "16 Sep", topic: "walks", mins: 6, href: "post.html" }
  ],

  // the "now" box: one line can carry a crossed-out first try
  now: [
    { label: "Reading", text: "a book about tides, very slowly" },
    { label: "Cooking", was: "sourdough", text: "flatbreads, which forgive me" },
    { label: "Walking", text: "the canal loop, 5:30, before the bins" }
  ],

  footer: {
    line: "Small Hours. Short essays written before the day starts.",
    columns: [
      { title: "Read", links: [{ label: "All essays", href: "index.html#contents" }, { label: "Latest", href: "post.html" }] },
      { title: "Write back", links: [{ label: "The Sunday letter", href: "index.html#letter" }, { label: "hello@smallhours.example", href: "mailto:hello@smallhours.example" }] }
    ],
    small: "Sample site made with the Small Hours template. The blog, its writer and every essay are fictional. Photographs: Pixabay."
  }
};

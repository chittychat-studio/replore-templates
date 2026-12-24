/*
  content.js: Hullabaloo's work, services, quotes and contact options live here. Edit this file
  to make the site yours. All of it is SAMPLE content for the template: Hullabaloo, its clients,
  projects and quotes are invented. Replace them before you publish.
*/
window.CONTENT = {
  site: {
    name: "Hullabaloo",
    email: "hullo@hullabaloo.example",
    city: "Glasgow and anywhere with a train",
    sample: "Hullabaloo is an invented studio. Every client, project and quote here is sample content for the Racket template by Cardzo. Photos are Pixabay demo images.",
  },

  // Selected work. `colour` floods the section on hover; `shape` cuts the photo (arch, circle, scallop, ticket, star, blob).
  work: [
    { n: "01", client: "Brr", what: "Ice pops, rebrand and packaging", year: "2026", colour: "gum", shape: "arch", photo: "assets/img/work-pops.webp", alt: "Pink, green, orange and violet ice pops on a peach ground.", href: "case.html" },
    { n: "02", client: "Beanery", what: "Jelly beans, a shop that talks back", year: "2026", colour: "butter", shape: "circle", photo: "assets/img/work-beans.webp", alt: "A heap of jelly beans in every colour.", href: "case.html" },
    { n: "03", client: "Lofty Weekend", what: "Balloon festival, identity and posters", year: "2025", colour: "sky", shape: "scallop", photo: "assets/img/work-lofty.webp", alt: "The inside of a hot-air balloon, striped in yellow, pink and blue.", href: "case.html" },
    { n: "04", client: "Carnival Records", what: "Label identity and forty sleeves", year: "2025", colour: "tomato", shape: "ticket", photo: "assets/img/work-carnival.webp", alt: "Harlequin paper streamers curling over confetti.", href: "case.html" },
    { n: "05", client: "Underline", what: "Stationery, a campaign under water", year: "2024", colour: "mint", shape: "blob", photo: "assets/img/work-underline.webp", alt: "Coloured pencils standing in water, covered in small bubbles.", href: "case.html" },
    { n: "06", client: "Gumshoe", what: "Sour sweets, packaging and a game", year: "2024", colour: "butter", shape: "star", photo: "assets/img/work-gumshoe.webp", alt: "Translucent fruit gums shaped like stars and leaves on lime green.", href: "case.html" },
  ],

  services: [
    { title: "Brand", colour: "butter", items: ["Names and naming", "Identity systems", "Type and lettering", "Tone of voice"] },
    { title: "Packaging", colour: "sky", items: ["Range architecture", "Structure and print", "Shelf tests", "Limited editions"] },
    { title: "Motion", colour: "gum", items: ["Idents and stings", "Social loops", "Title sequences", "Sound with partners"] },
    { title: "Web", colour: "paper", items: ["Launch sites", "Shops", "Small games", "Things that wobble"] },
  ],

  quotes: [
    { text: "They turned a jelly bean into a personality. Our shop now gets fan mail.", who: "Founder, Beanery", colour: "butter" },
    { text: "The brief said bold. They asked how bold. Nobody had asked us that before.", who: "Marketing lead, Brr", colour: "mint" },
    { text: "Forty sleeves, one system, not one sleeve looks like another.", who: "Label manager, Carnival Records", colour: "gum" },
  ],

  contact: {
    types: ["A new brand", "Packaging", "A campaign", "A website", "Not sure yet"],
    budgets: ["Under 20k", "20k to 50k", "50k to 100k", "100k and up"],
  },
};

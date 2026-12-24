/*
  content.js: every word, number and image path the Sage and Linen template shows. Edit here; the pages read
  window.SITE. Sage and Linen, its weddings, places, prices and rates are SAMPLE CONTENT invented for this template.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Sage and Linen",
  nav: [
    { label: "Weddings", href: "index.html#weddings", page: "weddings" },
    { label: "How we plan", href: "index.html#plan", page: "plan" },
    { label: "Services", href: "index.html#services", page: "services" },
    { label: "Budget", href: "index.html#budget", page: "budget" },
  ],
  cta: { label: "Enquire", href: "index.html#enquire" },

  hero: {
    left: "Weddings of 20 to 120 guests",
    leftSub: "Olive groves, meadows and old farms",
    right: "Planning from nine months out",
    rightSub: "Spring to late autumn",
    titleA: "Gather",
    titleB: "slowly",
    cta: "Start planning",
    under: "A small planning studio. Sample site.",
    caption: "Pampas meadow at dusk",
  },

  intro: {
    label: "Honest food, dried flowers, unhurried afternoons",
    before: "We plan quiet celebrations under open skies,",
    em: "where long linen tables sit between olive trees",
    after: "and the sun goes down before anyone checks the time.",
  },

  milestones: [
    { when: "12 months", title: "The ground and the setting", body: "We walk the farm or grove with you, find where the light falls at five o'clock, and settle the guest list that fits it.", tag: "Field visit" },
    { when: "9 months", title: "Makers and the feast", body: "The cook, the baker, the musicians and the potter who makes the plates. Tastings at a kitchen table, not a showroom.", tag: "Suppliers" },
    { when: "6 months", title: "Cloth and flowers", body: "Linen runners dyed in sand and oat, dried seed heads and grasses, beeswax candles, paper for the invitations.", tag: "Styling" },
    { when: "1 month", title: "The last walk", body: "An evening walk-through of the whole day, the rain plan signed off, and the dinner timed to the sunset.", tag: "Run of the day" },
    { when: "The day", title: "Quiet presence", body: "We hold the timeline so you can hold a glass. From the bread at the gate to the last lantern.", tag: "On the day" },
  ],

  services: {
    note: "All prices are sample figures in GBP for a planner's fee only. Your quote follows a site visit.",
    plans: [
      { id: "day", name: "The day itself", from: 2400, blurb: "You have planned it; we run it." },
      { id: "partial", name: "Partial planning", from: 4800, blurb: "You have the place; we find the rest.", featured: true },
      { id: "full", name: "Full planning", from: 7200, blurb: "From the first field visit to the last lantern." },
    ],
    rows: [
      { label: "Site visits", day: "One, a month before", partial: "Two", full: "As many as it takes" },
      { label: "Finding the place", day: "Not included", partial: "Not included", full: "Shortlist and visits" },
      { label: "Suppliers", day: "Your own", partial: "Food, flowers, music", full: "Every maker, booked and paid" },
      { label: "Styling and flowers", day: "We set up your plan", partial: "Mood board and palette", full: "Designed and made with you" },
      { label: "Run of the day", day: "Four weeks before", partial: "Three months before", full: "Built over twelve months" },
      { label: "Rain plan", day: "On the day", partial: "Drawn and costed", full: "Tent or barn, booked" },
      { label: "On the day", day: "Lead planner, 10 hours", partial: "Lead and assistant, 12 hours", full: "Lead and two assistants, the weekend" },
    ],
  },

  weddings: [
    { img: "assets/img/olive-dusk.webp", w: 1200, h: 900, alt: "Old olive trees on a hillside at sunset", caption: "Olive grove, 60 guests", shape: "arch", href: "weddings.html" },
    { img: "assets/img/table-jars.webp", w: 1000, h: 1250, alt: "A long table with a hessian runner, jam jars of wild flowers and tall green candles", caption: "Hessian and wild flowers, 45 guests", shape: "pebble" },
    { img: "assets/img/invitation.webp", w: 900, h: 1125, alt: "A folded paper invitation tied with a cream ribbon", caption: "Paper and ribbon invitations", shape: "round" },
    { img: "assets/img/table-above.webp", w: 1000, h: 1000, alt: "A wooden table seen from above with plates, linen napkins and eucalyptus", caption: "Barn supper, 80 guests", shape: "pebble2" },
    { img: "assets/img/lantern.webp", w: 1000, h: 1000, alt: "A candle in a lace-wrapped glass among leaves at night", caption: "Lanterns after dark", shape: "round" },
    { img: "assets/img/table-rustic.webp", w: 900, h: 1125, alt: "A rustic table with daisies in bronze vases, candles and white linen", caption: "Meadow lunch, 30 guests", shape: "arch" },
  ],

  // Budget estimator: SAMPLE per-guest rates (GBP) and season factors. Replace with your own.
  budget: {
    currency: "GBP",
    guests: { min: 20, max: 120, step: 5, start: 60 },
    seasons: [
      { id: "spring", label: "Spring", factor: 0.9 },
      { id: "summer", label: "High summer", factor: 1.15 },
      { id: "early", label: "Early autumn", factor: 1 },
      { id: "late", label: "Late autumn", factor: 0.85 },
    ],
    startSeason: "early",
    perGuest: { venue: 55, food: 95, flowers: 30 },
    planning: { day: 2400, partial: 4800, full: 7200 },
    extras: [
      { id: "tent", label: "Tent and flooring", cost: 4200, line: "venue" },
      { id: "music", label: "Acoustic trio", cost: 1600, line: "food" },
      { id: "dried", label: "Dried flower arch", cost: 1200, line: "flowers" },
      { id: "late", label: "Late-night bread and soup", perGuest: 12, line: "food" },
    ],
  },

  enquire: {
    places: ["Olive grove", "Meadow", "Old farm", "Vineyard", "Not sure yet"],
    guests: ["Under 40", "40 to 80", "80 to 120"],
  },

  footer: {
    line: "A small wedding planning studio for outdoor celebrations. Sample site built with the Sage and Linen template.",
    columns: [
      { title: "Studio", links: [{ label: "Weddings", href: "index.html#weddings" }, { label: "How we plan", href: "index.html#plan" }, { label: "Services", href: "index.html#services" }] },
      { title: "Contact", links: [{ label: "Enquire", href: "index.html#enquire" }, { label: "hello@sageandlinen.example", href: "mailto:hello@sageandlinen.example" }] },
    ],
    small: "Sage and Linen is a sample studio. Its weddings, places, prices and rates are invented for this template.",
  },
};

/*
  content.js: every shared word and sample number for Crumb lives here (EDIT this file first).
  Crumb, its recipes, prices and feeding guide are sample content for the template. The portion maths is a common
  starting guide (resting energy 70 x kg^0.75, times a life-stage factor); it is not veterinary advice.
  Original work for the Cardzo template gallery. MIT licence.
*/
window.SITE = {
  brand: "Crumb",
  logo: '<svg class="logo" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="#E5533D"/><circle cx="12" cy="13" r="2.4" fill="#F6EBDD"/><circle cx="20" cy="12" r="1.8" fill="#F6EBDD"/><circle cx="18" cy="20" r="2.6" fill="#F6EBDD"/></svg>',
  nav: [
    { label: "Recipes", href: "index.html#recipes", page: "" },
    { label: "Portions", href: "index.html#portions", page: "" },
    { label: "Ingredients", href: "index.html#ingredients", page: "" },
    { label: "The tin", href: "index.html#tin", page: "" },
    { label: "Prices", href: "index.html#prices", page: "" }
  ],
  cta: { label: "Build a plan", href: "plan.html" },

  // Feeding guide (sample). kcal per gram of each recipe, life-stage factors and prices per kg.
  feed: {
    kcal: { dog: 3.6, cat: 3.9 },
    factor: { dog: { young: 2.5, adult: 1.6, senior: 1.4 }, cat: { young: 2.5, adult: 1.2, senior: 1.1 } },
    active: 0.2,
    perKg: { dog: 9.5, cat: 11 },
    tinG: 2000,
    weight: { dog: [2, 60, 12], cat: [2, 9, 4] }   // min, max, default kg
  },

  recipes: [
    { id: "salmon", name: "Salmon and sweet potato", for: "Dogs and cats", tag: "Most gentle", img: "assets/recipe-salmon.webp", text: "Slow-baked salmon with sweet potato and a little pumpkin. Soft on sensitive stomachs and the one most cats pick first.", ingredients: ["Salmon 46%", "Sweet potato 22%", "Pumpkin 8%"], protein: "28% protein", featured: true },
    { id: "turkey", name: "Turkey and rolled oats", for: "Dogs", tag: "Everyday", img: "assets/recipe-turkey.webp", text: "Lean turkey and whole oats for steady energy.", ingredients: ["Turkey 44%", "Oats 20%", "Peas 9%"], protein: "26% protein" },
    { id: "beef", name: "Beef and carrot", for: "Dogs", tag: "For busy dogs", img: "assets/recipe-beef.webp", text: "Grass-fed beef with carrot and kale, a little richer for working and very active dogs.", ingredients: ["Beef 48%", "Carrot 14%", "Kale 6%"], protein: "30% protein" }
  ],

  ingredients: [
    { id: "fish", name: "Salmon", what: "Protein and omega-3 for skin and coat.", colour: "#EFA48A" },
    { id: "potato", name: "Sweet potato", what: "Slow carbohydrate that is easy to digest.", colour: "#E9934F" },
    { id: "oats", name: "Rolled oats", what: "Fibre and steady energy between meals.", colour: "#F3CF6B" },
    { id: "peas", name: "Green peas", what: "Plant protein, vitamins and a bit of crunch.", colour: "#9CC48B" }
  ],

  tin: [
    { day: "Day 1", title: "The tin arrives", text: "A steel tin with a scoop marked for your pet's daily portion." },
    { day: "Every day", title: "Scoop, twice", text: "Two level scoops a day. The tin's label says how long it lasts." },
    { day: "Day 26", title: "The refill ships", text: "A paper refill pouch, timed to land before the tin is empty." }
  ],

  sizes: [
    { id: "s", name: "Small", range: "Up to 10 kg", eg: 8, cat: false },
    { id: "m", name: "Medium", range: "10 to 25 kg", eg: 18, cat: false },
    { id: "l", name: "Large", range: "25 kg and over", eg: 35, cat: false },
    { id: "c", name: "Cat", range: "Any adult cat", eg: 4, cat: true }
  ],

  faq: [
    { q: "How is slow-baking different from ordinary kibble?", a: "Ordinary kibble is pushed through a hot press in seconds. Crumb is baked in trays at a low heat for a few hours, so it keeps more of the ingredients' own texture." },
    { q: "How do you work out the grams?", a: "From your pet's weight and age with a common starting formula, then adjusted for how active they are. Treat it as a start and adjust with your vet." },
    { q: "Can I switch recipes?", a: "Yes. Change the recipe any time before the next refill ships. Mix the new one in over a week." },
    { q: "What if my pet does not like it?", a: "Tell us within thirty days and we will send a different recipe or refund the first tin." },
    { q: "What happens to the tin?", a: "It stays with you. Refills come in paper pouches you can compost at home." }
  ],

  footer: {
    line: "Slow-baked food for dogs and cats, in tins you keep. Sample brand.",
    columns: [
      { title: "Crumb", links: [{ label: "Recipes", href: "index.html#recipes" }, { label: "Build a plan", href: "plan.html" }, { label: "Prices", href: "index.html#prices" }] },
      { title: "Help", links: [{ label: "Feeding guide", href: "plan.html" }, { label: "Delivery", href: "index.html#tin" }, { label: "Contact", href: "mailto:hello@crumb.example" }] }
    ],
    small: "Crumb is a sample brand. Recipes, prices and the feeding guide are sample content, not veterinary advice."
  }
};

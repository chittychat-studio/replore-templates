# Crumb: a Clay Style template for a pet food brand

A landing site for a direct-to-door pet food brand, with a working portion dial at its heart. Clay Style: soft
matte 3D clay objects, pillowy surfaces with a soft top highlight, 32 px radii, pill buttons pressed into clay
(one tilted), warm sand and cocoa with tomato, sage, sky and butter. The sample brand, Crumb, its recipes, prices
and feeding guide are fictional; the portion maths is a common starting guide, not veterinary advice.

![Home, light](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): "Baked slow. Eaten fast." in heavy rounded caps beside a cocoa card where a portion
  dial (dog or cat, weight) works out the grams a day, the two meals and how long a tin lasts, while a clay bowl
  fills to match. Then three recipes (one featured, two stacked; each can recolour the hero bowl), a clay plate
  of ingredients linked to a list, the tin's journey as a track a clay tin rolls along, a price table worked out
  from the same maths with your pet's row marked, questions and a tomato closing band.
- **Build a plan** (`plan.html`): name, dog or cat, weight, age, how active, recipe (cats get the salmon one);
  a live summary with grams, meals, tin length, refill timing and price per refill and per day; validation and a
  saved state.
- **404** (`404.html`): an empty bowl, licked clean.
- Light and dark themes (the kitchen after dark; the clay keeps its colours). The toggle remembers the choice;
  otherwise the system setting is followed. Phone to wide desktop, visible focus, reduced motion respected.

## Signature motion

- The bowl (three.js): each biscuit falls in and squashes as it lands on the pile; lowering the portion lifts the
  top pieces back out. It turns slowly, leans toward a fine pointer and turns further as the hero scrolls away
  (Motion `scroll()`). Paused off screen, pixel ratio capped at 2; a rendered still stays if WebGL is missing.
- Scroll-driven sections (Motion): the headline lines rise in; the hero tags drift; the ingredient plate turns;
  the clay tin rolls along its track and the stop it reaches lifts; other sections rise in with `inView`.
- With reduced motion on, the bowl shows the final pile and nothing travels.

## Quick start

1. Serve the folder over http (ES modules do not load from `file://`):
   `python -m http.server 8080`, then open http://localhost:8080.
2. Edit the words in `content.js` and the colours in `css/palette.css`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify, GitHub Pages). No build step.

## Editing content

- `content.js`: brand, logo, menu, the feeding guide (`feed`: kcal per gram, life-stage factors, price per kg,
  tin size, weight ranges), recipes, ingredients, the tin's three stops, sizes for the price table, questions,
  footer.
- The maths is in `js/portion.js`; the bowl, kibble and colours in `js/bowl.js` and `js/home.js` (`BOWL`,
  `KIBBLE`). Re-render the stills with `tools/render-still.html` (see IMAGES.md).
- Page-only copy sits in the HTML, marked with `EDIT:` comments.
- Type: `css/type.css` (Lilita One display, DM Sans text).

## Stack

Plain HTML, CSS and ES modules, no build step. three.js 0.186.1 (the bowl) and Motion 14.6.0 (UI and scroll motion) are
vendored in `vendor/`. The Cardzo engine's base tokens and theme toggle are in `engine/`.
Fonts are self-hosted. No trackers, no runtime CDN, no payment code (the plan shows a sample confirmation).
NOTICE.md lists every third-party file.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own licences
(NOTICE.md). Recipes, prices and the feeding guide are sample content.

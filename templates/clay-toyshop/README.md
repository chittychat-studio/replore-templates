# Tumble: a Clay Style template for a toy shop

A small online toy shop in soft clay: matte rounded toys rendered in three.js, pressed-clay pills, very round
cards with a lighter top edge and a soft shadow underneath. The sample shop, Tumble, is fictional; prices are
samples and the basket is a demo with checkout switched off.

![Home, light](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): a deep teal hero card where the clay ring stacker builds itself and breaks out of
  the card edge, shop-by-age blocks that step up like stairs, a bestseller bento (one big tile, four small),
  a two-tap gift finder with an empty state, the workshop story with a photo, and a season letter sign-up
  with error and thank-you states.
- **Shop** (`shop.html`): all ten toys, age filter (linked from the age blocks with `?age=`), sort by price
  or name, add to basket, empty state.
- **Basket drawer** on every page (kept in this browser only), with an empty state and a total.
- **404** (`404.html`).
- Light and dark (follows the system, toggle remembers the choice), phone to wide desktop, keyboard
  friendly, reduced motion respected.

## Signature motion

- **The stacker (three.js):** the base pops up, five rings drop onto the peg one at a time and squash as they
  land, the knob lands last; then the stack sways and leans toward a fine pointer. "Stack it again" replays it.
  Lazy loaded when the hero is near, pixel ratio capped at 2, paused off screen and in hidden tabs, wall-clock
  timing, final pose only under reduced motion. A still render from the same camera
  (`assets/toys/hero-stack.webp`) shows first and stays if WebGL is missing.
- **The clay press (Motion):** buttons, pills, age blocks and tiles squash and spring back when pressed;
  tiles rise in on a soft spring; the basket count bounces when something is added; the corner shapes drift.

## Quick start

1. Serve the folder over http (ES modules do not load from `file://`): `python -m http.server 8080`,
   then open http://localhost:8080.
2. Edit the words and products in `content.js`, colours in `css/palette.css`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify, GitHub Pages). No build step.

## Editing content

- `content.js`: brand, menu, age groups, the ten products (name, price, age, tile colour, image, line,
  bestseller flag), gift finder budgets and footer.
- Page sections keep their words in the HTML, each marked with an `EDIT:` comment.
- New toy images: change or add a model in `js/toys.js`, add it to `JOBS` in `tools/render.js`, open
  `tools/render.html` and run `window.renderAll()`, then save each returned image into `assets/toys/`.
- Payments: the basket is a front-end demo. Point the Checkout button at your shop platform.

## Stack

Plain HTML, CSS and ES modules, no build step. three.js 0.186.1 (the hero scene and the renders) and
Motion 14.6.0 (UI motion), both vendored in `vendor/`; anime.js 4.5.0 is included for your own additions
but not loaded. The Cardzo engine's base tokens and theme toggle are in `engine/`. Fonts self-hosted.
No trackers, no runtime CDN. NOTICE.md lists every third-party file with its licence and SHA-256.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own licences
(NOTICE.md). The workshop photo is Pixabay demo content. All copy and names are sample content.

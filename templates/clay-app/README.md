# Mochi: a Clay Style template for a mobile app landing page

A landing site for a habit tracker app, in soft clay: very round matte shapes, light from the top
left and a soft shadow underneath, pastel clay colours on an oat ground. The sample app, Mochi,
is fictional, and the store buttons are placeholders.

![Home, light](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): hero with the phone and the 3D clay welcome, three steps, a feature
  split with a second phone screen, the week tray (press a day to roll its pebble), home screen
  widgets, plans, questions and a closing card.
- **Try it** (`try.html`): make a habit pebble, pick its clay colour and press it to smooth it.
  Kept in this browser only, with an empty state and a limit message.
- **404** (`404.html`).
- Light and dark (follows the system, toggle remembers the choice), phone to wide desktop,
  keyboard friendly, reduced motion respected.

## Signature motion

- **Clay welcome (three.js):** eight matte clay shapes (lumpy pebbles, a ring, a capsule) pop out
  around the phone, squash as they land, then float; a fine pointer tilts them slightly. Lazy
  loaded, pixel ratio capped at 2, paused off screen and in hidden tabs, one still frame under
  reduced motion, and a still image (`assets/clay-hero.webp`, rendered from the same scene) shows
  before it starts or if WebGL is missing.
- **The press (Motion):** pebbles squash and spring back when pressed in the week tray, on the
  phone and on the Try page; step and widget lumps drop in with a small squash.
- **404 (anime.js):** three pebbles hop in a staggered loop.

## Quick start

1. Serve the folder over http: `python -m http.server 8080`, open http://localhost:8080.
2. Edit the words (below), the colours in `css/palette.css`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify, GitHub Pages). No build step.

## Editing content

- `content.js`: brand, logo, menu, header button, the sample habits (phone, week tray, Try page),
  plans, questions and footer.
- Page sections keep their words in the HTML, each marked with an `EDIT:` comment.
- `css/palette.css`: light and dark roles plus the four clay colours.
- `css/type.css`: Fredoka (display) and Figtree (text).
- `js/clay-scene.js`: the 3D shapes (`SHAPES`: kind, colour, position, size, delay).

## Stack

Plain HTML, CSS and ES modules, no build step. three.js 0.186.1, Motion 14.6.0 and anime.js 4.5.0
are vendored in `vendor/`; the Cardzo engine's base tokens and theme toggle are in `engine/`.
Fonts self-hosted. No trackers, no runtime CDN. NOTICE.md lists every third-party file with its
licence and SHA-256.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own
licences (NOTICE.md). All names, prices and copy are sample content.

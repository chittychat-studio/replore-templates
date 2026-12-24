# Oneiro: a Surreal design template for a perfume launch

A launch page for a single scent, in a calm, uncanny Surreal style: one impossible object per section, thin
spaced didone capitals, mono captions, long dark space. The sample house, Oneiro, and its first scent, Low Cloud,
are fictional; prices and the launch date are samples.

![Home, dark](docs/home-1440-dark.webp)

## What you get

- **Home** (`index.html`): the floating bottle hero, a one-paragraph statement, three notes in arched windows
  that step down the page, a full-bleed cloud film with one line, three sizes drawn at true relative scale
  (pick one), a live countdown to the launch and a launch-list field with error and thank-you states.
- **The notes** (`notes.html`): each note at length, with a bar showing roughly when in the day it shows.
- **404** (`404.html`): "This page evaporated".
- Light (bone) and dark (umber night) themes, phone to wide desktop, keyboard friendly, reduced motion respected.

## Signature motion

- **The floating bottle (photograph plus code):** a photographed glass bottle (an AI-generated demo still, see
  IMAGES.md) hangs in the air on the left with a small cloud resting on the amber perfume inside and its stopper,
  a pale stone moon, above the neck. The picture drifts very slowly (a 14 s figure of eight with a hint of tilt)
  and soft cloud wisps, drawn in SVG, rise out of the open neck one after another, lean toward the moon and thin
  away (anime.js loops on the wall clock, paused off screen and in hidden tabs). Each theme has its own photo, and
  phones get a portrait crop that keeps the bottle and moon in frame; only the file in use downloads.
- **Scroll-driven (Motion):** as the hero scrolls away the bottle sinks slowly while the words lift and fade
  (`scroll()` parallax by depth); the statement condenses word by word as it enters; each note photo settles
  from a slight scale as its text rises (`inView`); the cloud film eases out of a slight zoom and its line rises
  as the band crosses the screen (`scroll()`); the three bottles step onto the shelf in turn and the countdown
  figures rise in (`inView`).
- **The wandering moon (anime.js):** the stopper's moon reappears in each note window and the film band and
  drifts slowly; the loops pause off screen.
- Transform and opacity only. Under reduced motion every section shows in its final state and no loop starts.

## Quick start

1. Serve the folder over http (ES modules do not load from `file://`): `python -m http.server 8080`, then open
   http://localhost:8080.
2. Edit the words in `content.js`, colours in `css/palette.css`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify, GitHub Pages). No build step.

## Editing content

- `content.js`: brand, scent name, menu, launch date (`launch`, ISO local time) and its label, the three notes
  (name, photo, short and long text, caption), the sizes (ml, price, drawing scale) and footer.
- Page sections keep their words in the HTML, each marked with an `EDIT:` comment.
- Hero photo: replace the four files in `assets/hero/` (one landscape and one phone crop per theme), then set
  `--nx-d`/`--ny-d` (desktop) and `--nx-m`/`--ny-m` (phone) in `css/site.css` to the neck of your bottle, as a
  percentage of the picture, so the wisps rise from the right place.

## Stack

Plain HTML, CSS and ES modules, no build step. Motion 14.6.0 and anime.js 4.5.0 are vendored in `vendor/`. The Cardzo engine's base tokens and theme toggle are in `engine/`. Fonts self-hosted (Bodoni Moda,
DM Mono, Instrument Sans). No trackers, no runtime CDN. NOTICE.md lists every third-party file with its licence
and SHA-256.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own licences (NOTICE.md).
The note photographs and the cloud film are Pixabay demo content, and the hero bottle is an AI-generated demo image
(Google Flow); demo only, not covered by the MIT licence, replace before launch (IMAGES.md). All copy and names are samples.

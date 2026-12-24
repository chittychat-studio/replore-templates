# Loudmouth: a maximalist streetwear shop

Loudmouth is a drop-based clothing shop in the Maximalism style: five solids that clash on purpose (chalk, ink,
chrome yellow, tomato, lilac), 3px ink keylines and hard ink shadows on everything, huge tilted words, pattern
fills, stickers and shapes that break the grid. The products are our own flat drawings in four colourways, so
the shop looks finished before you have a single product photo. The sample label, Mudlark, and every product,
price and date are invented sample content.

## What you get

- **Home** (`index.html`): a hero with the drop name in two tilted words, the drawn hoodie on a scalloped blob,
  a spinning ring badge, colourway swatches, a live countdown to the next Friday drop and two calls to action;
  the drop as a broken grid of six products with price tags, sizes (sold-out sizes struck through) and Add to
  bag; a manifesto with photo pills set between the words; a draggable lookbook cut into arch, circle, star and
  scallop shapes; a drop calendar of tilted tickets; a First dibs sign-up band; footer with stickers.
- **Product** (`product.html`): the hoodie with a size picker (a sold-out size, a "pick a size first" state),
  Add to bag, a size guide table and a location photo.
- **404** (`404.html`).
- A bag count that persists in the browser and a sticker toast (front end only: connect your shop platform).
- Light, and an after-hours dark theme (follows the system, with a toggle that remembers the choice).

## Motion

- Signature: the colourway flip. Pick a swatch and the hero repaints: a new ground wipes up from the floor,
  the hoodie turns edge-on and comes back in the new colourway with a little spring, the blob squashes, the
  words swap colours with a jolt and the price tag stamps back on (anime.js timeline, about 0.9 s).
- Load: the words drop in at their tilts, the blob and hoodie pop, the countdown tiles land (anime.js, once).
- Add to bag punches the bag pill and slides in a toast (Motion); the ring badge spins (CSS); the lookbook
  scrolls natively and drags with a mouse.
- Transform and opacity only. Reduced motion: colourways change at once, the ring stops, no travel.

## Quick start

1. Edit the copy in `index.html`, `product.html` and `404.html`.
2. Colourways and drawings live in `js/art.js`. After changing them, run `node scripts/render-art.mjs` (Node 18
   or newer, no installs) to write the drawings into the pages, so they show without script too.
3. Serve the folder (`python -m http.server 8000`, open http://localhost:8000) to see the motion, then deploy it
   as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "loudmouth", type "loudmouth").
- Layout: `css/site.css`. Each product tile has its own span (`.good--hoodie` and so on).
- The countdown targets the next Friday at 18:00 London winter time; change `target()` in `js/site.js`.
- Media: `IMAGES.md`.

## Stack

Plain HTML, CSS and ES modules, no build step (the optional art script only rewrites the HTML). Cardzo engine
tokens and motion helpers (`engine/`), Motion 14.6.0 and anime.js 4.5.0 vendored (no CDN). Licences and
checksums: `NOTICE.md`.

## Credits

Fonts: Funnel Display, Funnel Sans and Young Serif (SIL Open Font License 1.1). Photos: Pixabay (demo content,
see `IMAGES.md`). Template by Cardzo, released under the MIT licence in `LICENSE`.

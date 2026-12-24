# Gloss Lab: Y2K beauty shop template

A shop for a beauty brand in the Y2K style: liquid chrome, candy pastels, wide bubbly type, glossy
"aero" pill buttons, wet-drop swatches, a holographic club card, sparkles, a poster grid with running
margin text and a wireframe globe. Light ("candy") and dark ("after party") themes, phone to desktop.
Sample brand: Gloss Lab (fictional).

## Pages

- `index.html`: hero with the chrome blob and three floating tubes, a ticker, best sellers, the shade
  finder (pick a drop, the tube refills in that colour, add it to the bag), what's inside, the club
  card, short reviews, the newsletter (error and success states), an info bar and footer.
- `shop.html`: every product with type filters, price sort and a bag (add, remove, subtotal, empty
  state, demo checkout). The bag is kept for the visit in `sessionStorage`.
- `404.html`: "Oops, wrong page."

## Edit the content

Every word, product, shade, price and image path lives in **`content.js`**. Products are drawn in CSS,
so a new shade is one line: give it a `name` and a `hex`. To take real payments, connect the checkout
button at the end of `js/render.js` to your store.

Colours and fonts: `css/theme.css`. Layout: `css/site.css`. Motion: `js/motion.js`.

## Quick start

1. Edit `content.js`.
2. Serve the folder over http to see the motion (`python -m http.server 8000`, then open
   http://localhost:8000). From disk, every page still renders in full, without motion.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages: no build command).

## The stack

- Plain HTML, CSS and JavaScript. No build step, no runtime CDN, no trackers.
- Motion 14.6.0 (MIT): the liquid chrome blob (drops drifting under an SVG goo filter), floating tubes,
  sparkles, the globe, entrances, the bag pill pop and the shop grid.
- anime.js 4.5.0 (MIT): the shade finder's drain-and-refill sequence and the club card's tilt.
- The Cardzo engine (`engine/`): base tokens, reset, focus and the light/dark switch.
- Fonts: Unbounded (display) and Manrope (text), SIL Open Font License, self-hosted in `fonts/`. Small
  running labels use the system monospace.

Chrome text and pastel gradients are part of the Y2K style (allowed for this style in the gallery's
rules). Motion is transform and opacity only, uses real time, and under reduced motion nothing drifts,
spins or tilts; the shade finder swaps the colour at once.

## Credits

See `NOTICE.md` (libraries, fonts, Pixabay media with IDs and SHA-256) and `IMAGES.md`. Sample content:
Gloss Lab, its products, prices and reviews are fictional.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files keep their own licences.

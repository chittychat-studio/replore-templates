# Signal Candy: a Y2K phone accessory shop template

A shop for see-through jelly phone cases, beaded charm straps and grip rings, in the glossy "aero" side of Y2K: a pale
sky ground, candy pill buttons with a hard white highlight, glossy colour orbs, floating bubbles, window panels with
three dots, a wide techno display face and a mono for prices. Light ("sky") and dark ("midnight modem") themes.
Signal Candy is an invented sample brand; every product, price and address is sample content. The phone is a generic
drawing, not any real brand's device.

## Pages

- `index.html`: hero (a phone in an aqua jelly case, a lime one behind, a letter strap swinging from its lug),
  promise ticker, the strap studio, best sellers, the bead library, how we make them, info bar, newsletter.
- `shop.html`: every product with type filter, price sort and a working sample bag (add, remove, total).
- `404.html`: "No signal here", with a small phone and strap.

## The signature: the strap studio

Pick a jelly colour from six glossy orbs and the case on the phone changes. Tap beads from the tray (pearls, stars,
hearts, daisies, glass drops, letter cubes) and each one threads onto the cord; the strap swings from the lug every
time, harder as it gets heavier, then settles into an idle sway (anime.js). Twelve beads fill a strap. The price adds
up as you go (case plus cord plus each bead) and the whole build goes into the bag.

## Edit in one place

`js/content.js`: the six case colours, the beads (name, shape, colour, price), the starting strap, the case price and
every product (name, type, price, drawing, colour, note, best seller flag). `js/beads.js` holds the drawings if you
want to change a shape. Page copy lives in the HTML; colours and fonts in `css/theme.css`.

## Quick start

```
python -m http.server 8080
```

then open http://localhost:8080. No build step; deploy the folder to any static host. The bag is a sample kept in
the browser tab (sessionStorage); connect your own checkout where `data-checkout` is handled in `js/site.js`.

## Stack

Plain HTML, CSS and JavaScript on the Cardzo engine tokens and theme toggle. anime.js 4.5.0 (ESM, `vendor/anime/`)
swings the strap; Motion 14.6.0 (UMD, `vendor/motion/`) runs the float, bubbles, ticker, entrances and toasts.
Transform and opacity only; under reduced motion the strap hangs still and nothing floats.
Fonts: Michroma (display), Rubik (text), Share Tech Mono (labels and prices), all OFL, self-hosted in `fonts/`.
Y2K is one of the styles where gloss and soft gradients are allowed; there is no purple or pink fade.

## Images

Three Pixabay demo photos of glass beads (see `IMAGES.md` and `NOTICE.md`). Everything else is drawn in SVG.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files: `NOTICE.md`.

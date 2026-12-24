# Starcharm: a Y2K collectible drop template

A landing page for a numbered collectible series, set as a Y2K print poster with glossy Aero controls: pearl grey
paper with a fine grid, ink black, acid lime, signal orange and an electric-blue wireframe globe; Dela Gothic One for
the giant words, IBM Plex Mono for running labels and edition numbers, Hanken Grotesk for reading. Vertical running
text up both margins, a black info bar split into cells, sticker tags, strips of tiny coloured dots as dividers.
Gloss lives on the buttons and the charms only (Y2K allowance); no purple or pink gradients. Pearl (light) and ink
(dark) themes. Starcharm is an invented sample series; every charm, number, date and price is sample content.

## Pages

- `index.html`: the poster hero, the twelve charms, open a capsule, a chrome band, what you get, how the drop works,
  prices and postage, questions, the drop list.
- `charm.html`: one charm up close (the address hash picks it, so the twelve link straight in), with which of its
  250 numbers are spoken for (sample) and a number lookup.
- `404.html`: "Never minted".

## The signatures

- **The chrome star (three.js):** a bevelled four-point star charm with a jump ring turns in front of the wireframe
  globe. Its chrome reflects a studio of lime and orange cards and a black horizon, so the poster's colours run over
  the metal. It reads the hero's scroll progress from Motion's `scroll()` and turns a quarter and rises as you leave.
  Loaded lazily by the engine runner, pixel ratio capped at 2, paused off screen; reduced motion, missing WebGL or a
  slow load show `assets/star-still.svg`.
- **Open a capsule:** turn the dial and it spins, the balls in the dome tumble, a capsule drops into the slot, splits
  open and the charm inside is shown with a sample edition number; the last six are listed (anime.js timeline). It
  says plainly that the real draw is a fair shuffle, not a capsule.

## Scroll-driven motion (Motion)

Each section's parts rise 20 px and fade in once (`inView`). One scroll-linked behaviour per section: the word slides
and the globe turns as the hero leaves while the 3D star turns with it, the charms in the grid drift and tilt at
different rates, the digital charm turns in its block and the certificate straightens, the drop timeline's track fills
as you read down, the full-set card lifts, the drop-list card settles. Transform and opacity only; reduced motion
shows everything still.

## Working parts

- The headline is measured to fill the poster's width exactly at any size.
- Timeline dates, the draw date in the info bar and "the list opens in N days" are worked out from the visitor's clock.
- Price slider with a live total and the real saving on the full set; postage by region.
- Drop-list form with validation and a confirmation (sample: nothing is sent).

## Edit in one place

`js/content.js`: the drop (edition size, prices), the twelve charms, what you get, the dates, postage and questions.
Charm drawings in `js/charms.js`; the 3D star in `js/star-scene.js`; colours and type in `css/theme.css`.

## Quick start

```
python -m http.server 8080
```

then open http://localhost:8080. No build step; deploy the folder to any static host.

## Stack

Plain HTML, CSS and ES modules on the Cardzo engine tokens, theme toggle and three.js runner. three.js 0.186.1
(`engine/three/vendor/`), Motion 14.6.0 (`vendor/motion/`), anime.js 4.5.0 (`vendor/anime/`). Fonts: Dela Gothic One,
IBM Plex Mono and Hanken Grotesk, OFL, self-hosted in `fonts/`.

## Images

Two Pixabay demo photographs (see `IMAGES.md` and `NOTICE.md`); the rest is drawn in code.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files: `NOTICE.md`.

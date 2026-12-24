# The Token Room: a Pixel Art arcade bar template

A site for an arcade bar in a railway arch, in 8-bit pixel art: a warm black carpet of pixel confetti, plum, tomato,
sodium yellow, lime and screen cyan, square corners, hard 4 px shadows, a blocky 5-pixel display face for headings
and a friendly rounded sans for reading. **One theme by design**: an arcade at night (no light mode). The Token Room is
an invented sample bar; its games are invented too, and every name, price, score and address is sample content.

## Pages

- `index.html`: the cabinet hero with tonight and the house rules either side, STAGE 01 the floor (marquee tiles with
  genre filters and a detail panel), 02 power-ups (the menu with pixel icons), 03 high scores (a high-score screen
  plus a box to add yours), 04 the week, 05 tokens (slider with the bonus worked out), 06 book a booth (form with
  group stepper, packages and a running total), 07 find the door (hours with today marked), footer skyline.
- `games.html`: the floor map: the arch drawn in pixels with the bar, booths, door and every cabinet; search and
  genre filters (with an empty state); pick a game and its cabinets blink on the map, or click a cabinet.
- `404.html`: GAME OVER with a CONTINUE? countdown and a way back.

## The signature

- **Insert coin.** The hero is one cabinet seen front on. Its screen shows the headline and runs an attract demo (a
  tiny auto-playing shooter drawn on a 160 x 44 canvas, on wall-clock time, paused off screen). Press INSERT COIN and a
  pixel coin drops into the slot in hard steps, the credit counter goes up and the screen flickers into a menu. Move
  with the joystick (or the arrow keys), A goes to that section, B goes back to the attract screen. The marquee bulbs
  chase round the sign in steps.
- **Scroll** (Motion): a segmented progress bar under the header fills as you read; the carpet and the two side
  panels drift apart as the hero scrolls away; the floor tiles deal onto the shelf; the high scores type onto the
  board row by row; a little pixel player walks across the week, two frames, in whole-pixel steps, as you scroll
  through it; the skyline layers part over the footer; every section rises in once as it enters.
- The tonight panel, the open line on the screen, the week tile and the hours table all read the visitor's clock.

## Edit in one place

`js/content.js` holds the hours and the age rule, every game (name, genre, players, tokens, cabinets, colours, place on
the floor map), the pixel icons and their palette, the menu, the sample high scores, the week, the token price and
bonus bands, and the booth packages. Headlines and paragraphs live in the HTML, one commented block per section.
Colours and fonts: the top of `css/site.css`.

## Quick start

    python -m http.server 8080

then open http://localhost:8080. No build step and no install; deploy the folder to any static host.

## Stack

Plain HTML, CSS and JavaScript on the Cardzo engine tokens (`engine/tokens/base.css`). Motion 14.6.0 (UMD,
`engine/vendor/motion/`) for UI and scroll motion: `scroll()` for the progress bar and the parallax, `inView` for the
reveals, tab, filter and detail changes. anime.js 4.5.0 (ESM, `engine/vendor/anime/`) for sequences: the coin drop and
the screen flicker. Pixel art is crisp (`shape-rendering: crispEdges`, `image-rendering: pixelated`, integer steps).
Transform and opacity only; with reduced motion the demo shows one still frame, nothing loops or blinks, and every
section is simply there. Fonts: Tiny5 (display), Lexend (text) and Kode Mono (labels and prices), OFL, self-hosted in
`engine/fonts/`.

## Images

None from third parties: every picture is drawn in code (see `IMAGES.md`).

## Licence

Template code: MIT licence (`LICENSE`). Third-party files: `NOTICE.md`.

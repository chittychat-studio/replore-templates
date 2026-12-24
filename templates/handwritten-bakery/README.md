# Crumb and Co: a handwritten bakery template

A site for a small neighbourhood bakery that writes its menu by hand: chalk lettering on a green chalkboard in a
wooden frame, ink sketches of loaves and tools, pencil arrows, tomato-red rings round the things that matter and
crossed-out lines for what has sold out, all on warm kraft paper. Amatic SC for lettering, Patrick Hand for notes,
Source Serif 4 for reading (never handwriting for paragraphs, buttons or labels). Light (kraft paper) and dark (the
bakery after closing, slate green) themes. Crumb and Co, Pell Street, the prices and times are sample content.

## Pages

- `index.html`: today's board (hero), which loaf on which day, how a loaf happens, photographs from the back room
  with the bake log, order for tomorrow, come by (hours and a sketch map).
- `menu.html`: everything we bake, with a "ring what suits me" filter (no animal things, no nuts, no dairy).
- `404.html`: "This page sold out early".

## The signature: today's board

The board is uncovered line by line like chalk going on, the sold-out lines are struck through in chalk and "sold
out" is scribbled beside them, today's date and the time the oven was lit appear in the corner, the red ring is drawn
round "two" and a pencil arrow points at the board (anime.js timeline).

## Scroll-driven motion (Motion)

Each section's parts rise 20 px and fade in once as it arrives (Motion `inView`, about 400 ms, 60 ms apart). One
scroll-linked behaviour per section: the pencil line runs through the five step sketches as you scroll (`scroll()`),
each photograph turns a few degrees as it passes as if pinned at one corner, the week's specials are ringed in red as
the table arrives and the route on the map draws itself with its note. Transform, opacity and SVG line drawing only;
under reduced motion everything is shown finished.

## Working parts

- The week marks today's column from the visitor's clock; today's opening hours are ringed.
- Order slip: real pick-up days (before two o'clock for tomorrow, never Sunday or Monday), quantities with a
  four-of-each limit (the red stamp shakes when you hit it), whole or sliced, a running total in a red ring, a name
  that is written on the paper bag beside the slip as you type, and error and pinned states. It sends nothing.
- Menu filter rings every item that suits and fades the rest; an empty state when nothing fits.

## Edit in one place

`content.js`: navigation, today's board, the week, the steps and their margin notes, the photographs and the bake
log, the order slip (items, prices, days, limit, slicing), opening hours, the full menu and the footer. Colours in
`css/palette.css`, type in `css/type.css`, layout in `css/site.css`.

## Quick start

```
python -m http.server 8080
```

then open http://localhost:8080. No build step; deploy the folder to any static host.

## Stack

Plain HTML, CSS and ES modules on the Cardzo engine tokens and theme toggle. anime.js 4.5.0 (`vendor/anime/`) for
the board, rings and line drawing; Motion 14.6.0 (`vendor/motion/`) for reveals, scroll links and small UI motion.
Fonts: Amatic SC, Patrick Hand and Source Serif 4, OFL, self-hosted in `fonts/`. An SVG turbulence filter makes drawn
lines a little uneven. No glows or gradients.

## Images

Five Pixabay demo photographs (see `IMAGES.md` and `NOTICE.md`); the rest is drawn in code.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files: `NOTICE.md`.

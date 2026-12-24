# Kell & Daughters: a Victorian gin distillery template

A site for a small gin distillery under a railway arch, set like a printer's playbill and a scientific engraving
plate: cream paper, soot black, bottle green, flat copper and a faded stamp red; Ultra, a fat slab wood-type, stacked
in mixed sizes with Old Standard TT for reading and spaced capitals for labels; thin rules and double rules, corner
pieces, "Fig." and "Plate" numbering, italic captions under every image, hatched line engraving. Day (cream) and night
(bottle green) themes. Kell & Daughters is an invented sample distillery; every gin, price, batch, time and address is
sample content.

## Pages

- `index.html`: hero (playbill beside Fig. 1, the still), the run, eight botanicals, three gins, tours, a photograph
  band, the batch ledger.
- `tours.html`: the next twelve sessions from today, a sold-out session struck through, an admission card with
  guests, total, name, email and an age check, and a stamped confirmation.
- `404.html`: "The angels' share".

## The signature: the run

Pinned while you scroll through it, Plate II (the still in section) is lit: the fire grows, the wash starts to
bubble, the thermometer needle climbs from 20 to 96 degrees, copper vapour travels up the swan neck, through the lyne
arm and down the coiled worm, and the spirit safe drips into three receivers as the cuts are made: heads (set aside),
hearts (kept), tails (set aside). The stage list highlights the current cut and a line beneath says what is
happening. All of it is driven by Motion's `scroll()` progress; transform and opacity only. Under reduced motion and on
small screens the run is shown finished.

## Scroll-driven motion (Motion)

Each section's parts rise 20 px and fade in once (Motion `inView`); rules and bottles engrave themselves (anime.js).
One scroll-linked behaviour per section: the playbill lifts away faster than Fig. 1, the run, the specimen card rises
beside the drawers, the bottles lift off the shelf at different speeds, the cask photograph drifts in its frame, the
still band pushes in, the ledger rises.

## Working parts

- Age strip along the foot of the window (it never moves the page): buying is blocked until a visitor confirms they are 18 or over,
  remembered on this device.
- Botanical cabinet: eight drawers as an accessible tab list (arrow keys); the opened drawer's engraving draws and its
  share of the recipe fills a bar.
- Order: add gins to an order dialog with totals (localStorage, wrapped in try/catch; checkout not connected).
- Tours: timetable worked out from today; the tours page's booking card keeps guests within the places left.
- Ledger: type a batch number from a bottle's back label to find its row.

## Edit in one place

`js/content.js`: the house, the run's three cuts, the eight botanicals and their recipe parts, the gins, tour times,
places and price, and the ledger. Drawings in `js/engraving.js`; inks and type in `css/theme.css`; page copy in the
HTML.

## Quick start

```
python -m http.server 8080
```

then open http://localhost:8080. No build step; deploy the folder to any static host.

## Stack

Plain HTML, CSS and JavaScript on the Cardzo engine tokens and theme toggle. Motion 14.6.0 (UMD, `vendor/motion/`) for
reveals, the run and every scroll link; anime.js 4.5.0 (ESM, `vendor/anime/`) for engraving line drawing. Fonts: Ultra
(Apache License 2.0) and Old Standard TT (OFL), self-hosted in `fonts/`. No glows or gradients.

## Images

Two Pixabay demo photographs (see `IMAGES.md` and `NOTICE.md`); the rest is engraved in code.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files: `NOTICE.md`.

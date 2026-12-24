# The Lucky Spoon: a Retro diner template

A site for a roadside diner, printed like a late-1950s menu cover: cream paper, cherry red, seafoam, navy ink, butter
yellow and chrome grey, flat fills, a navy and cream checker used only as bands, a chunky upright script for the sign
and one-word accents, and a heavy rounded sans for everything else. Light ("day menu") and dark ("night shift")
themes. The Lucky Spoon is an invented sample diner; every name, price, address and number is sample content.

## Pages

- `index.html`: the roof sign over a counter with six stools, No. 01 the menu with tabs beside a guest check that
  fills as you tap, No. 02 the turning pie case, No. 03 three pill photos, No. 04 the hours table with an open-now
  line, No. 05 the Route 9 postcard, footer.
- `menu.html`: the whole menu on one card with Everything, Vegetarian and Under $8 filters (with an empty state) and
  the same guest check, remembered between the two pages on this device.
- `404.html`: an empty pie plate and a fork, with ways back to the counter and the menu.

## The signature

- **The roof sign** switches on letter by letter with a short flicker, then its marquee bulbs light round the panel
  and a calm chase keeps running (anime.js). The tag under it reads the visitor's clock against the hours: "OPEN NOW
  UNTIL 2:00" or "CLOSED, OPENS 6:00", including the after-midnight shift.
- **The guest check.** Tap any line on the menu and it is written onto a green order pad with a quantity, the sample
  tax and the total (Motion). "Send to the kitchen" is a sample: nothing is sent. Connect it to your ordering tool.
- **The pie case** turns to the next slice every few seconds (it pauses on hover and focus); previous and next buttons
  turn it by hand and "Add a slice" puts that pie on the check.
- Each counter stool spins when you touch it.

## Edit in one place

`js/content.js` holds the hours (and when the grill closes), the sample tax rate, every menu section and item (name,
description, price, vegetarian, small printed tag) and the six pies with their drawn colours. The menu, the check, the
pie case, the hours table, the sign tag and the menu page all read from it. Headlines and paragraphs live in the HTML,
one commented block per section. Colours and fonts: the top of `css/site.css`.

## Quick start

```
python -m http.server 8080
```

then open http://localhost:8080. No build step and no install; deploy the folder to any static host.

## Stack

Plain HTML, CSS and JavaScript on the Cardzo engine tokens (`engine/tokens/base.css`). Motion 14.6.0 (UMD,
`engine/vendor/motion/`) for UI motion: menu tabs, check lines and total, stool spins, entrances. anime.js 4.5.0
(ESM, `engine/vendor/anime/`) for sequences: the sign and its bulb chase, the pie case. Transform and opacity only,
wall-clock timing; with reduced motion the sign is simply on, the bulbs stand still and nothing loops. Fonts:
Leckerli One (script) and Rubik (text and headlines), OFL, self-hosted in `engine/fonts/`.

## Images

Three Pixabay demo photos (see `IMAGES.md` and `NOTICE.md`), no people. Everything else is drawn in SVG and CSS.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files: `NOTICE.md`.

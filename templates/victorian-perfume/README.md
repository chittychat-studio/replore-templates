# Pellow & Thorne: a Victorian perfume house template

A shop site for a small perfume house, set like a nineteenth-century perfumer's label and trade card: oxblood night,
antique gold line engraving and ivory card, a fat-face Didone (Rozha One) in capitals, Spectral for reading with its
true italic, Spectral SC for spaced small capitals, and one script word (Pinyon Script). Gold hairline double frames,
corner pieces, oval cartouches, roman-numeral section labels and italic captions under every image. Lamplight (dark,
the default) and daylight (ivory paper) themes. Pellow & Thorne is an invented sample house; every scent, price, date
and address is sample content.

## Pages

- `index.html`: hero (a framed trade card: masthead, the atomiser in its cartouche, the house scent's label), I the
  three scents on one shelf with hanging tags and size choice, II the pinned pyramid (top, heart, base), III the
  workroom plate, IV the discovery case (choose three of six vials), V notes from the ledger, VI book a sitting.
- `scent.html`: Night Rose, the house scent: sizes and price, how to wear it, the formula, the three scents side by side.
- `404.html`: "Not on the shelf", an engraved bottle that tips over.

## The signature: press the bulb

The hero flacon draws itself line by line, then its bulb is pressed once: the bulb squeezes and springs back, a cone of
stipple mist leaves the nozzle and fades, and the label card's top, heart and base notes arrive one after another
(anime.js timeline). Press the bulb, or the "Press the bulb" link, to do it again.

## Scroll-driven motion (Motion)

Every section reveals once with Motion's `inView` (rise 20 px and fade, 400 ms, children staggered 60 ms) and the
rules, corner pieces and shelf bottles draw themselves as they arrive. One scroll-linked behaviour per section with
`scroll()`: the hero trade card parts (masthead and label slide outward, the flacon sinks a little), the three bottles
rise off the shelf at different speeds, the pyramid pins while bergamot, rose and sandalwood engravings draw in turn
and a dial's hand runs through the hours, the workroom plate pushes in, the discovery case rises to meet the rack, the
ledger photograph drifts inside its oval and the appointment card settles square. Transform and opacity only (plus SVG
stroke drawing); no scroll-jacking; under reduced motion everything is drawn and placed at once and the pyramid shows
all three tiers.

## Working parts

- Size choice updates each price; "Add to bag" fills a bag dialog (kept in this browser with localStorage, wrapped in
  try/catch; checkout is not connected).
- Discovery case: choose exactly three vials, each drops into a slot; the case adds to the bag.
- Appointment card: the next six open days are worked out from today; a taken hour is struck through; name and email
  are checked; a stamped confirmation reads back the booking. It sends nothing: connect it in `js/site.js`.

## Edit in one place

`js/content.js`: the house, the three scents (notes, prices per size), the pyramid, the six vials, the case price, the
ledger, open days and hours, and the Night Rose page's wear guide and formula. Drawings live in `js/engraving.js`;
inks and type in `css/theme.css`; page copy in the HTML.

## Quick start

```
python -m http.server 8080
```

then open http://localhost:8080. No build step; deploy the folder to any static host.

## Stack

Plain HTML, CSS and JavaScript on the Cardzo engine tokens and theme toggle. Motion 14.6.0 (UMD, `vendor/motion/`) for
reveals, scroll links and small UI motion; anime.js 4.5.0 (ESM, `vendor/anime/`) for line drawing and the atomiser
timeline. Fonts: Rozha One, Spectral, Spectral SC and Pinyon Script, OFL, self-hosted in `fonts/`. No glows or gradients.

## Images

Four Pixabay demo photographs, graded (see `IMAGES.md` and `NOTICE.md`); the rest is drawn in code.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files: `NOTICE.md`.

# Noodle Riot: street-food truck template

A site for a food truck, street-food stall or pop-up kitchen. Graffiti in daylight: a whitewashed brick wall, a
stencil headline with chilli overspray, a flat drawing of the truck painted with a pink throw-up, wheatpasted menu
posters with price stickers, and black tarmac bands for the map and the bowl builder. Sample business: Noodle Riot,
a hand-pulled noodle truck that parks in a different street every day (invented; every name, street, price and
figure is sample content).

Style: Graffiti (family: Bold and expressive). Light and dark themes: the wall at lunchtime and the Friday night
market. Posters and stickers keep their paper and inks in both.

## Pages

- `index.html`: hero (stencil headline, the truck, today's sticker), 01 where is the truck (day tabs, drawn street
  map, today's open or closed line from the visitor's clock), 02 the menu (eight posters, heat marks, vegetarian
  marks, a sold-out stamp), 03 build a bowl (noodle, style, heat, toppings; the drawn bowl and the price update), 04
  how we pull (three steps), 05 book the truck (form with states), footer.
- `menu.html`: the full menu with heat, allergens and prices, filters (vegetarian, low heat, hot) and an empty state.
- `404.html`: "No truck here", an empty parking bay.

## Edit the content

- `js/content.js` holds what more than one page uses: the seven weekly pitches (name, street, hours, note and the
  position on the map), the bowl builder's options and prices, and the full menu. Edit there.
- Page copy lives in the HTML, one commented block per section. Search for "Noodle Riot" to change the name.
- The map is one SVG in `index.html`: streets are plain paths; the hidden `#nr-route` path is the road the truck
  follows. If you move a pitch, keep it on that path (the truck snaps to the nearest point).
- The truck drawing is one SVG in the hero; its colours are plain fills, so you can repaint it.
- Colours and fonts: `css/theme.css`. Images: `assets/img/` (see `IMAGES.md`).
- The booking form is a sample: it checks the fields, shows a thank-you state and sends nothing. Point its `action`
  at your form service and remove `data-sample-form`.

## Motion

- Signature, the truck drives to the pitch (anime.js 4.5.0, `js/street.js`): choose a day (tab, arrow keys or a pin)
  and the truck marker drives forward along the streets to that day's pitch, turning with the road. The first time
  the map comes into view it drives from the kitchen to today's pitch.
- Hero entrance (anime.js timeline): the stencil lines land, the truck rolls in with its wheels turning, settles on
  its springs, the hatch swings up, today's sticker is slapped on; steam keeps rising from the hatch.
- Menu posters are pasted onto the wall as they reach the screen (Motion 14.6.0 `inView`); steps reveal once
  (engine `reveal.js`); buttons and pills press in.
- `prefers-reduced-motion: reduce` or opening from disk: no motion; the truck sits at today's pitch.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) for the motion, or open `index.html` from disk
for a static view. Deploy the folder as is to any static host.

## Stack and credits

Plain HTML, CSS and scripts on the Cardzo engine (`engine/tokens/base.css`, `engine/motion/`). anime.js 4.5.0 and
Motion 14.6.0 (MIT), vendored in `engine/vendor/`. Fonts (OFL): Big Shoulders Stencil Display, Rubik, Schibsted
Grotesk, Sedgwick Ave Display. Photos: Pixabay demo content. Full list with SHA-256 in `NOTICE.md`. Template code:
MIT licence (`LICENSE`).

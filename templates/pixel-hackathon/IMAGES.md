# Images: Shipyard 48

Every image in this template is pixel art drawn in code. There are no photos, no Pixabay media and no third-party
art: the style lives on drawn sprites, and a photo would break the 8-bit world. Nothing here shows a real person,
place or brand.

| Slot | Where | Made with | How to change it |
| --- | --- | --- | --- |
| Hero harbour: sheds, SHED 4 sign, two cranes moving containers, moored boat, people, gulls, clouds, sun, moon, stars, water | `index.html` hero, `[data-harbour="hero"]` | canvas, `js/harbour.js` | Colours in `C` and `BOX`, sheds in `build()`, sign text in `drawShed()` (3 x 5 alphabet in `GLYPH`) |
| 48-hour clock window: the same harbour; sky, sun, moon and lights follow the chosen hour | `index.html` Stage 02 | canvas, `js/harbour.js` (`skyFor()` holds the sky for each hour) | Edit `skyFor()` |
| Track cartridges and console art: ferry, market stall, town hall, lighthouse | `index.html` Stage 03 | SVG from `js/pixels.js` | Edit the 16 x 16 maps |
| Inventory: laptop, charger, sleeping bag, water bottle, headphones, jumper, toothbrush, photo ID | `index.html` Stage 04 | SVG from `js/pixels.js` | Edit the 16 x 16 maps |
| Crane mark (header, footer, favicon) | every page, `assets/favicon.svg` | SVG from `js/pixels.js` | Edit the `crane` map |
| Shed 4 floor plan | `schedule.html` | SVG in `js/schedule.js` (`ROOMS`) | Edit the rooms list |
| Drifting ferry on waves | `404.html` | SVG sprite, CSS steps animation | `.lost__boat` in `css/site.css` |

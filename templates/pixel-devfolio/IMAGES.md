# Images: every slot

There are no image files. Every picture is pixel art drawn in code by `js/sprites.js` onto a small canvas, then
scaled up by CSS with `image-rendering: pixelated`, so it stays crisp at any size and weighs nothing.

| Slot | Where | Drawn by | Size (art pixels) |
| --- | --- | --- | --- |
| Hero desk scene (developer from behind, monitor of scrolling code, cat, plant, mug, night window) | `index.html`, `[data-desk]` | `drawDesk()` | 96 x 64 |
| Level select overworld (grass, path, trees, mountains, water, five flags, the walking hero) | `index.html`, `[data-map]` | `drawMap()` | 384 x 192 (48 x 24 tiles of 8) |
| Tidepool editor miniature | `case.html`, `[data-editor]` | `drawEditor()` | 160 x 96 |
| Game over scene | `404.html`, `[data-over]` | `drawOver()` | 64 x 32 |
| Favicon | `assets/favicon.svg` | hand-written SVG | 16 x 16 |

To change the art: colours live in `PAL` at the top of `js/sprites.js`; sprites are string maps (one character per
pixel, `.` is transparent). To show a real project screenshot instead, replace a canvas with an `<img>` of the same
aspect ratio and record its source here. Pixabay was not used: this style lives on drawn art.

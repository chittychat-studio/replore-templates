# Images: every slot

Lantern Hollow ships with no image files except `assets/favicon.svg`. Every picture is original
pixel art drawn in code by `js/sprites.js` onto small canvases and scaled up with crisp pixels:

| Slot | Drawn by | Size (art pixels) |
| --- | --- | --- |
| Hero scene: sky, far woods, near woods, ground and cottage (four parallax layers) | `PIX.heroLayers()` | 360 x 200 |
| Pip (two walk frames), Barnaby, Mallow, Old Sylvan, Elder Corvus | `PIX.sprite(name)`, rows in `S` | 10 to 16 px tall |
| Lantern flame, lamp posts | `PIX.sprite("flame")`, `lamp`, `lampLit` | 4 to 11 px |
| Snapshots: mill pond, kitchen, stone bridge, firefly glade | `PIX.shot(canvas, name)` | 160 x 90 |

To use real screenshots from your game, replace a `<canvas data-shot>` in `js/render.js` with an
`<img>` (PNG at an integer multiple of your game's resolution, with `image-rendering: pixelated`).
No Pixabay media: Pixel Art lives on drawn art, per the gallery rules.

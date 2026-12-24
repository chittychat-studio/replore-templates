# Images: Tidepool

No stock photos: glassmorphism needs something rich behind the glass, and here that is our own art.

| Slot | What it is | Source |
| --- | --- | --- |
| Page background | Soft colour fields (teal, mint, sea glass, sand) drifting slowly, with fine grain | CSS (`.fields` in `css/tidepool.css`), `assets/img/grain.png` (generated noise) |
| Hero, corner of the app card | A clear sea-glass pebble that rocks and tilts toward the pointer | three.js, `js/scene-pebble.js` |
| Pebble fallback | `assets/img/pebble-still.webp` (268 x 268, transparent), a still of the same scene | rendered from our scene |
| App card, flow diagram, donut chart, goal rings, switches | Product UI | HTML, CSS and inline SVG |
| Favicon | Pebble mark | `assets/favicon.svg` |

To use a photo behind the glass instead of the colour fields, put it in `assets/img/`, set it as the background of
`.fields`, and record its source here (for stock photos: the ID, the page and the author).

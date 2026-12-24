# Images: Glasshound

Photos and the video loop are demo content from Pixabay (Pixabay Content License), fetched through the official
API on 2026-10-24 and graded into the teal-black palette. No people, faces, readable signs or logos.

| File | What it is | Treatment | Pixabay ID | Author | Page |
| --- | --- | --- | --- | --- | --- |
| `assets/img/street-rain.webp` | Wet street at night with city lights | crop, desaturated, teal shadows (the game band) | 2592859 | StockSnap | https://pixabay.com/photos/bokeh-lights-wet-gutter-2592859/ |
| `assets/img/window-rain.webp` | Rain drops on a window, blurred lights | desaturated, teal (devlog post) | 1283073 | Pexels | https://pixabay.com/photos/window-glass-water-rain-raindrops-1283073/ |
| `assets/img/cranes-night.webp` | Harbour cranes | inverted and toned blue-black (devlog post) | 1650374 | NoName_13 | https://pixabay.com/photos/port-cranes-harbor-cranes-heaven-1650374/ |
| `assets/video/rain-loop.mp4` (+ `rain-poster.webp`) | Rain on a night road, reflections in puddles | 12 s, 960 x 540, H.264, no audio, 2.1 MB, desaturated toward teal; poster is a frame from the loop | 5277 | waiguobox | https://pixabay.com/videos/id-5277/ |

The video is muted, plays inline, has a poster, loads only when the visitor presses play (`preload="none"`) and
never autoplays, so reduced motion is respected.

Drawn or rendered by us: the chrome mask (three.js, `js/scene-mask.js`) and its still `assets/img/mask-still.webp`
(rendered from the scene), the HUD frame, hatch marks, barcode strips (decorative, not scannable),
`assets/favicon.svg`.

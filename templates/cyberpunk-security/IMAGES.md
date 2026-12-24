# Images: Nightjar

One video is demo content from Pixabay (Pixabay Content License), fetched through the official API on 2026-10-24.
Everything else is drawn in code. No faces, no logos, no readable signs. Replace the video with your own footage; keep
the file name or change the `src` in `index.html`.

| File | What it is | Used for | Pixabay ID | Author | Page |
| --- | --- | --- | --- | --- | --- |
| `assets/video/night-glass.mp4` | A night city seen through a rain-covered window (1280x620, 12 s loop, muted, about 1.4 MB). Cropped to remove a lit sign at the top, graded cool and dark | "03:12, one night" band, behind the minute-by-minute log | 16224 | Gam-Ol | https://pixabay.com/videos/id-16224/ |
| `assets/img/night-glass-poster.webp` | A still frame of the same clip | The video's poster, under reduced motion and before playback | 16224 | Gam-Ol | https://pixabay.com/videos/id-16224/ |

Made in code (our own art):
- The radar plate in the hero: `js/radar.js` (three.js). Range rings, ticks, a dot field, one tower per asset in
  `js/content.js` (`assets`), an amber sweep and the red open tower with its pulse ring. No model files.
- `assets/img/radar-still.webp`: a still frame of that scene, shown before WebGL starts and where WebGL is missing.
  Re-capture it if you change the assets (any screenshot of the canvas without the labels).
- The circuit diagram, corner brackets, barcode strips and scanline texture: inline SVG and CSS.
- The logo mark and `assets/favicon.svg`.

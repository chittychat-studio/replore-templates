# Images and video: every slot

Stillwater's light fields, breathing rings, the evening log on a phone and the favicon are drawn in CSS and SVG (no image files).
The photographs and the one video loop are **Pixabay demo media** (Pixabay Content License, free for
commercial use). Replace them with your own before you publish: put the file in `assets/` and change
the path in `content.js`. Keep `alt` describing what the picture shows.

| Slot | Where in content.js | File | Size | Source |
| --- | --- | --- | --- | --- |
| Hero video (under the breathing ring) | `hero.media` | `assets/aurora-loop.mp4` | 1280 x 720, 6 s, 0.86 MB | Pixabay video ID 218646, https://pixabay.com/videos/id-218646/, by BlenderTimer |
| Hero video poster | `hero.media.poster` | `assets/aurora-loop-poster.webp` | 1280 x 720 | Pixabay video ID 218646 (its thumbnail), by BlenderTimer |
| 01 Sleep landscapes | `modes.items[0].image` | `assets/river-aurora.webp` | 1200 x 1000 | Pixabay ID 10491028, https://pixabay.com/photos/aurora-borealis-nature-10491028/, by suju-foto |
| 02 Quiet focus | `modes.items[1].image` | `assets/dawn-lake.webp` | 1200 x 1000 | Pixabay ID 9531906, https://pixabay.com/photos/sunrise-dawn-morning-mood-9531906/, by ChiemSeherin |
| 03 Breath journeys | `modes.items[2].image` | `assets/sleep-mountains.webp` | 1200 x 1000 | Pixabay ID 6862969, https://pixabay.com/photos/northern-lights-norway-nature-6862969/, by Photo-View |
| Sessions header | `sessions.image` | `assets/lake-night.webp` | 1280 x 640 | Pixabay ID 7677986, https://pixabay.com/photos/northern-lights-aurora-night-7677986/, by suju-foto |

Grading: each photo is cropped to its slot, saturation lowered slightly and tinted 6 to 12% toward
the night blue (#0A0F24) or sea teal, so the photos sit inside the palette in both themes.

The video is muted, plays inline, loops and has a poster. It sits in the first screen, so it loads
metadata only; it plays only while on screen and never under reduced motion (the poster shows).

Art direction for replacements: night landscapes, open sky, water, snow, forest edges. No people,
no faces, no logos. Cool and quiet, never saturated neon.

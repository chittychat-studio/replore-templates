# Images and video: every slot

The light fields, the arches, the blend vessel and the favicon are drawn in CSS and SVG (no image files). The photos and
the one film are **Pixabay demo media** (Pixabay Content License, free for commercial use), fetched through the
official API, cropped and given a light warm grade. Replace them with your own before you publish: put the file in
`assets/`, then change the path in the HTML or in `js/content.js`. Keep `alt` describing what the picture shows.

| Slot | Where | File | Size | Source |
| --- | --- | --- | --- | --- |
| Hero arch, left (honey light) | `index.html` hero; also Golden Body Oil on the shelf | `assets/arch-honey.webp` | 640 x 900 | Pixabay ID 9973091, https://pixabay.com/photos/skincare-haircare-organic-9973091/, by u_04ck14ce7f |
| Hero arch, centre (sage light) | `index.html` hero | `assets/arch-sage.webp` | 640 x 960 | Pixabay ID 1755310, https://pixabay.com/photos/rod-pharmacy-glass-bottle-1755310/, by Mareefe |
| Hero arch, right (sky light) | `index.html` hero | `assets/arch-sky.webp` | 640 x 900 | Pixabay ID 838237, https://pixabay.com/photos/still-life-glass-flower-bottles-838237/, by domeckopol |
| Ingredient index photo | `index.html` #index | `assets/ingredients.webp` | 1200 x 800 | Pixabay ID 4065187, https://pixabay.com/photos/essential-oil-spa-cosmetology-4065187/, by Mareefe |
| Shelf: Morning Drops | `js/content.js` | `assets/drops-morning.webp` | 720 x 900 | Pixabay ID 4065187 (same photo, other crop) |
| Shelf: Evening Tonic; product page main | `js/content.js`, `product.html` | `assets/tonic-evening.webp` | 720 x 900 | Pixabay ID 2385072, https://pixabay.com/photos/essential-oils-bottle-glass-2385072/, by monicore |
| Shelf: Geranium Soak | `js/content.js` | `assets/soak-rose.webp` | 720 x 900 | Pixabay ID 4676614, https://pixabay.com/photos/bath-salt-spa-bath-beauty-body-4676614/, by omameIS |
| Shelf: Mineral Soak | `js/content.js` | `assets/soak-mineral.webp` | 720 x 900 | Pixabay ID 1884166, https://pixabay.com/photos/salt-spa-wellness-wood-1884166/, by andreas160578 |
| Product page, second photo | `product.html` | `assets/tonic-detail.webp` | 900 x 1100 | Pixabay ID 1755310 (same photo, other crop) |
| Journal photo | `index.html` #journal | `assets/journal-chamomile.webp` | 1200 x 800 | Pixabay ID 3054797, https://pixabay.com/photos/fantasy-illusion-flower-3054797/, by 512893 |
| Ritual film (full bleed) | `index.html` #ritual | `assets/steam.mp4` | 960 x 540, 10 s, 1.4 MB | Pixabay video ID 2344, https://pixabay.com/videos/id-2344/, by Life-Of-Vids |
| Ritual film poster | same | `assets/steam-poster.webp` | 960 x 540 | Pixabay video ID 2344 (frame) |

The film is muted, plays inline, loops, has a poster and loads nothing until it is near the screen
(`preload="none"`); it plays only while on screen and never under reduced motion.

Art direction for replacements: still lifes of amber glass, dried flowers, salts and steam on plain pale grounds. No
people, no faces, no logos or printed labels.

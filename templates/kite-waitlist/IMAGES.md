# Images

Kite ships with one photograph (demo content from Pixabay, beside the tester quote). Every
other picture is drawn in code in the page's own palette and type, so it changes with light and
dark and with any palette you pick. The table lists every image slot, what fills it now, and what
you might put there instead.

| Slot | Where it is set | Aspect, size | What is there now | Replace with |
| --- | --- | --- | --- | --- |
| Hero 3D line | `hero.sceneWord` in `content.js`; scene in `js/scene-line.js` | 16:10, word anchored bottom left | Your product name in points, filled to the share of first-wave places taken | Keep it; change the word |
| Hero still (fallback) | `lineStill()` in `js/site.js` | Same as the scene | The same word in SVG dots: ink up to the fill line, faint (25%) after it, loose waiting dots downwind | Optional: a WebP capture of your own scene, as an `<img class="scene__fallback">` (see below) |
| Product fragment | `preview` in `content.js`; markup in `tripCard()` in `js/site.js` | Fluid, about 4:5 | A shared trip itinerary built in HTML and CSS | A fragment of your own product built the same way, or a screenshot cropped to about 4:5 |
| Traveller avatars | `tripCard()` in `js/site.js` | 1:1, 36 px | Initials in flat palette circles | Keep initials; photos read as stock here |
| Proof stack under the hero form | `hero.proofInitials` in `content.js` | 1:1, 30 px | Initials in flat palette circles | Keep initials |
| Feature cards (the deck) | `features[].ui` in `content.js`; markup in `featureUI()` in `js/site.js` | 4:5 card | A boarding pass, the travellers, a change note and the exports, built in HTML and CSS | Fragments of your own product built the same way |
| Quote photo | `quote.photo`, `quote.photoSmall` in `content.js` | 4:5, 640 x 800 and 400 x 500 WebP | Pixabay 1822133 (travellers in silhouette in a terminal, by ClickerHappy, https://pixabay.com/photos/airport-terminal-man-travel-1822133/), cropped to leave out aircraft liveries and graded to the cobalt palette. Demo content | Your own photo, same crop and grade; or set `quote.photo` to `""` to drop it |
| 404 still | `viewNotFound()` in `js/site.js` | Same as the scene | "404" drawn in dots, less than half filled | Keep it |
| Favicon | `assets/favicon.svg` | 1:1, 64 x 64 | The kite mark on navy | Your mark |
| Header mark | `I.mark` in `js/site.js` | 28 x 32 | A two-tone kite with a three-dot tail | Your logo as inline SVG using `var(--ink)` and `var(--accent)` |
| Social share card | not included | 1200 x 630 PNG | None | A card with your name and promise; add `<meta property="og:image" content="https://your-site/social-card.png">` to each page |

## Capturing a still of the live scene

The drawn still already matches any word you set, so this is optional.

1. Serve the folder (`python -m http.server 8000`) and open `http://localhost:8000/index.html?capture`.
2. Wait for the word to fill, then in the browser console run
   `copy(window.kiteScenes[0].snapshot("image/webp", 0.86))` and save the data URL as
   `assets/line.webp` (or follow `engine/three/tools/render-fallback.md`).
3. In `sceneFigure()` in `js/site.js`, replace the `lineStill(...)` call with
   `'<img class="scene__fallback" src="assets/line.webp" alt="" width="1600" height="1000">'`.
   A capture holds one theme's colours; the drawn still follows both.

## Replacing the quote photo

Pick a photo with no recognisable faces and no logos (aircraft tails and shop signs count).
Crop it to 4:5, then grade it to your palette so it sits in the page rather than on it. Kite's
grade maps the picture's brightness from `--ink` (#0B1430) through a cobalt (#2F5FE0) to a pale
blue (#EEF2FF). Export WebP at 640 x 800 and 400 x 500, under about 60 KB each.

## Photo ideas, if you add a section of your own

Search Pixabay (check each licence) for: "airport window", "train platform", "old town street
evening", "packing suitcase overhead". One treatment for all: same light, same crop, same grade,
no faces looking at the camera.

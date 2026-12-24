# Images and video: every slot

Drawn in code (no image files): every record sleeve (twelve SVG patterns from `js/records.js`), the records and their
labels, the turntable, the hero sleeve with its sunburst, the rotating sticker, the zigzag ornaments, the 404 record
and the favicon. The photos and the one video loop are **Pixabay demo media** (Pixabay Content License, free for
commercial use), fetched through the official API. Replace them with your own before you publish: put the file in
`assets/` and change the path in the HTML. Keep `alt` describing what the picture shows.

| Slot | Where | File | Size | Source |
| --- | --- | --- | --- | --- |
| Booths video (arched frame) | `index.html`, `.booths__media` | `assets/booth-loop.mp4` | 960 x 540, 8 s, 0.1 MB | Pixabay video ID 38389, https://pixabay.com/videos/id-38389/, by Matthias_Groeneveld |
| Booths video poster | same | `assets/booth-loop-poster.webp` | 960 x 540 | Pixabay video ID 38389 (first frame) |
| Sell us your records | `index.html`, `.sell__photo` | `assets/digging.webp` | 1400 x 1000 | Pixabay ID 2616886, https://pixabay.com/photos/records-albums-music-store-hands-2616886/, by StockSnap |
| Saturday sets | `index.html`, `.sets__photo` | `assets/deck.webp` | 1400 x 1000 | Pixabay ID 4808792, https://pixabay.com/photos/vinyl-plate-vinyl-record-record-4808792/, by Bru-nO |
| Crates page header | `crates.html`, `.page-head img` | `assets/shop-aisle.webp` | 1600 x 700 | Pixabay ID 9180482, https://pixabay.com/photos/record-shop-vinyl-records-music-9180482/, by niro9 |

Grading: cropped to the slot, saturation lowered to 0.85 to 0.9 and tinted 8% toward a warm brown so the photos sit
with the cream, teal, tomato and mustard palette.

The video is muted, plays inline, loops, has a poster and `preload="none"`; it plays only while on screen and never
under reduced motion (the poster shows).

Art direction for replacements: crates, hands flipping records, decks and labels, warm light. No faces, no readable
album covers, no logos.

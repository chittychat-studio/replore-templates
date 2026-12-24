# Images: every slot

Gloss Lab's products (gloss tubes, mist bottles, balm pots), the liquid chrome blob, the wireframe
globe, sparkles, the holographic club card, the poster grid and the favicon are all drawn in CSS and
SVG, so every product recolours from its `hex` in `content.js`. Two photographs are **Pixabay demo
media** (Pixabay Content License, free for commercial use). Replace them with your own before you
publish: put the file in `assets/` and change the path in `content.js` or `js/render.js`.

| Slot | Where | File | Size | Source |
| --- | --- | --- | --- | --- |
| Formula close-up | `content.js` `formula.image` | `assets/gloss-texture.webp` | 1000 x 1000 | Pixabay ID 998256, https://pixabay.com/photos/foam-bubbles-vesicles-waterdrop-998256/, by cocoparisienne |
| Shop header | `js/render.js` `shopPage()` | `assets/swatches.webp` | 1200 x 800 | Pixabay ID 1097141, https://pixabay.com/photos/lipstick-cosmetics-lip-gloss-lips-1097141/, by Lisy_ |

Grading: cropped to the slot and tinted 5 to 10% toward candy pink (#FFC4E1).

Product photos: if you have real product shots, use cut-outs (transparent WebP) in place of the drawn
products inside `.card__stage`; keep them on the pastel card colours. No faces, no other brands' logos.

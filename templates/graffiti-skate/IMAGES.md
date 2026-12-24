# Images: Kerb

Photos are demo content from Pixabay (Pixabay Content License), fetched through the official API on 2026-10-24 and
graded into the style (halftone screens in the palette's inks, toned textures). No people, faces or logos.

| File | What it is | Treatment | Pixabay ID | Author | Page |
| --- | --- | --- | --- | --- | --- |
| `assets/img/park-lime.webp` | Empty concrete skatepark | black halftone on lime (hero disc) | 923102 | StockSnap | https://pixabay.com/photos/skatepark-concrete-pavement-ramps-923102/ |
| `assets/img/halfpipe-ht.webp` | Half pipe after rain | black halftone on chalk (lookbook) | 1839989 | Pexels | https://pixabay.com/photos/cloudy-dark-half-pipe-reflection-1839989/ |
| `assets/img/cans-orange.webp` | Spray paint cans | black halftone on orange (404) | 3349588 | suju-foto | https://pixabay.com/photos/spray-cans-colour-paint-cans-3349588/ |
| `assets/img/brick.webp` | White painted brick wall | toned grey (tag wall) | 2068283 | Daria-Yakovleva | https://pixabay.com/photos/texture-brick-wall-white-paint-2068283/ |
| `assets/img/concrete-dark.webp`, `assets/img/concrete-light.webp` | Rough wall texture | toned to asphalt and chalk (section grounds) | 1850424 | Pexels | https://pixabay.com/photos/abstract-wall-backdrop-background-1850424/ |

Drawn in code (our own art): every product (decks, wheels, tees, hoods: inline SVG in the HTML), the hero deck,
the spray stroke and drips, stickers, tape, the spot maps, the sample tag sprayed on the wall (`js/tagwall.js`),
`assets/favicon.svg`. To show real product photos, replace the `<svg>` inside each `.product__art` with an `<img>`.

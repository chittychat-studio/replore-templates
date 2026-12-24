# Notices: Mend (nonprofit template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, `assets/favicon.svg`) and the
Cardzo engine files it uses (`engine/tokens/base.css`, `engine/motion/motion.css`) are original work for Cardzo, released
under the MIT licence (`LICENSE`). The third-party files below keep their own licences, which the
MIT licence does not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

anime.js runs the mend (the load sequence: halves, tape, the stitch drawing itself, the ticket's swing) and the 404's
re-sewn digits. Motion runs everything scroll-driven (inView arrivals and scroll-linked parallax, the stitch route and
needle) plus the tag swing and the verdict stamp. No three.js in this template.

## Fonts (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Gloock 400, Copyright 2022 The Gloock Project Authors | `assets/fonts/gloock-latin-400-normal.woff2` | @fontsource/gloock 5.3.0 | 9389ada8d35754635432c5565f03e8e3ce0f37f529207356426d1d9983b1bc29 |
| Courier Prime 400, Copyright 2015 The Courier Prime Project Authors | `assets/fonts/courier-prime-latin-400-normal.woff2` | @fontsource/courier-prime 5.3.0 | f09844e1f4fe9e67df2cc77474519e68756d559b4648278b9dd4f03c8ac9c31f |
| Courier Prime 700 | `assets/fonts/courier-prime-latin-700-normal.woff2` | @fontsource/courier-prime 5.3.0 | 5c7ae1cc9aae183453565c836b74a1b988f5f2e52b65098decb909b3930957ec |
| Public Sans (variable: wght), Copyright 2015 The Public Sans Project Authors | `assets/fonts/public-sans-latin-wght-normal.woff2` | @fontsource-variable/public-sans 5.3.0 (via the Cardzo engine) | 5ed4d31c988e73b258894244f209069ebe77dc7e564861954b21198b6de90d68 |

Licence texts sit next to each font (`assets/fonts/LICENSE-*.txt`). The OFL lets you embed and bundle the fonts with
sites you sell; you may not sell the font files on their own.

## Photos (Pixabay Content License)

Eight photos from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API, then
cropped and graded. Free for commercial use; do not sell them unaltered or as stock. They are demo content. Photo IDs:
8314814, 2584166, 2504722, 1283863, 4333412, 2617854, 1838324, 864983. Authors and pages are in `IMAGES.md`.

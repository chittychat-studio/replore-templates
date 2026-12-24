# Notices: Arch (urban gym template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, `assets/favicon.svg`) and the
Cardzo engine files it uses (`engine/tokens/base.css`, `engine/motion/`) are original work for Cardzo, released under the
MIT licence (`LICENSE`). The third-party files below keep their own licences, which the MIT licence
does not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

anime.js runs the spray pass on load (the mask stroke, the poster, stickers and drips). Motion runs the bar loader's
plates and counting numbers and the membership price change. The scroll arrivals use the engine's own `reveal.js`.
No three.js in this template.

## Fonts (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Big Shoulders Stencil Display (variable: wght) | `assets/fonts/big-shoulders-stencil-display-latin-wght-normal.woff2` | @fontsource-variable/big-shoulders-stencil-display 5.3.0 | 0af62ad276479dff6f51769c9e6fedfc8ef933415b39515c442c2ce4afb40798 |
| Rubik Spray Paint, Copyright 2020 The Rubik Filtered Project Authors | `assets/fonts/rubik-spray-paint-latin-400-normal.woff2` | @fontsource/rubik-spray-paint 5.3.0 | 95618dc0a362160126211c88bd0391851c47b64816f8a340609dcbefba19d50b |
| Barlow 400, Copyright 2017 The Barlow Project Authors | `assets/fonts/barlow-latin-400-normal.woff2` | @fontsource/barlow 5.3.0 | b0a8ad37ac45f5fb22ced461576db72e44e295107aad7a9c8a7a4bad728fd03b |
| Barlow 600 | `assets/fonts/barlow-latin-600-normal.woff2` | @fontsource/barlow 5.3.0 | 4b52ddd4836b592df0e4832b8286956883cdc651b015126bdd18f184b7f90cc3 |
| Barlow 800 | `assets/fonts/barlow-latin-800-normal.woff2` | @fontsource/barlow 5.3.0 | 231d487a993e28bc5567c2be8da48acd8e0a209891c11448491eab45db0f8d7c |

Fonts were downloaded from the packages' published files on 2026-10-24 and are served from this folder; nothing
loads from a CDN at runtime. Licence texts sit next to each font (`assets/fonts/LICENSE-*.txt`). The OFL lets you
embed and bundle the fonts with sites you sell; you may not sell the font files on their own.

## Photos (Pixabay Content License)

Six photos from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API, then
graded, halftoned or toned. Free for commercial use; do not sell them unaltered or as stock. They are demo content.
IDs: 6995813, 299537, 3746910, 8246972, 1331470, 2068283. Authors and pages are in `IMAGES.md`.

# Notices: Cut-up (indie band template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, `assets/favicon.svg`) and the
Cardzo engine files it uses (`engine/tokens/base.css`, `engine/motion/`) are original work for Cardzo, released under the
MIT licence (`LICENSE`). The third-party files below keep their own licences, which the MIT licence
does not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

anime.js runs the cut-up load sequence and draws the pen arrow; Motion runs the re-cut of the sleeve and the live clip's
in-view play and pause. The scroll arrivals use the engine's own `reveal.js` (IntersectionObserver and CSS). No three.js in this template.

## Fonts (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Archivo (variable: wght, wdth), Copyright 2020 The Archivo Project Authors | `assets/fonts/archivo-latin-standard-normal.woff2` | @fontsource-variable/archivo 5.3.0 (via the Cardzo engine) | e3a28eade21a900c7155a247757f4b2834c07bb7ef07ad7efa55cebaac1e8f5e |
| Instrument Serif Italic, Copyright 2022 The Instrument Serif Project Authors | `assets/fonts/instrument-serif-latin-400-italic.woff2` | google/fonts `instrumentserif/InstrumentSerif-Italic.ttf`, converted (via the Cardzo engine) | 6410b783487672c80f8e7fd32c36795b355704e714a783db6b3fe9dbd4d41f8b |

Licence texts sit next to each font (`assets/fonts/LICENSE-*.txt`). The OFL lets you embed and bundle the fonts with
sites you sell; you may not sell the font files on their own.

## Photos and video (Pixabay Content License)

Fourteen photos and one video from Pixabay (https://pixabay.com/service/license-summary/), fetched through the
official API, then cropped and graded. Free for commercial use; do not sell them unaltered or as stock. They are
demo content. Photo IDs: 5549537, 4997824, 4052911, 7349206, 7218809, 6093017, 1839000, 7622920, 4564714, 894524,
2716881, 2941753, 4333412, 1285165. Video ID: 11720 (also the poster frame). Authors and pages are in `IMAGES.md`.

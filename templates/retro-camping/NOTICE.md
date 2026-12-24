# Notices: Trailhead (camping brand template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, `assets/favicon.svg`) and the
Cardzo engine files it uses (`engine/tokens/base.css`, `engine/motion/motion.css`) are original work for Cardzo, released
under the MIT licence (`LICENSE`). The third-party files below keep their own licences, which the
MIT licence does not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

anime.js prints the poster on load (sun, mountain bands, stripe drawing, stamp). Motion runs everything scroll-driven
(golden hour, parallax, arrivals) and the small UI bounces. No three.js in this template.

## Fonts (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Rammetto One, Copyright 2011 The Rammetto Project Authors, Reserved Font Name "Rammetto" | `assets/fonts/rammetto-one-latin-400-normal.woff2` | @fontsource/rammetto-one 5.2.5 | 9420ea999f4efa11bea285589689612389638efb03b4fb20def549a51062f2ed |
| Red Hat Display (variable: wght), Copyright 2021 The Red Hat Project Authors | `assets/fonts/red-hat-display-latin-wght-normal.woff2` | @fontsource-variable/red-hat-display 5.3.0 (via the Cardzo engine) | 0b6ca4651b265c1d350e587147b5c11ee6273b1962a5c7c09f485eaf809991ad |
| Red Hat Text (variable: wght), Copyright 2021 The Red Hat Project Authors | `assets/fonts/red-hat-text-latin-wght-normal.woff2` | @fontsource-variable/red-hat-text 5.3.0 (via the Cardzo engine) | cc60ac2ab48f6872da02d2dfebd49a01b673941a889b297af84536de97c08794 |

Licence texts sit next to each font (`assets/fonts/LICENSE-*.txt`). The OFL lets you embed and bundle the fonts with
sites you sell; you may not sell the font files on their own.

## Photos (Pixabay Content License)

Four photos from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API, then
cropped and graded (one used twice at two crops). Free for commercial use; do not sell them unaltered or as stock.
They are demo content. Photo IDs: 1490599, 10238586, 6668414, 1687872. Authors and pages are in `IMAGES.md`.

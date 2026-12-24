# Notices: Shutter (hip-hop artist template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, `assets/favicon.svg`) and the
Cardzo engine file it uses (`engine/tokens/base.css`) are original work for Cardzo, released under the MIT
licence (`LICENSE`). The third-party files below keep their own licences, which the MIT licence does
not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

anime.js runs the shutter sequence and draws the drips; Motion pastes up the tour posters and runs the scroll
arrivals. The beat previews use the browser's own Web Audio API (no library, no audio files). No three.js.

## Fonts (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Dela Gothic One, Copyright 2020 The Dela Gothic Project Authors | `assets/fonts/dela-gothic-one-latin-400-normal.woff2` | @fontsource/dela-gothic-one 5.3.0 | 00ffa61fea9edb126e8e4fd3cf2b46e96ad158a0c1078b3cd22a3f6964993a88 |
| Space Grotesk, Copyright 2020 The Space Grotesk Project Authors | `assets/fonts/space-grotesk-latin-wght-normal.woff2` | @fontsource-variable/space-grotesk 5.3.0 | 0640890476fc1198ab4de571fb658de443c4d85b66466ec09534a8737ab1ce9d |
| Rubik Spray Paint, Copyright 2020 The Rubik Filtered Project Authors | `assets/fonts/rubik-spray-paint-latin-400-normal.woff2` | @fontsource/rubik-spray-paint 5.3.0 | 95618dc0a362160126211c88bd0391851c47b64816f8a340609dcbefba19d50b |

Licence texts: `assets/fonts/LICENSE-*.txt`. The OFL lets you embed and bundle the fonts with sites you sell; you may
not sell the font files on their own.

## Photos and video (Pixabay Content License)

Four photos and one video from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official
API and graded. Free for commercial use; do not sell them unaltered or as stock. IDs: 4544152, 698688, 1263266,
2732756 (photos), 5277 (video). Authors and pages are listed in `IMAGES.md`.

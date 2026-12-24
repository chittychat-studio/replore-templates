# Notices: Daylight (launch page template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, `assets/favicon.svg`) and the
Cardzo engine files it uses (`engine/tokens/base.css`, `engine/motion/motion.css`) are original work for Cardzo, released
under the MIT licence (`LICENSE`). The third-party files below keep their own licences, which the
MIT licence does not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

anime.js runs the lamp switching on (arm drawing, head, LED strip, cone and pool). Motion runs everything
scroll-driven: the pinned day section, the launch bar, the arrivals and parallax. The colour maths (black-body colour
from kelvin) is Tanner Helland's published curve fit, reimplemented in `js/content.js`. No three.js in this template.

## Fonts (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Fraunces (variable: opsz, wght), Copyright 2018 The Fraunces Project Authors | `assets/fonts/fraunces-latin-opsz-normal.woff2` | @fontsource-variable/fraunces 5.3.0 (via the Cardzo engine) | 7234ed860a9cc83045413c4faee63c960a8f2d1917adcf728119307d56e0d783 |
| Albert Sans (variable: wght), Copyright 2021 The Albert Sans Project Authors | `assets/fonts/albert-sans-latin-wght-normal.woff2` | @fontsource-variable/albert-sans 5.3.0 (via the Cardzo engine) | 691dbbb5a5666ea8cc1108ee87ffc14c96e1521d3e181d724b57030d574d9585 |
| Atkinson Hyperlegible Mono (variable: wght), Copyright 2020 Braille Institute of America | `assets/fonts/atkinson-hyperlegible-mono-latin-wght-normal.woff2` | @fontsource-variable/atkinson-hyperlegible-mono 5.3.0 (via the Cardzo engine) | af9e04337286f9cbbfdb66da9dbe84ddd5f0678e43591e8b82237dcf67af1e6b |

Licence texts sit next to each font (`assets/fonts/LICENSE-*.txt`). The OFL lets you embed and bundle the fonts with
sites you sell; you may not sell the font files on their own.

## Photos (Pixabay Content License)

Three photos from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API, then
cropped and graded. Free for commercial use; do not sell them unaltered or as stock. They are demo content. Photo IDs:
1838776, 3273480, 1869820. Authors and pages are in `IMAGES.md`.

# Notices: Fairweather (weather app template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, including the canvas rain in
`js/rain.js`, the drawn radar map and `assets/favicon.svg`) and the Cardzo engine file it uses
(`engine/tokens/base.css`) are original work for Cardzo, released under the MIT licence (`LICENSE`). The
third-party files below keep their own licences, which the MIT licence does not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

anime.js runs the next-hour time-lapse and grows the minute bars; Motion runs the scroll arrivals (`inView`). The rain
on the window is plain canvas 2D code. No three.js in this template.

## Fonts (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Outfit, Copyright 2021 The Outfit Project Authors | `assets/fonts/outfit-latin-wght-normal.woff2` | @fontsource-variable/outfit 5.3.0 | 6c18d579fd87c3776be068b762cbc83fde3acb543d49eabd3ade842eb987e887 |

Licence text: `assets/fonts/LICENSE-outfit.txt`. The OFL lets you embed and bundle the font with sites you sell; you
may not sell the font file on its own.

## Photos (Pixabay Content License)

Two photos from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API and
graded (the night sky is our own grade of the day photo). Free for commercial use; do not sell them unaltered or as
stock. IDs: 2329680, 1670219. Authors and pages are listed in `IMAGES.md`.

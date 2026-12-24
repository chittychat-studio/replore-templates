# Notices: Paste-up (collage artist portfolio template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, `assets/favicon.svg`) and the
Cardzo engine files it uses (`engine/tokens/`, `engine/motion/`) are original work for Cardzo, released under the MIT
licence (`LICENSE`). The third-party files below keep their own licences, which the MIT licence does
not restrict. The engine's full notice is in `engine/NOTICE.md`.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

Motion is used for the scroll arrivals (`inView`), anime.js for the paste-up sequence and the drawn process line.
No three.js in this template (it was left out of `engine/` to keep the download small).

## Fonts (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| DM Serif Display, Copyright 2014 The DM Serif Display Project Authors | `assets/fonts/dm-serif-display-latin-400-normal.woff2` | @fontsource/dm-serif-display 5.3.0 | fdf61e20fd2c0108e0ea28da4daca0035205b4b7fc031a3974b865b704de160a |
| DM Serif Display (italic) | `assets/fonts/dm-serif-display-latin-400-italic.woff2` | @fontsource/dm-serif-display 5.3.0 | ed8b291611e32fa2d2900488dd48fc95faf0957b2ef7ddf1527e8d21dd9cf2df |
| Archivo (width and weight axes), Copyright 2019 The Archivo Project Authors | `engine/fonts/archivo-latin-standard-normal.woff2` | @fontsource-variable/archivo 5.3.0 | e3a28eade21a900c7155a247757f4b2834c07bb7ef07ad7efa55cebaac1e8f5e |

Licence texts: `assets/fonts/LICENSE-dm-serif-display.txt`, `engine/fonts/LICENSE-archivo.txt`. The OFL lets you
embed and bundle the fonts with sites you sell; you may not sell the font files on their own. Captions use the
visitor's system monospace (no font file shipped).

## Photos (Pixabay Content License)

Nine photos from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API and
graded into the collage: halftone screens in the palette's inks, crops, warmer colour. Free for commercial use; do
not sell them unaltered or as stock. IDs: 3109294, 1337565, 2946959, 2372461, 8032713, 3155438, 7030773, 6343027,
8319391. Each one's author and page is listed in `IMAGES.md`.

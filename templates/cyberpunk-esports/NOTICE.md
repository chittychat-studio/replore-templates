# Notices: Null Vector (esports team template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, including the replay map, the
crosshair drawings, the bracket, the jersey and `assets/favicon.svg`) and the Cardzo engine files it uses
(`engine/tokens/base.css`, `engine/motion/`) are original work for Cardzo, released under the MIT licence 
(`LICENSE`). The third-party files below keep their own licences, which the MIT licence does not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

anime.js runs the wordmark arrival, the replay's round clock, the bracket path and the 404 reconnect bar. Motion
runs the section reveals (`inView`) and the scroll-linked hero, jersey and footer motion (`scroll`).

## Fonts (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Tektur (variable, width and weight), Copyright 2023 The Tektur Project Authors | `assets/fonts/tektur-latin-wdth-normal.woff2` | @fontsource-variable/tektur 5.3.0 | 19d3beb395906c32f206c82d01580e993d257a8872277e254b97c6ca96a64dc1 |
| Onest, Copyright 2023 The Onest Project Authors | `assets/fonts/onest-latin-wght-normal.woff2` | @fontsource-variable/onest (via the Cardzo engine) | cf35ff240dfba61f866d891c661674a630ac036cb5026270cde301c4204beafb |
| Geist Mono 400, Copyright 2024 The Geist Project Authors | `assets/fonts/geist-mono-latin-400-normal.woff2` | @fontsource/geist-mono 5.3.0 | 3f98383b122fe015a48536cd4a1cda855a201718923ffe74931a01597107b9b5 |
| Geist Mono 500 | `assets/fonts/geist-mono-latin-500-normal.woff2` | @fontsource/geist-mono 5.3.0 | 72971bd4908d3984fa1b1426bb363730e4957e16a0f58bfbca76993095715488 |

Licence texts: `assets/fonts/LICENSE-*.txt`. The OFL lets you embed and bundle the fonts with sites you sell; you may
not sell the font files on their own.

## Video (Pixabay Content License)

One video from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API, re-encoded
without sound at 1280 wide (`assets/video/stage.mp4`, SHA-256
54c5c8ccced0f9783d0995acb23516980196c7521999ef6194a041455a60aa4e) with a still poster. ID 899. Free for commercial use;
do not sell it unaltered or as stock. Details in `IMAGES.md`. It is demo content: swap it for your own stage footage.

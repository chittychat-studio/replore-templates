# Notices: Nightjar (security product template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, including the 3D radar plate in
`js/radar.js`, `assets/favicon.svg` and `assets/img/radar-still.webp`, a still frame of that scene) and the Cardzo
engine files it uses (`engine/tokens/base.css`, `engine/motion/motion.css`, `engine/motion/reveal.js`,
`engine/motion/env.js`) are original work for Cardzo, released under the MIT licence (`LICENSE`). The
third-party files below keep their own licences, which the MIT licence does not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/three/vendor/three/three.module.js` | three 0.186.1 | MIT, `engine/three/vendor/three/LICENSE` | https://www.npmjs.com/package/three | 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea |
| `engine/three/vendor/three/three.core.js` | three 0.186.1 | MIT, `engine/three/vendor/three/LICENSE` | https://www.npmjs.com/package/three | 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6 |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

three.js renders the radar plate; anime.js runs the load sequence, the alert card, the circuit trace and the strike
lines; Motion's `inView` decides when the video plays and when the circuit and strike lines start. All vendored,
never loaded from a CDN.

## Fonts (SIL Open Font License 1.1)

| Family | File | Source | SHA-256 |
| --- | --- | --- | --- |
| Tomorrow 400, Copyright 2018 The Tomorrow Project Authors | `assets/fonts/tomorrow-latin-400-normal.woff2` | @fontsource/tomorrow 5.2.5 | 4ba852d7b4a7e4260c051ddd0eba9883a44468e6614cf40b5b12a08c6b249bb6 |
| Tomorrow 500 | `assets/fonts/tomorrow-latin-500-normal.woff2` | @fontsource/tomorrow 5.2.5 | e0cdfc24d156fa763bc02d8bf4bf2867c8ba31f9292f7da0fbfd496c9704e6f7 |
| Tomorrow 700 | `assets/fonts/tomorrow-latin-700-normal.woff2` | @fontsource/tomorrow 5.2.5 | 1a5bb8d781cc4e2023c9e453482fe75fdd4d27d3f3e1d5b1237c29f07fca7b8e |
| Martian Mono (variable), Copyright 2021 The Martian Mono Project Authors | `assets/fonts/martian-mono-latin-wght-normal.woff2` | @fontsource-variable/martian-mono (via the Cardzo engine) | e25e5c7a42670756083584eed28cc0cc0f40aa7930fe4861af2acd4d463c7cfb |

Licence texts: `assets/fonts/LICENSE-tomorrow.txt`, `assets/fonts/LICENSE-martian-mono.txt`. The OFL lets you embed
and bundle the fonts with sites you sell; you may not sell the font files on their own.

## Video (Pixabay Content License)

One video from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API on
2026-10-24, cropped (the top band with a lit sign removed), graded cooler and darker, cut to 12 s and re-encoded
without sound. Free for commercial use; do not sell it unaltered or as stock. ID 16224 by Gam-Ol,
https://pixabay.com/videos/id-16224/ . Details in `IMAGES.md`.

| File | SHA-256 |
| --- | --- |
| `assets/video/night-glass.mp4` | 8c172c3820d4f14781478b15334a157a5fd29a0f49529dbf62daac91738ed9ba |
| `assets/img/night-glass-poster.webp` | 30856966d984b41dd8a92d595be25ac17abb79bc8c1b26a1855d35ac9868199e |

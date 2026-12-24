# Notices: Aubade (futuristic smart home template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/` including the three.js house in
`js/house.js`, `assets/favicon.svg`, the SVG section drawing, heating chart and 404 plan) and the Cardzo engine file
it uses (`engine/tokens/base.css`) are original work for Cardzo, released under the MIT licence 
(`LICENSE`). The third-party files below keep their own licences, which the MIT licence does not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/three/vendor/three/three.module.js` | three 0.186.1 | MIT, `engine/three/vendor/three/LICENSE` | https://www.npmjs.com/package/three | 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea |
| `engine/three/vendor/three/three.core.js` | three 0.186.1 | MIT, `engine/three/vendor/three/LICENSE` | https://www.npmjs.com/package/three | 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6 |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

three.js renders the house; Motion runs the scroll-driven parts (`scroll` for the day clock, the room photos and
the day-plan rail; `inView` for section arrivals); anime.js runs the hero intro, the heating line draw and the away
sequence. Vendored, never loaded from a CDN.

## Fonts (SIL Open Font License 1.1)

| Family | File | Source | SHA-256 |
| --- | --- | --- | --- |
| Tektur (variable, width and weight), Copyright 2023 The Tektur Project Authors | `assets/fonts/tektur-latin-wdth-normal.woff2` | @fontsource-variable/tektur 5.3.0 | 19d3beb395906c32f206c82d01580e993d257a8872277e254b97c6ca96a64dc1 |
| Red Hat Text (variable), Copyright 2024 The Red Hat Project Authors | `assets/fonts/red-hat-text-latin-wght-normal.woff2` | @fontsource-variable/red-hat-text | cc60ac2ab48f6872da02d2dfebd49a01b673941a889b297af84536de97c08794 |
| Geist Mono 400, Copyright 2024 The Geist Project Authors | `assets/fonts/geist-mono-latin-400-normal.woff2` | @fontsource/geist-mono 5.3.0 | 3f98383b122fe015a48536cd4a1cda855a201718923ffe74931a01597107b9b5 |
| Geist Mono 500 | `assets/fonts/geist-mono-latin-500-normal.woff2` | @fontsource/geist-mono 5.3.0 | 72971bd4908d3984fa1b1426bb363730e4957e16a0f58bfbca76993095715488 |

Licence texts: `assets/fonts/LICENSE-*.txt`. The OFL lets you embed and bundle the fonts with sites you sell; you
may not sell the font files on their own.

## Photos (Pixabay Content License)

Two images from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API on
2026-10-25. Demo content. IDs: 3104077 (PIRO4D, a 3D render), 2181947 (Pexels). Pages in `IMAGES.md`.

| File | SHA-256 |
| --- | --- |
| `assets/img/bedroom-sun.webp` | 6673437bcca6472eb5630d735bb704cb4e985199a12153fb8036358992e6f009 |
| `assets/img/living-room.webp` | 08948f2f6c8a4ac79c14167058c755a7eb14cd9538cebeeea069f79473d42e77 |

Thread, Matter, Zigbee and Wi-Fi are named as plain text in a sample compatibility line; no logos or marks are
included.

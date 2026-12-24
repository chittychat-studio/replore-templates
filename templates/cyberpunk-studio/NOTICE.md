# Notices: Glasshound (game studio template)

The template's pages, styles, scripts, the 3D mask scene (`js/scene-mask.js`), its rendered still and the drawn
art (`*.html`, `css/`, `js/`, `assets/favicon.svg`, `assets/img/mask-still.webp`) and the Cardzo engine
(`engine/tokens/`, `engine/motion/`, `engine/three/kit.js`, `engine/three/runner.js`, `engine/three/scene.css`,
`engine/three/scenes/`) are original work for Cardzo, released under the MIT licence (`LICENSE`). The
third-party files below keep their own licences. The engine's full notice is in `engine/NOTICE.md`.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/three/vendor/three/three.module.js` | three 0.186.1 | MIT, `engine/three/vendor/three/LICENSE` | https://registry.npmjs.org/three/-/three-0.186.1.tgz | 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea |
| `engine/three/vendor/three/three.core.js` | three 0.186.1 | MIT | same | 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6 |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

three.js draws the mask; anime.js runs the boot sequence; Motion's `inView` triggers the arrivals. The unused
three.js addons are listed with checksums in `engine/NOTICE.md`.

## Fonts (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Oxanium, Copyright 2019 The Oxanium Project Authors | `assets/fonts/oxanium-latin-wght-normal.woff2` | @fontsource-variable/oxanium 5.3.0 | 3aa555c528430aab19bb2693dc206bab557767d3082dba66400784c9cc90cfbb |
| Share Tech Mono, Copyright 2012 Carrois Type Design | `assets/fonts/share-tech-mono-latin-400-normal.woff2` | @fontsource/share-tech-mono 5.3.0 | 41e6b9f297f7d9a2df2aaa274092f76d2f72711a15ca455f7f4f4f92caf16b72 |
| Archivo, Copyright 2019 The Archivo Project Authors | `engine/fonts/archivo-latin-standard-normal.woff2` | @fontsource-variable/archivo 5.3.0 | e3a28eade21a900c7155a247757f4b2834c07bb7ef07ad7efa55cebaac1e8f5e |

Licence texts: `assets/fonts/LICENSE-oxanium.txt`, `assets/fonts/LICENSE-share-tech-mono.txt`,
`engine/fonts/LICENSE-archivo.txt`.

## Photos and video (Pixabay Content License)

Pixabay IDs 2592859, 1283073, 1650374 (photos) and 5277 (video), graded for this template. Authors and pages:
`IMAGES.md`. Free for commercial use inside the template; do not sell them unaltered or as stock.

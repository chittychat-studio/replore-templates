# Notices: Perigee (space startup template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, including the code-built globe
in `js/scene-orbit.js`, the land-point encoding in `js/land.js`, the dispenser drawing, `assets/img/globe-still.webp`
and `assets/favicon.svg`) and the Cardzo engine files it uses (`engine/tokens/base.css`, `engine/motion/`,
`engine/three/kit.js`, `engine/three/runner.js`, `engine/three/scene.css`) are original work for Cardzo, released under
the MIT licence (`LICENSE`). The third-party files below keep their own licences, which the Cardzo
licence does not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/three/vendor/three/three.module.js` | three 0.186.1 | MIT, `engine/three/vendor/three/LICENSE` | https://www.npmjs.com/package/three | 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea |
| `engine/three/vendor/three/three.core.js` | three 0.186.1 | MIT, `engine/three/vendor/three/LICENSE` | https://www.npmjs.com/package/three | 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6 |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

three.js renders the orbit globe; anime.js runs the hero intro, the ground-track draw and the dispenser drawing;
Motion runs the section arrivals (`inView`) and the scroll-linked timeline rail (`scroll`).

## Fonts (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Archivo (variable, width and weight), Copyright 2020 The Archivo Project Authors | `assets/fonts/archivo-latin-wdth-normal.woff2` | @fontsource-variable/archivo 5.2.8 | e3a28eade21a900c7155a247757f4b2834c07bb7ef07ad7efa55cebaac1e8f5e |
| Instrument Sans, Copyright 2022 The Instrument Sans Project Authors | `assets/fonts/instrument-sans-latin-wght-normal.woff2` | @fontsource-variable/instrument-sans (via the Cardzo engine) | 2ee17598a98d8a59e4df8152d015bec9ab8e4d5672cc0ab42bef806b568e3971 |
| DM Mono 400, Copyright 2020 The DM Mono Project Authors | `assets/fonts/dm-mono-latin-400-normal.woff2` | @fontsource/dm-mono 5.2.7 | e1896b13b2b1bb112fac2f9571bd6c40e118746e77a4511edbf43fbb41bf3e1e |
| DM Mono 500 | `assets/fonts/dm-mono-latin-500-normal.woff2` | @fontsource/dm-mono 5.2.7 | 9964608a849396bd00c4bfd7034afe03486469dcf20b4f6b8cbdfdd310369951 |

Licence texts: `assets/fonts/LICENSE-*.txt`. The OFL lets you embed and bundle the fonts with sites you sell; you may
not sell the font files on their own.

## Photos (Pixabay Content License)

Three images from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API. Free for
commercial use; do not sell them unaltered or as stock. IDs: 11096, 140304, 11048. Authors and pages are in
`IMAGES.md`. They are demo content: swap them for your own.

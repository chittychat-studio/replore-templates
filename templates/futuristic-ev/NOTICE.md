# Notices: Arc (electric car template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, including the code-built car in
`js/scene-car.js`, and `assets/favicon.svg`) and the Cardzo engine files it uses (`engine/tokens/base.css`,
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

three.js renders the car; anime.js draws the design drawings and fills the charging rail; Motion runs the scroll
arrivals (`inView`).

## Fonts (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Michroma, Copyright 2011 The Michroma Project Authors | `assets/fonts/michroma-latin-400-normal.woff2` | @fontsource/michroma 5.3.0 | 754fdb31c9906e82cf9c0ecb1d0b528073818fc2c418a39932c83a34cca027b6 |
| Hanken Grotesk, Copyright 2021 The Hanken Grotesk Project Authors | `assets/fonts/hanken-grotesk-latin-wght-normal.woff2` | @fontsource-variable/hanken-grotesk (via the Cardzo engine) | d32d60470a7599768e2303b31178469d263fa3dae0aec07866cb6f84430de1a4 |
| Martian Mono, Copyright 2021 The Martian Mono Project Authors | `assets/fonts/martian-mono-latin-wght-normal.woff2` | @fontsource-variable/martian-mono (via the Cardzo engine) | e25e5c7a42670756083584eed28cc0cc0f40aa7930fe4861af2acd4d463c7cfb |

Licence texts: `assets/fonts/LICENSE-*.txt`. The OFL lets you embed and bundle the fonts with sites you sell; you may
not sell the font files on their own.

## Photos (Pixabay Content License)

Two photos from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API and
graded. Free for commercial use; do not sell them unaltered or as stock. IDs: 2602784, 9990143. Authors
and pages are listed in `IMAGES.md`.

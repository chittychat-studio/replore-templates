# Notices: Kepler (AI product template)

The template's pages, styles, scripts, the 3D core scene (`js/scene-core.js`) and the drawn art (`*.html`, `css/`,
`js/`, `assets/favicon.svg`, `assets/img/core-still.webp`, a still rendered from our own scene) and the Cardzo engine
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

three.js addons (`GLTFLoader.js`, `BufferGeometryUtils.js`, `SkeletonUtils.js`) are kept unused so the engine stays
complete; their checksums are in `engine/NOTICE.md`. three.js draws the core; anime.js runs the console sequence;
Motion runs the answer card moves and the arrivals.

## Fonts (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Unbounded, Copyright 2022 The Unbounded Project Authors | `assets/fonts/unbounded-latin-wght-normal.woff2` | @fontsource-variable/unbounded 5.3.0 | 22f9b928aa3928a896340422b54d690fbb5875c30eae4c106f029c61f2289fd6 |
| Manrope, Copyright 2018 The Manrope Project Authors | `assets/fonts/manrope-latin-wght-normal.woff2` | @fontsource-variable/manrope 5.3.0 | a30ddcd349703aff7464c34bef3fffdff405ee50c113440d7c8693c02d210972 |
| JetBrains Mono, Copyright 2020 The JetBrains Mono Project Authors | `assets/fonts/jetbrains-mono-latin-wght-normal.woff2` | @fontsource-variable/jetbrains-mono 5.3.0 | 18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e |

Licence texts are in `assets/fonts/LICENSE-*.txt`.

## Photos

None. Every image is our own: the 3D core (live or its still), the shield drawing and the interface panels.

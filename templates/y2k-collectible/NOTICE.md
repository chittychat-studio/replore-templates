# Notices: Starcharm (y2k-collectible template)

The template's own code, styles, content and drawings (`*.html`, `css/`, `js/`, `assets/favicon.svg`, `assets/star-still.svg`, the chrome charms, sparkles and globe in `js/charms.js`, the three.js star scene in `js/star-scene.js`) and the copied Cardzo engine files (`engine/`) are original work for Cardzo, released under the MIT licence (`LICENSE`). The third-party files below keep their own licences; the MIT licence does not cover them and does not restrict what their own licences allow.

## three.js 0.186.1 (MIT)

- Files: `engine/three/vendor/three/three.module.js`, `engine/three/vendor/three/three.core.js`, `engine/three/vendor/three/LICENSE`
- Source: the Cardzo engine's vendored copy, from https://www.npmjs.com/package/three (served locally; no runtime CDN)
- Licence: MIT, Copyright (c) 2010-2026 three.js authors
- Used by `engine/three/runner.js` and `engine/three/kit.js` (Cardzo engine) and `js/star-scene.js`.

| File | SHA-256 |
| --- | --- |
| `engine/three/vendor/three/three.module.js` | 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea |
| `engine/three/vendor/three/three.core.js` | 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6 |
| `engine/three/vendor/three/LICENSE` | 8b378ebe60e2fe500158cb0ac71cb5e8b7d92953c2abcc63a0eb90499653b5bc |

## Motion 14.6.0 (MIT)

- Files: `vendor/motion/motion.js` (UMD build, gives `window.Motion`), `vendor/motion/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/motion@14.6.0/dist/motion.js (downloaded once, served locally; no runtime CDN)
- Licence: MIT, Copyright (c) 2024 Motion B.V.

| File | SHA-256 |
| --- | --- |
| `vendor/motion/motion.js` | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `vendor/motion/LICENSE.md` | 1bf0dc3f7727723e5a032ed12164a47cf92c05204cb1a3485f123c24e2833ed1 |

## anime.js 4.5.0 (MIT)

- Files: `vendor/anime/anime.esm.min.js` (ES module), `vendor/anime/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/animejs@4.5.0/dist/bundles/anime.esm.min.js (served locally)
- Licence: MIT, Copyright (c) Julian Garnier

| File | SHA-256 |
| --- | --- |
| `vendor/anime/anime.esm.min.js` | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |
| `vendor/anime/LICENSE.md` | 3f3e835a9952cfc2a6ca836fb95b3257c981f24fa3ef51249055acb09931897b |

## Fonts (SIL Open Font License 1.1)

Served locally from `fonts/`, unchanged, from Fontsource 5.2.5 (latin subsets). The OFL text sits next to each family.

| File | Family | Source | SHA-256 |
| --- | --- | --- | --- |
| `fonts/dela-gothic-one-latin-400-normal.woff2` | Dela Gothic One 400 | @fontsource/dela-gothic-one 5.2.5, from google/fonts ofl/delagothicone | 00ffa61fea9edb126e8e4fd3cf2b46e96ad158a0c1078b3cd22a3f6964993a88 |
| `fonts/LICENSE-delagothicone.txt` |  | https://github.com/google/fonts/blob/main/ofl/delagothicone/OFL.txt | c0014792d4f4abc0508c295b277f2b17ae44465c8dc88d12af9cea48279b5fda |
| `fonts/ibm-plex-mono-latin-400-normal.woff2` | IBM Plex Mono 400 | @fontsource/ibm-plex-mono 5.2.5, from google/fonts ofl/ibmplexmono | 3c5a451f9ec27a354b0c2bcca636c6ec17a651281aabf29f8427e210a1d31e85 |
| `fonts/ibm-plex-mono-latin-600-normal.woff2` | IBM Plex Mono 600 | @fontsource/ibm-plex-mono 5.2.5 | c4d3deb734a27e6d0dc7a6b464779f70ba1c272e26287860a14e35e85acb5b76 |
| `fonts/LICENSE-ibmplexmono.txt` |  | https://github.com/google/fonts/blob/main/ofl/ibmplexmono/OFL.txt | 7e6b2818edbd8f6a01ae80641cc8f16a51080d08fb4e532be3a0b6f74adb07da |
| `fonts/hanken-grotesk-latin-400-normal.woff2` | Hanken Grotesk 400 | @fontsource/hanken-grotesk 5.2.5, from google/fonts ofl/hankengrotesk | 294ebb02701a56535ef031d4a241cb7621aa16dbd12ea934a5e1c3e518194b37 |
| `fonts/hanken-grotesk-latin-600-normal.woff2` | Hanken Grotesk 600 | @fontsource/hanken-grotesk 5.2.5 | 0d8f4feb4c9f790d50f5dd0e6eac57f3597948fe8ba0190752d505d8b772ccc7 |
| `fonts/LICENSE-hankengrotesk.txt` |  | https://github.com/google/fonts/blob/main/ofl/hankengrotesk/OFL.txt | e02ccb89a86839b22feff7872ff5cc355cc0f58318d29eee20e2cf83a612f16d |

## Pixabay photos (Pixabay Content License)

Demo photos from Pixabay, free for commercial use under the Pixabay Content License (https://pixabay.com/service/license-summary/), fetched through the official API. They are demo content: replace them before you publish. No faces, logos or brands. Each was lightly graded and saved as WebP at 1280 px on the long side.

| File | Pixabay ID | Page | Author | SHA-256 |
| --- | --- | --- | --- | --- |
| `assets/chrome-flow.webp` | 754763 | https://pixabay.com/photos/metal-pattern-sculpture-texture-754763/ | StumblingOtis | b653758d5f928f4b1bf205b66d2c58211afed5272926b5e90e279b3f359327b9 |
| `assets/spun-steel.webp` | 2937219 | https://pixabay.com/photos/materials-steel-stainless-2937219/ | jmatews | 40884555e1bce76d92733efa43fc2993f4776d8fa283629af0a86c9ffa0d6ca1 |

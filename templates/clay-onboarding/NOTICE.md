# Notices: Hearth (Clay Style onboarding template)

The template's own code, styles, words, 3D models and images (`*.html`, `css/`, `js/`, `content.js`,
`assets/`) and the copied Cardzo engine files (`engine/`) are original work for Cardzo, released under the MIT
licence (`LICENSE`). The third-party files below are included unchanged and keep their own licences;
the MIT licence does not cover them or restrict what their licences allow.

## three.js 0.186.1 (MIT)

- Files: `vendor/three/` (three.module.js, three.core.js, LICENSE)
- Source: https://registry.npmjs.org/three/-/three-0.186.1.tgz (files from `build/`), via the Cardzo engine
- Licence: MIT, Copyright 2010-2026 three.js authors

| File | SHA-256 |
| --- | --- |
| `vendor/three/LICENSE` | 8b378ebe60e2fe500158cb0ac71cb5e8b7d92953c2abcc63a0eb90499653b5bc |
| `vendor/three/three.core.js` | 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6 |
| `vendor/three/three.module.js` | 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea |

## Motion 14.6.0 (MIT)

- Files: `vendor/motion/motion.js` (UMD build, `window.Motion`), `vendor/motion/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/motion@14.6.0/dist/motion.js (downloaded 2026-10-24, used locally, never at runtime)
- Licence: MIT, Copyright (c) 2024 Motion B.V.

| File | SHA-256 |
| --- | --- |
| `vendor/motion/LICENSE.md` | 1bf0dc3f7727723e5a032ed12164a47cf92c05204cb1a3485f123c24e2833ed1 |
| `vendor/motion/motion.js` | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |

## anime.js 4.5.0 (MIT)

- Files: `vendor/anime/anime.esm.min.js` (ES module), `vendor/anime/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/animejs@4.5.0/dist/bundles/anime.esm.min.js (downloaded 2026-10-24, used locally)
- Licence: MIT, Copyright (c) 2025 Julian Garnier

| File | SHA-256 |
| --- | --- |
| `vendor/anime/anime.esm.min.js` | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |
| `vendor/anime/LICENSE.md` | 3f3e835a9952cfc2a6ca836fb95b3257c981f24fa3ef51249055acb09931897b |

## Fonts

Latin subsets in woff2, self-hosted from `fonts/`. Licence texts sit next to them (`fonts/LICENSE-*.txt`).

| Font | File | Package (source) | Licence | SHA-256 |
| --- | --- | --- | --- | --- |
| Rubik (variable: wght 300 to 900), Copyright 2015 The Rubik Project Authors | `fonts/rubik-latin-wght-normal.woff2` | @fontsource-variable/rubik 5.2.8 (https://www.jsdelivr.com/package/npm/@fontsource-variable/rubik, downloaded 2026-10-25) | SIL Open Font License 1.1 | 691cd1d9b4c0cdf31a1dcf04259c86f92c85e69f6622abab7964d81e36890691 |
| Figtree (variable: wght), Copyright 2022 The Figtree Project Authors | `fonts/figtree-latin-wght-normal.woff2` | google/fonts `figtree` (via the Cardzo engine) | SIL Open Font License 1.1 | 4ba7d3d096695818fe0686be4f1e82c6b05134e18a22260336130335027462dd |

| Licence file | SHA-256 |
| --- | --- |
| `fonts/LICENSE-rubik.txt` | 46a250495a963b0b84f2736c0185d0e3af8df9d23427bd425b92a8ece020283c |
| `fonts/LICENSE-figtree.txt` | ee23e6c84000126692e112ff067b456470493349f993ceaa8b4d3766dd6fad5d |

## Images

No third-party images. The clay house is our own three.js model; `assets/house-still.png` is a render of it
(see IMAGES.md). No Pixabay media.

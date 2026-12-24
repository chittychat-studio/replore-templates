# Notices: Tumble (Clay Style toy shop template)

The template's own code, styles, words, 3D models and renders (`*.html`, `css/`, `js/`, `tools/`, `content.js`,
`assets/toys/`, `assets/favicon.svg`) and the copied Cardzo engine files (`engine/`) are original work for Cardzo,
released under the MIT licence (`LICENSE`). The third-party files below keep their own licences; the
MIT licence does not cover them or restrict what their licences allow.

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

Shipped with the engine set for your own additions; no page in this template loads it (the sequences run on
three.js and Motion).

- Files: `vendor/anime/anime.esm.min.js`, `vendor/anime/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/animejs@4.5.0/dist/bundles/anime.esm.min.js (downloaded 2026-10-24)
- Licence: MIT, Copyright (c) 2025 Julian Garnier

| File | SHA-256 |
| --- | --- |
| `vendor/anime/anime.esm.min.js` | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |
| `vendor/anime/LICENSE.md` | 3f3e835a9952cfc2a6ca836fb95b3257c981f24fa3ef51249055acb09931897b |

## Fonts

Latin subsets in woff2, self-hosted from `fonts/`, licence texts next to them.

| Font | File | Package (source) | Licence | SHA-256 |
| --- | --- | --- | --- | --- |
| Baloo 2 | `fonts/baloo-2-latin-wght-normal.woff2` | @fontsource-variable/baloo-2 5.3.0 (https://www.jsdelivr.com/package/npm/@fontsource-variable/baloo-2) | SIL Open Font License 1.1 | 26fb4610d4bc976d2584ca15e66c11465dbc1f267a10dca668fcb3080dfe59c1 |
| Nunito | `fonts/nunito-latin-wght-normal.woff2` | @fontsource-variable/nunito 5.3.0 (https://www.jsdelivr.com/package/npm/@fontsource-variable/nunito) | SIL Open Font License 1.1 | ba344451eab25b217a165363b1982048a5e5830a0daf36577973955a04cac793 |

| Licence file | SHA-256 |
| --- | --- |
| `fonts/LICENSE-baloo-2.txt` | 273d4bb4d30d7f7011adfa11ee858b1d70a6b1f94cae89e6fa261ed8f1b8839a |
| `fonts/LICENSE-nunito.txt` | 40991bfa02ac620aae16dc527f3c47765a25e43f270d4c301ee6ab663a8d9015 |

## Photograph (Pixabay, demo content)

| File | Pixabay ID | Page | Author | Licence |
| --- | --- | --- | --- | --- |
| `assets/photos/workbench.webp` | 4015109 | https://pixabay.com/photos/carpenter-plane-shavings-drink-4015109/ | Dormeur74 | Pixabay Content License |

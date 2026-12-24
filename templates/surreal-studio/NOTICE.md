# Notices: Oblique (Surreal design studio template)

The template's own code, styles, words and drawings (`*.html`, `css/`, `js/`, `content.js`, `assets/favicon.svg`,
the staircase built in `js/stair-scene.js` and `js/stair-geom.js` and its renders `assets/img/stair-*.webp`) and the
copied Cardzo engine files (`engine/`) are original work for Cardzo, released under the MIT licence 
(`LICENSE`). The third-party files below keep their own licences; the MIT licence does not cover them or restrict
what their licences allow.

## Motion 14.6.0 (MIT)

- Files: `vendor/motion/motion.js` (UMD build, `window.Motion`), `vendor/motion/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/motion@14.6.0/dist/motion.js (downloaded 2026-10-24 into the Cardzo engine, used locally, never at runtime)
- Licence: MIT, Copyright (c) 2024 Motion B.V.
- Used for: the scroll-linked hero turn, the inset photographs, the pinned colonnade, the process stair lighting, parallax, the footer wordmark, inView reveals and button presses.

| File | SHA-256 |
| --- | --- |
| `vendor/motion/LICENSE.md` | 1bf0dc3f7727723e5a032ed12164a47cf92c05204cb1a3485f123c24e2833ed1 |
| `vendor/motion/motion.js` | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |

## anime.js 4.5.0 (MIT)

- Files: `vendor/anime/anime.esm.min.js`, `vendor/anime/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/animejs@4.5.0/dist/bundles/anime.esm.min.js (downloaded 2026-10-24 into the Cardzo engine)
- Licence: MIT, Copyright (c) 2025 Julian Garnier
- Shipped for timelines you add; the pages as built use Motion for all UI motion (one tool per job).

| File | SHA-256 |
| --- | --- |
| `vendor/anime/anime.esm.min.js` | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |
| `vendor/anime/LICENSE.md` | 3f3e835a9952cfc2a6ca836fb95b3257c981f24fa3ef51249055acb09931897b |

## three.js 0.186.1 (MIT)

- Files: `vendor/three/` (three.module.js, three.core.js, LICENSE)
- Source: https://registry.npmjs.org/three/-/three-0.186.1.tgz (files from `build/`), via the Cardzo engine
- Licence: MIT, Copyright 2010-2026 three.js authors
- Used for: the impossible staircase in the hero and on the 404 page.

| File | SHA-256 |
| --- | --- |
| `vendor/three/LICENSE` | 8b378ebe60e2fe500158cb0ac71cb5e8b7d92953c2abcc63a0eb90499653b5bc |
| `vendor/three/three.core.js` | 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6 |
| `vendor/three/three.module.js` | 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea |

## Fonts (SIL Open Font License 1.1)

Latin subsets in woff2, self-hosted from `fonts/`, licence texts next to them.

| Font | File | Package (source) | SHA-256 |
| --- | --- | --- | --- |
| Source Serif 4 | `fonts/source-serif-4-latin-opsz-normal.woff2` | google/fonts ofl/sourceserif4, via the Cardzo engine | 0e1e830323cb338894127b1340293fe5ea1b587f67b3a1a4eeb7bb5cfe08b2cc |
| Source Serif 4 Italic | `fonts/source-serif-4-latin-opsz-italic.woff2` | @fontsource-variable/source-serif-4 5.3.x (https://www.jsdelivr.com/package/npm/@fontsource-variable/source-serif-4) | 96e6393209728ab93c334ae739af8a040cd2006c82e8614d6465a8084db88f89 |
| Albert Sans | `fonts/albert-sans-latin-wght-normal.woff2` | google/fonts ofl/albertsans, via the Cardzo engine | 691dbbb5a5666ea8cc1108ee87ffc14c96e1521d3e181d724b57030d574d9585 |
| Martian Mono | `fonts/martian-mono-latin-wght-normal.woff2` | google/fonts ofl/martianmono, via the Cardzo engine | e25e5c7a42670756083584eed28cc0cc0f40aa7930fe4861af2acd4d463c7cfb |
| Licence: Source Serif 4 | `fonts/LICENSE-source-serif-4.txt` | | 5f94c3fd3a23131a417ab5a0c8452de57e70c3cfb9f604d88241f7065ebf9fd9 |
| Licence: Albert Sans | `fonts/LICENSE-albert-sans.txt` | | 5c856c086e8743b84932aae46ced424729a703932b601e9eb8aaeac15a617ec6 |
| Licence: Martian Mono | `fonts/LICENSE-martian-mono.txt` | | ddafd2c3f37ef1d83ef284ca63e159befd3820850c5e9eded14ca52eee92c256 |

## Photographs (Pixabay Content License)

Ten demo photographs from Pixabay, downloaded through the Pixabay API. IDs, pages, authors and SHA-256 are in
`IMAGES.md`: 4270853, 2920047, 6508068, 3964050, 2605747, 1867592, 1097154, 4161418, 3428490, 820148.

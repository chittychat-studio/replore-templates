# Notices: Crumb (Clay Style pet food template)

The template's own code, styles, words, 3D models and rendered images (`*.html`, `css/`, `js/`, `content.js`,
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

## Fonts

Latin subsets in woff2, self-hosted from `fonts/`. Licence texts sit next to them (`fonts/LICENSE-*.txt`).

| Font | File | Package (source) | Licence | SHA-256 |
| --- | --- | --- | --- | --- |
| Lilita One (400), Copyright (c) 2011 Juan Montoreano, Reserved Font Name "Lilita One" | `fonts/lilita-one-latin-400-normal.woff2` | @fontsource/lilita-one 5.2.8 (https://www.jsdelivr.com/package/npm/@fontsource/lilita-one, downloaded 2026-10-25) | SIL Open Font License 1.1 | d2575d4fa3632580aafcbcdf6978b3b57e144b90cf5bd9c2c98194f28b869704 |
| DM Sans (variable: wght), Copyright 2014 The DM Sans Project Authors | `fonts/dm-sans-latin-wght-normal.woff2` | @fontsource-variable/dm-sans 5.2.8 (https://www.jsdelivr.com/package/npm/@fontsource-variable/dm-sans, downloaded 2026-10-25) | SIL Open Font License 1.1 | 9fea608a947e67020c33cad9a6fe3d60c54119dfb8cff87768a8117a15ed7543 |

| Licence file | SHA-256 |
| --- | --- |
| `fonts/LICENSE-lilita-one.txt` | 2db08f46f614cf63e96dc99390112b2a1d2c4171370443f510e2163fd4ad40eb |
| `fonts/LICENSE-dm-sans.txt` | 6fbd040a29c2037a765dfb9f2561e9965b5c95c6dcb5dce516089d63d5f17af7 |

## Images

No third-party images. The bowl and the kibble are our own three.js models; the `assets/*.webp` stills are renders
of them (see IMAGES.md). No stock media.

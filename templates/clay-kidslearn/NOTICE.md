# Notices: Little Lump (Clay Style kids' learning template)

The template's own code, styles, words and drawings (`*.html`, `css/`, `js/`, `content.js`, `assets/*.svg`)
and the copied Cardzo engine files (`engine/`) are original work for Cardzo, released under the MIT licence
 (`LICENSE`). The third-party files below are included unchanged and keep their own licences; the
MIT licence does not cover them or restrict what their licences allow.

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

## three.js 0.186.1 (MIT)

- Files: `vendor/three/three.module.js`, `vendor/three/three.core.js`, `vendor/three/LICENSE`
- Source: the Cardzo engine's vendored copy (`engine/three/vendor/three/`), from https://www.npmjs.com/package/three
- Licence: MIT, Copyright (c) 2010-2025 three.js authors

| File | SHA-256 |
| --- | --- |
| `vendor/three/three.module.js` | 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea |
| `vendor/three/three.core.js` | 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6 |
| `vendor/three/addons/BufferGeometryUtils.js` | ce6b8c82f29e4ad7e8e330ce2bccd921de6c36a5c05c8f50f9a8b039596b8551 |
| `vendor/three/LICENSE` | 8b378ebe60e2fe500158cb0ac71cb5e8b7d92953c2abcc63a0eb90499653b5bc |

## Fonts

Latin subsets in woff2, self-hosted from `fonts/`. Licence texts sit next to them (`fonts/LICENSE-*.txt`).

| Font | File | Package (source) | Licence | SHA-256 |
| --- | --- | --- | --- | --- |
| Grandstander | `fonts/grandstander-latin-wght-normal.woff2` | @fontsource-variable/grandstander 5.3.0 (https://www.jsdelivr.com/package/npm/@fontsource-variable/grandstander) | SIL Open Font License 1.1 | fb24dd6403eb067e45eef8e32d0fb5df7eec515606c973af86019c346d25e9ba |
| Atkinson Hyperlegible Next | `fonts/atkinson-hyperlegible-next-latin-wght-normal.woff2` | Copied from the Cardzo engine (`engine/fonts/`, see its NOTICE.md), from https://github.com/googlefonts/atkinson-hyperlegible-next (wght 400-800) | SIL Open Font License 1.1 | 8f6aad0c3bc608f6bda59865e70de01f07c4b5b2b84575bef64293e66867677d |

| Licence file | SHA-256 |
| --- | --- |
| `fonts/LICENSE-atkinson-hyperlegible-next.txt` | aca6a428580965d2297d1b718042dd427c2a9443ece3b0d02d758e161e0c4030 |
| `fonts/LICENSE-grandstander.txt` | e56033d6a2b5c57e6bc00051eb435d76bcf9325d8734c41806f058ce1403af05 |

## Images

No third-party images and no stock media. Every image in `assets/clay/` is rendered from the template's own
three.js models by `tools/render.html` (see IMAGES.md). `js/kit.js` (the font tracing used for the clay
letters) is Cardzo engine code under the MIT licence.

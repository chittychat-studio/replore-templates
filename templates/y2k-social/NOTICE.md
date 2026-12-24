# Notices: glintpal (y2k-social template)

The template's own code, styles, content and drawn art (`*.html`, `css/`, `js/` including the three.js scene
`js/bubble-scene.js`, `assets/favicon.svg`, `assets/bubble-still.webp`, the SVG sparkles, sticker and orbs) and the
copied Cardzo engine files (`engine/tokens/`, `engine/three/runner.js`, `engine/three/kit.js`, `engine/three/scene.css`,
`engine/LICENSE`) are original work for Cardzo, released under the MIT licence (`LICENSE`). The
third-party files below keep their own licences; the MIT licence does not cover them and does not restrict what
their own licences allow. Files are unchanged unless a change is listed.

## three.js 0.186.1 (MIT)

- Files: `engine/three/vendor/three/three.module.js`, `engine/three/vendor/three/three.core.js`,
  `engine/three/vendor/three/addons/BufferGeometryUtils.js`, `engine/three/vendor/three/LICENSE`
- Source: the Cardzo engine's vendored copy, from https://www.npmjs.com/package/three
- Licence: MIT, Copyright (c) 2010-2026 three.js authors

| File | SHA-256 |
| --- | --- |
| `engine/three/vendor/three/three.module.js` | 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea |
| `engine/three/vendor/three/three.core.js` | 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6 |
| `engine/three/vendor/three/addons/BufferGeometryUtils.js` | ce6b8c82f29e4ad7e8e330ce2bccd921de6c36a5c05c8f50f9a8b039596b8551 |
| `engine/three/vendor/three/LICENSE` | 8b378ebe60e2fe500158cb0ac71cb5e8b7d92953c2abcc63a0eb90499653b5bc |

## Motion 14.6.0 (MIT)

- Files: `engine/vendor/motion/motion.js` (UMD build, gives `window.Motion`), `engine/vendor/motion/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/motion@14.6.0/dist/motion.js (downloaded once, served locally; no runtime CDN)
- Licence: MIT, Copyright (c) 2024 Motion B.V.

| File | SHA-256 |
| --- | --- |
| `engine/vendor/motion/motion.js` | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/motion/LICENSE.md` | 1bf0dc3f7727723e5a032ed12164a47cf92c05204cb1a3485f123c24e2833ed1 |

## anime.js 4.5.0 (MIT)

- Files: `engine/vendor/anime/anime.esm.min.js` (ES module), `engine/vendor/anime/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/animejs@4.5.0/dist/bundles/anime.esm.min.js (served locally)
- Licence: MIT, Copyright (c) Julian Garnier

| File | SHA-256 |
| --- | --- |
| `engine/vendor/anime/anime.esm.min.js` | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |
| `engine/vendor/anime/LICENSE.md` | 3f3e835a9952cfc2a6ca836fb95b3257c981f24fa3ef51249055acb09931897b |

## Fonts (SIL Open Font License 1.1)

Latin subsets in woff2, served locally from `engine/fonts/`. The OFL text sits next to each font.

| File | Family | Source | SHA-256 |
| --- | --- | --- | --- |
| `engine/fonts/bagel-fat-one-latin-400-normal.woff2` | Bagel Fat One, Copyright 2022 The Bagel Fat Project Authors | @fontsource/bagel-fat-one 5.2.5, from google/fonts ofl/bagelfatone | 115ac5b80f2bd487ab5d5af59dd374261b6e81d00eda8361dd70e671d5aa35e4 |
| `engine/fonts/LICENSE-bagelfatone.txt` |  | https://github.com/google/fonts/blob/main/ofl/bagelfatone/OFL.txt | 4f40ab196ccf674056fed8b0e6d4f918eea183a149be8a67bff1239413ebada9 |
| `engine/fonts/golos-text-latin-wght-normal.woff2` | Golos Text (variable), Copyright 2019 The Golos Text Project Authors | @fontsource-variable/golos-text 5.2.5, from google/fonts ofl/golostext | 9339a32f4f7ee6222364dba62d3c587179015d77c042751debef03ba33eef8c7 |
| `engine/fonts/LICENSE-golostext.txt` |  | https://github.com/google/fonts/blob/main/ofl/golostext/OFL.txt | ff532f9e8789f09a9fdffc3c0954eedfb0a48be77b2e2eb90f5f82e4f347f50c |
| `engine/fonts/azeret-mono-latin-wght-normal.woff2` | Azeret Mono (variable), Copyright 2021 The Azeret Project Authors | @fontsource-variable/azeret-mono 5.2.5, from google/fonts ofl/azeretmono | bc2a3a9a6b89c60811709bedb7249e72066f4d34e1cebbccd789569861f12a42 |
| `engine/fonts/LICENSE-azeretmono.txt` |  | https://github.com/google/fonts/blob/main/ofl/azeretmono/OFL.txt | 2a0fd31798d131b38a9fe730a260bc9a1d85452e36cdf79e5fcaf937bf4d9f86 |

## Pixabay media (Pixabay Content License)

Demo video from Pixabay, free for commercial use under the Pixabay Content License
(https://pixabay.com/service/license-summary/), fetched through the official API. Demo content: replace it with your
own before you publish. No people, faces, logos or brands.

| File | Pixabay ID | Page | Author | Change | SHA-256 |
| --- | --- | --- | --- | --- | --- |
| `assets/rooms.mp4` | 24452 | https://pixabay.com/videos/id-24452/ | Engin_Akyurt | first 9 s, 960x540, saturation 0.9, no audio, H.264 (1.3 MB) | 87793099b861c41c18e35360c610640681c728c1dc863e88c15fa4a3674530e6 |
| `assets/rooms-poster.webp` | 24452 | https://pixabay.com/videos/id-24452/ | Engin_Akyurt | frame at 0:02, WebP | dd7830a7d630f9570e48ef0bc9ca68d875edbe663d52f96e5de5ca768f9482a2 |

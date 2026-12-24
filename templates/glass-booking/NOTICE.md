# Notices: Saddleback (glass booking template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, `assets/favicon.svg`, the
elevation profile, dorm plan and 404 trail) and the Cardzo engine file it uses (`engine/tokens/base.css`) are
original work for Cardzo, released under the MIT licence (`LICENSE`). The third-party files below keep
their own licences, which the MIT licence does not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

Motion runs the scroll-driven parts (`scroll` for the pinned walker, the hero, window and closing photos and the
stage rail; `inView` for section arrivals) and the small UI transitions; anime.js runs the hero intro. Vendored,
never loaded from a CDN. No three.js in this template.

## Fonts (SIL Open Font License 1.1)

| Family | File | Source | SHA-256 |
| --- | --- | --- | --- |
| Funnel Display (variable), Copyright 2023 The Funnel Project Authors | `assets/fonts/funnel-display-latin-wght-normal.woff2` | @fontsource-variable/funnel-display | c7d6c1438efb681269e694fe08ad84bf7f79a6b7939d495546217fcef1346802 |
| Funnel Sans (variable), Copyright 2023 The Funnel Project Authors | `assets/fonts/funnel-sans-latin-wght-normal.woff2` | @fontsource-variable/funnel-sans | 478c99dc8be6e8df5baeb9c509140bc7817cb479d617d773038028da168ef3fd |
| Atkinson Hyperlegible Mono (variable), Copyright 2020-2024 The Atkinson Hyperlegible Mono Project Authors | `assets/fonts/atkinson-hyperlegible-mono-latin-wght-normal.woff2` | @fontsource-variable/atkinson-hyperlegible-mono | af9e04337286f9cbbfdb66da9dbe84ddd5f0678e43591e8b82237dcf67af1e6b |

Licence texts: `assets/fonts/LICENSE-*.txt`. The OFL lets you embed and bundle the fonts with sites you sell; you
may not sell the font files on their own.

## Photos (Pixabay Content License)

Four photographs from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API on
2026-10-25; two are also used as blurred backdrops. Demo content. IDs: 9266131 (ReneGossner), 5299607
(mystraysoul), 67041 (flyupmike), 1227735 (Sweetaholic). Pages in `IMAGES.md`.

| File | SHA-256 |
| --- | --- |
| `assets/img/ridge-dawn.webp` | 2dd118f2d0fc5052131a9342cc9fb77bdcd725c2bfc782b95547a4472b8a56aa |
| `assets/img/field-dawn.webp` | 1095f1207b32c98736b50c2dcf5912eecfec52c4cbb7693c525429832e2a2912 |
| `assets/img/ridge-dusk.webp` | 697fd00f30b1443d4f39229fadf3ee5e3e464b7821b233e65ef4a3056faed84d |
| `assets/img/field-dusk.webp` | 5e6c15b08c532a02a7f8d5a213cc719e16a87e3fbe834981399eaf765d025a45 |
| `assets/img/hut-window.webp` | 6fb32cf236b27a1ff0b7697a48ac66a08b4c06b5d4b87c7c238b9dff8b9910d8 |
| `assets/img/alpenglow.webp` | f8ec2ba2e00424c7c400eb4b7ba9d3b0b36f2ed7c369e91134b006451fc9d0d6 |

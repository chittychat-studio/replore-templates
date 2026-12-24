# Notices: Latch (developer tool template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, `assets/favicon.svg`) and the
Cardzo engine file it uses (`engine/tokens/base.css`) are original work for Cardzo, released under the MIT
licence (`LICENSE`). The third-party files below keep their own licences, which the MIT licence does
not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

anime.js runs the terminal boot sequence (bracket drawing, typing, streaming rows, the split, the waterfall); Motion
runs the scroll arrivals (`inView`). No three.js in this template.

## Fonts (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Chakra Petch, Copyright 2018 The Chakra Petch Project Authors | `assets/fonts/chakra-petch-latin-500-normal.woff2` | @fontsource/chakra-petch 5.3.0 | 36ad966cb653de70ba37355c41003b02de8940b2df6cbcd46480a6ad8cadd65d |
| Chakra Petch Bold | `assets/fonts/chakra-petch-latin-700-normal.woff2` | @fontsource/chakra-petch 5.3.0 | ce5095dc1cb200aaa939e38067a0677018d10e9f26ec38cdcf1557ac524fc775 |
| JetBrains Mono, Copyright 2020 The JetBrains Mono Project Authors | `assets/fonts/jetbrains-mono-latin-wght-normal.woff2` | @fontsource-variable/jetbrains-mono 5.3.0 | 18be452724bfdc236c074ca94a249a7f41a86752c7d04ab258ce9ed5651f6a7e |

Licence texts: `assets/fonts/LICENSE-*.txt`. The OFL lets you embed and bundle the fonts with sites you sell; you may
not sell the font files on their own.

## Photos (Pixabay Content License)

Two photos from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API, softened
and darkened. Free for commercial use; do not sell them unaltered or as stock. IDs: 6856075, 2179933. Authors and
pages are listed in `IMAGES.md`.

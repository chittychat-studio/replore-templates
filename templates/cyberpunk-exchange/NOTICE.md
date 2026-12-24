# Notices: Gridnine (cyberpunk exchange template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/` including the three.js scene in
`js/skyline.js`, `assets/favicon.svg`, the SVG fallback skyline and sparklines) and the Cardzo engine file it uses
(`engine/tokens/base.css`) are original work for Cardzo, released under the MIT licence (`LICENSE`). The
third-party files below keep their own licences, which the MIT licence does not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/three/vendor/three/three.module.js` | three 0.186.1 | MIT, `engine/three/vendor/three/LICENSE` | https://www.npmjs.com/package/three | 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea |
| `engine/three/vendor/three/three.core.js` | three 0.186.1 | MIT, `engine/three/vendor/three/LICENSE` | https://www.npmjs.com/package/three | 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6 |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

three.js renders the candle skyline in the hero; Motion runs the scroll-driven parts (`scroll` for the camera, the
address-lock bar, the vault photo and the markets page progress line; `inView` for section arrivals) and the small
UI transitions; anime.js runs the hero intro. Vendored, never loaded from a CDN.

## Fonts (SIL Open Font License 1.1)

| Family | File | Source | SHA-256 |
| --- | --- | --- | --- |
| Michroma, Copyright 2011 The Michroma Project Authors | `assets/fonts/michroma-latin-400-normal.woff2` | @fontsource/michroma 5.3.0 | 754fdb31c9906e82cf9c0ecb1d0b528073818fc2c418a39932c83a34cca027b6 |
| Space Grotesk (variable), Copyright 2020 The Space Grotesk Project Authors | `assets/fonts/space-grotesk-latin-wght-normal.woff2` | @fontsource-variable/space-grotesk | 0640890476fc1198ab4de571fb658de443c4d85b66466ec09534a8737ab1ce9d |
| DM Mono 400, Copyright 2020 The DM Mono Project Authors | `assets/fonts/dm-mono-latin-400-normal.woff2` | @fontsource/dm-mono | e1896b13b2b1bb112fac2f9571bd6c40e118746e77a4511edbf43fbb41bf3e1e |
| DM Mono 500 | `assets/fonts/dm-mono-latin-500-normal.woff2` | @fontsource/dm-mono | 9964608a849396bd00c4bfd7034afe03486469dcf20b4f6b8cbdfdd310369951 |

Licence texts: `assets/fonts/LICENSE-*.txt`. The OFL lets you embed and bundle the fonts with sites you sell; you
may not sell the font files on their own.

## Photo (Pixabay Content License)

One photograph from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API on
2026-10-25 and graded to a green and black duotone. Demo content. ID 2160321 (Schäferle). Page in `IMAGES.md`.

| File | SHA-256 |
| --- | --- |
| `assets/img/vault.webp` | 9d580c2f1696ef4b6b2ca0f7012a95165704e88d0eea4e48ed9befd19b05b442 |

## Market names

Asset tickers (BTC, ETH and the rest) are used as plain text to label sample rows; no logos or marks of any asset
or exchange are included. Every price, change and volume is sample data.

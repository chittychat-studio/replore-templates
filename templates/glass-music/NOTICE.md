# Notices: Driftline (glass music player template)

The template's own pages, styles, scripts, generated music and drawn art (`*.html`, `css/`, `js/`,
`assets/favicon.svg`) and the Cardzo engine file it uses (`engine/tokens/base.css`) are original work for Cardzo,
released under the MIT licence (`LICENSE`). The third-party files below keep their own licences, which the
MIT licence does not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

Motion runs the scroll-driven parts (`scroll` for the lyric lines, the library shelf and the album cover; `inView`
for section arrivals) and the cover swap; anime.js runs the hero intro. Vendored, never loaded from a CDN. No
three.js in this template.

## Fonts (SIL Open Font License 1.1)

| Family | File | Source | SHA-256 |
| --- | --- | --- | --- |
| Instrument Serif, Copyright 2022 The Instrument Serif Project Authors | `assets/fonts/instrument-serif-latin-400-normal.woff2` | @fontsource/instrument-serif | a8833242594f38a0e59b0e1078e7303fc571f3e20dd864e98ab00a5976d236c5 |
| Instrument Serif italic | `assets/fonts/instrument-serif-latin-400-italic.woff2` | @fontsource/instrument-serif | 6410b783487672c80f8e7fd32c36795b355704e714a783db6b3fe9dbd4d41f8b |
| Albert Sans (variable), Copyright 2021 The Albert Sans Project Authors | `assets/fonts/albert-sans-latin-wght-normal.woff2` | @fontsource-variable/albert-sans | 691dbbb5a5666ea8cc1108ee87ffc14c96e1521d3e181d724b57030d574d9585 |
| Atkinson Hyperlegible Mono (variable), Copyright 2020-2024 The Atkinson Hyperlegible Mono Project Authors | `assets/fonts/atkinson-hyperlegible-mono-latin-wght-normal.woff2` | @fontsource-variable/atkinson-hyperlegible-mono | af9e04337286f9cbbfdb66da9dbe84ddd5f0678e43591e8b82237dcf67af1e6b |

Licence texts: `assets/fonts/LICENSE-*.txt`. The OFL lets you embed and bundle the fonts with sites you sell; you
may not sell the font files on their own.

## Photos (Pixabay Content License)

Eight abstract paint and ink photographs from Pixabay (https://pixabay.com/service/license-summary/), fetched
through the official API on 2026-10-24, cropped square. Demo content. IDs: 4990912 (FreeCreativeStuff), 3866492
(Engin_Akyurt), 7470781 (MolnarSzabolcsErdely), 2590013 (StockSnap), 6818935 (Engin_Akyurt), 3135875
(Mondschwinge), 413273 (smdesigns), 2917553 (Medienservice). Pages in `IMAGES.md`.

| File | SHA-256 |
| --- | --- |
| `assets/img/copper-hours.webp` | 358585f67ca28222f0c5d6acfe79d7ff68c44f44c96fa088353e0a1d61a840fb |
| `assets/img/kelp-lantern.webp` | 612b36adf75084a4adc9d2b8135a7db5256b2b7b7290d13b5b696cf07dcf2247 |
| `assets/img/blue-shift.webp` | 95076b82912a837c8f4dd9b055d2690cd7549f34a6192b50acc1620f87bfb4f8 |
| `assets/img/red-signal.webp` | 00f231e4a6d104ac8f211acefe76a6c0c5680a7da2829bfdacde875bfc4e686c |
| `assets/img/sunbreak.webp` | 83cfae7d75c07258fcc6aeb041ff8e66789d916e618c5f7d2360c09067efcd72 |
| `assets/img/harbour-lights.webp` | 66c2bee12045ef3b7cc41d6870d649078fcfb0de8c9fecffc4e688e4b4443761 |
| `assets/img/fogline.webp` | 3db2440d2a8f3d5bbcd996c6145a6a416634928470ba05214ca5d40f3682222e |
| `assets/img/cobalt-drift.webp` | 41fb60349c38cf8e5801e3f8d48533a3ed0a911393168e949c62ffc6f566e988 |

## Music

None licensed: the sample songs are generated live in the browser with the Web Audio API (`js/synth.js`, original).
The lyrics are original sample text.

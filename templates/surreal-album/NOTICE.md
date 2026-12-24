# Notices: Salt Hours (Surreal design album template)

The template's own code, styles, words and drawings (`*.html`, `css/`, `js/`, `content.js`, `assets/favicon.svg`,
the record drawn on canvas in `js/record-scene.js`, the sleeve disc SVG) and the copied Cardzo engine files
(`engine/`) are original work for Cardzo, released under the MIT licence (`LICENSE`). The third-party
files below keep their own licences; the MIT licence does not cover them or restrict what their licences allow.

## Motion 14.6.0 (MIT)

- Files: `vendor/motion/motion.js` (UMD build, `window.Motion`), `vendor/motion/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/motion@14.6.0/dist/motion.js (downloaded 2026-10-24, used locally, never at runtime)
- Licence: MIT, Copyright (c) 2024 Motion B.V.
- Used for: scroll entrances, button presses, the sky crossfade behind the tracklist, the record sliding back into the sleeve.

| File | SHA-256 |
| --- | --- |
| `vendor/motion/LICENSE.md` | 1bf0dc3f7727723e5a032ed12164a47cf92c05204cb1a3485f123c24e2833ed1 |
| `vendor/motion/motion.js` | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |

## anime.js 4.5.0 (MIT)

- Files: `vendor/anime/anime.esm.min.js`, `vendor/anime/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/animejs@4.5.0/dist/bundles/anime.esm.min.js (downloaded 2026-10-24)
- Licence: MIT, Copyright (c) 2025 Julian Garnier
- Used for: the hero title and foot sequence, the tracklist stagger, the lyric lines on the liner notes page.

| File | SHA-256 |
| --- | --- |
| `vendor/anime/anime.esm.min.js` | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |
| `vendor/anime/LICENSE.md` | 3f3e835a9952cfc2a6ca836fb95b3257c981f24fa3ef51249055acb09931897b |

## Fonts (SIL Open Font License 1.1)

Latin subsets in woff2, self-hosted from `fonts/`, licence texts next to them.

| Font | File | Package (source) | SHA-256 |
| --- | --- | --- | --- |
| Instrument Serif | `fonts/instrument-serif-latin-400-normal.woff2` | @fontsource/instrument-serif 5 (https://www.jsdelivr.com/package/npm/@fontsource/instrument-serif) | a8833242594f38a0e59b0e1078e7303fc571f3e20dd864e98ab00a5976d236c5 |
| Instrument Serif Italic | `fonts/instrument-serif-latin-400-italic.woff2` | @fontsource/instrument-serif 5 | 6410b783487672c80f8e7fd32c36795b355704e714a783db6b3fe9dbd4d41f8b |
| Hanken Grotesk | `fonts/hanken-grotesk-latin-wght-normal.woff2` | @fontsource-variable/hanken-grotesk 5 (https://www.jsdelivr.com/package/npm/@fontsource-variable/hanken-grotesk) | d32d60470a7599768e2303b31178469d263fa3dae0aec07866cb6f84430de1a4 |
| IBM Plex Mono | `fonts/ibm-plex-mono-latin-400-normal.woff2` | @fontsource/ibm-plex-mono 5 (https://www.jsdelivr.com/package/npm/@fontsource/ibm-plex-mono) | 08949f728dc52d528e69b1667d15c89a5686a4ee9a296ff90983985f99c380f7 |

| Licence file | SHA-256 |
| --- | --- |
| `fonts/LICENSE-instrument-serif.txt` | 129ed7618959716959f2941fdd5b49e0ad6e6c1d78726761786a00253d865521 |
| `fonts/LICENSE-hanken-grotesk.txt` | e02ccb89a86839b22feff7872ff5cc355cc0f58318d29eee20e2cf83a612f16d |
| `fonts/LICENSE-ibm-plex-mono.txt` | 23b0a9d0c6d3f140a0b77e483c5cfa6bba574325ef5cb189ed9f2fec4884533f |

## Photographs (Pixabay Content License, demo content)

Downloaded through the Pixabay API, cropped and lightly graded. No people, faces or logos. Listed in full in `IMAGES.md`.

| File | Pixabay ID | Page | Author |
| --- | --- | --- | --- |
| `assets/img/hero-dusk.webp` | 594606 | https://pixabay.com/photos/salt-lake-atacama-desert-hexagons-594606/ | TravelCoffeeBook |
| `assets/img/hero-night.webp` | 2832866 | https://pixabay.com/photos/the-atacama-desert-chile-salar-flats-2832866/ | Andrew-Art |
| `assets/img/sleeve.webp` | 2134626 | https://pixabay.com/photos/salar-uyuni-sunset-bolivia-2134626/ | israelroca |
| `assets/img/lake.webp` | 1802043 | https://pixabay.com/photos/bolivia-uyuni-salt-lake-1802043/ | otsuka88 |
| `assets/img/mist.webp` | 2583692 | https://pixabay.com/photos/desert-landscape-highland-mountain-2583692/ | StockSnap |
| `assets/img/hexagons.webp` | 2379007 | https://pixabay.com/photos/sunrise-salt-flats-landscape-flat-2379007/ | whitfieldink |

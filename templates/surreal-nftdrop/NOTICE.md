# Notices: Elsewhere (Surreal design digital edition template)

The template's own code, styles, words and drawings (`*.html`, `css/`, `js/`, `content.js`, `assets/favicon.svg`,
the window frames, shutters and shadows built in CSS by `js/art.js` and `css/site.css`) and the copied Cardzo engine
files (`engine/`) are original work for Cardzo, released under the MIT licence (`LICENSE`). The third-party
files below keep their own licences; the MIT licence does not cover them or restrict what their licences allow.

## Motion 14.6.0 (MIT)

- Files: `vendor/motion/motion.js` (UMD build, `window.Motion`), `vendor/motion/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/motion@14.6.0/dist/motion.js (downloaded 2026-10-24 into the Cardzo engine, used locally, never at runtime)
- Licence: MIT, Copyright (c) 2024 Motion B.V.
- Used for: the walk through the hero window, the sky drift in every window, the stage line, the edition map, inView reveals, the reading line and button presses.

| File | SHA-256 |
| --- | --- |
| `vendor/motion/LICENSE.md` | 1bf0dc3f7727723e5a032ed12164a47cf92c05204cb1a3485f123c24e2833ed1 |
| `vendor/motion/motion.js` | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |

## anime.js 4.5.0 (MIT)

- Files: `vendor/anime/anime.esm.min.js`, `vendor/anime/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/animejs@4.5.0/dist/bundles/anime.esm.min.js (downloaded 2026-10-24 into the Cardzo engine)
- Licence: MIT, Copyright (c) 2025 Julian Garnier
- Used for: the shutters swinging open on arrival.

| File | SHA-256 |
| --- | --- |
| `vendor/anime/anime.esm.min.js` | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |
| `vendor/anime/LICENSE.md` | 3f3e835a9952cfc2a6ca836fb95b3257c981f24fa3ef51249055acb09931897b |

## Fonts (SIL Open Font License 1.1)

Latin subsets in woff2, self-hosted from `fonts/`, licence texts next to them.

| Font | File | Package (source) | SHA-256 |
| --- | --- | --- | --- |
| Fraunces | `fonts/fraunces-latin-opsz-normal.woff2` | @fontsource-variable/fraunces 5.3.0, via the Cardzo engine | 7234ed860a9cc83045413c4faee63c960a8f2d1917adcf728119307d56e0d783 |
| Figtree | `fonts/figtree-latin-wght-normal.woff2` | @fontsource-variable/figtree 5.3.0, via the Cardzo engine | 4ba7d3d096695818fe0686be4f1e82c6b05134e18a22260336130335027462dd |
| Atkinson Hyperlegible Mono | `fonts/atkinson-hyperlegible-mono-latin-wght-normal.woff2` | google/fonts ofl/atkinsonhyperlegiblemono, via the Cardzo engine | af9e04337286f9cbbfdb66da9dbe84ddd5f0678e43591e8b82237dcf67af1e6b |
| Licence: Fraunces | `fonts/LICENSE-fraunces.txt` | | cd3384cafac6f2bddc3955273958a2e029f97027c8037ac539ef5744a77b579e |
| Licence: Figtree | `fonts/LICENSE-figtree.txt` | | ee23e6c84000126692e112ff067b456470493349f993ceaa8b4d3766dd6fad5d |
| Licence: Atkinson Hyperlegible Mono | `fonts/LICENSE-atkinson-hyperlegible-mono.txt` | | 1ebb31cf7393164f20d10c1d48406cddb5314feff8465531cf1e4ba37e9dd740 |

## Photographs (Pixabay Content License)

Seventeen demo photographs from Pixabay, downloaded through the Pixabay API. IDs, pages, authors and SHA-256 are in
`IMAGES.md`.

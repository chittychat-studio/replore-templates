# Notices: Sunfield (glass dashboard template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, the charts, flow map, gauge and
heat map drawn by `js/render.js`, and `assets/favicon.svg`) and the Cardzo engine files it uses
(`engine/tokens/base.css`, `engine/motion/motion.css`, `engine/motion/reveal.js`, `engine/motion/env.js`) are original
work for Cardzo, released under the MIT licence (`LICENSE`). The third-party files below keep their own
licences, which the MIT licence does not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

Motion runs the scroll parallax, the progress line, the section arrivals and the growing bars (`scroll`, `inView`,
`animate`); anime.js runs the load sequence (chart line, battery ring, count-up). All vendored, never loaded from a
CDN. No three.js in this template.

## Fonts (SIL Open Font License 1.1)

| Family | File | Source | SHA-256 |
| --- | --- | --- | --- |
| Manrope (variable), Copyright 2019 The Manrope Project Authors | `assets/fonts/manrope-latin-wght-normal.woff2` | @fontsource-variable/manrope 5.2.8 | a30ddcd349703aff7464c34bef3fffdff405ee50c113440d7c8693c02d210972 |

Licence texts: `assets/fonts/LICENSE-manrope.txt`. The OFL lets you embed
and bundle the fonts with sites you sell; you may not sell the font files on their own.

## Photos (Pixabay Content License)

Two photos from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API on
2026-10-24 and graded (a softened day version and a navy and amber duotone of the first). Free for commercial use;
do not sell them unaltered or as stock. IDs: 6619504 (TheOtherKev), 8244680 (Michael_Pointner). Pages in `IMAGES.md`.

| File | SHA-256 |
| --- | --- |
| `assets/img/field-day.webp` | bf1616de0ca7f8eff9af00b67d3ad9fe88fb90e1c96451417178c97d0d641f27 |
| `assets/img/field-night.webp` | e819525daa0cc6154ae7248afca368dad102f1c0295d672cea7dd89462956b46 |
| `assets/img/array-dusk.webp` | 3efc1f9bf4a9e18ab16af41938be9d42b259d3f0b98eb9b6d82ed7f40d7a84f4 |

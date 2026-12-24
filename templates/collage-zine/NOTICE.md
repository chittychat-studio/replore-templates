# Notices: Foldover (photocopy zine template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, `assets/favicon.svg`) and the
Cardzo engine file it uses (`engine/tokens/base.css`) are original work for Cardzo, released under the MIT
licence (`LICENSE`). The third-party files below keep their own licences, which the MIT licence does
not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

anime.js runs the cut-and-stamp masthead sequence; Motion runs the spread viewer turns and the scroll arrivals
(`inView`). No three.js in this template.

## Fonts (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Anton, Copyright 2020 The Anton Project Authors | `assets/fonts/anton-latin-400-normal.woff2` | @fontsource/anton 5.3.0 | d0fa07ff63dd60cbc0e2f58e29c802dca2a5ae0276c999f59c6111ab7bbaec3b |
| Courier Prime, Copyright 2015 The Courier Prime Project Authors | `assets/fonts/courier-prime-latin-400-normal.woff2` | @fontsource/courier-prime 5.3.0 | f09844e1f4fe9e67df2cc77474519e68756d559b4648278b9dd4f03c8ac9c31f |
| Courier Prime Bold | `assets/fonts/courier-prime-latin-700-normal.woff2` | @fontsource/courier-prime 5.3.0 | 5c7ae1cc9aae183453565c836b74a1b988f5f2e52b65098decb909b3930957ec |
| Courier Prime Italic | `assets/fonts/courier-prime-latin-400-italic.woff2` | @fontsource/courier-prime 5.3.0 | 84f91615090e8b84f5adfb7e5826a8ad137c7a13e3687e4bfa85c275149df60f |
| Young Serif, Copyright 2023 The Young Serif Project Authors | `assets/fonts/young-serif-latin-400-normal.woff2` | @fontsource/young-serif (via the Cardzo engine) | 6ba68b9927ad2a640d32cbea050ffc2b5d0ae6cbaa785afe470da9d6bf0ef39f |
| Bricolage Grotesque, Copyright 2022 The Bricolage Grotesque Project Authors | `assets/fonts/bricolage-grotesque-latin-opsz-normal.woff2` | @fontsource-variable/bricolage-grotesque (via the Cardzo engine) | a79fdb52d4a5c76552452f69202add96e287401fff03d3e8c0e38b4dcb5a99cd |

Licence texts sit next to each font (`assets/fonts/LICENSE-*.txt`). The OFL lets you embed and bundle the fonts with
sites you sell; you may not sell the font files on their own.

## Photos (Pixabay Content License)

Fourteen photos from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official API and
turned into halftones. Free for commercial use; do not sell them unaltered or as stock. IDs: 3273510, 2523410,
2538429, 2588995, 8037900, 7826204, 675224, 4860035, 7438412, 3116883, 5624104, 89197, 8618837, 7550171. Authors
and pages are listed in `IMAGES.md`.

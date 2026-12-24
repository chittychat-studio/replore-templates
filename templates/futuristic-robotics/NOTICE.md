# Notices: Reach (robotics template)

The template's own pages, styles, scripts and drawn art (`*.html`, `css/`, `js/`, including the point-cloud bay in
`js/cloud.js`, the heads-up display drawn over the hero video, `assets/favicon.svg` and
`assets/img/cloud-fallback.webp`) and the Cardzo engine files it uses (`engine/tokens/base.css`,
`engine/motion/motion.css`, `engine/motion/reveal.js`, `engine/motion/env.js`) are original work for Cardzo, released
under the MIT licence (`LICENSE`). The third-party files below keep their own licences, which the
MIT licence does not restrict.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/three/vendor/three/three.module.js` | three 0.186.1 | MIT, `engine/three/vendor/three/LICENSE` | https://www.npmjs.com/package/three | 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea |
| `engine/three/vendor/three/three.core.js` | three 0.186.1 | MIT, `engine/three/vendor/three/LICENSE` | https://www.npmjs.com/package/three | 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6 |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

three.js renders the point cloud; anime.js runs the calibration sequence on the hero camera; Motion runs the chart
bars, the install track and the scroll arrivals (`inView`, `animate`). All vendored, never loaded from a CDN.

## Fonts (SIL Open Font License 1.1)

| Family | File | Source | SHA-256 |
| --- | --- | --- | --- |
| Saira (variable, width and weight), Copyright 2020 The Saira Project Authors | `assets/fonts/saira-latin-standard-normal.woff2` | https://github.com/Omnibus-Type/Saira (latin subset) | d5f1ee1ce85a2f6611d76bcd98738132f4706b099dc167f02c2093a1ec5eb975 |
| IBM Plex Mono 400, Copyright 2017 IBM Corp. | `assets/fonts/ibm-plex-mono-latin-400-normal.woff2` | https://github.com/IBM/plex (latin subset) | 08949f728dc52d528e69b1667d15c89a5686a4ee9a296ff90983985f99c380f7 |
| IBM Plex Mono 500, Copyright 2017 IBM Corp. | `assets/fonts/ibm-plex-mono-latin-500-normal.woff2` | https://github.com/IBM/plex (latin subset) | 01d285447409c8a588692162439a038b8cbd7871309ee20267b0d2d91c6e8e22 |

Licence texts: `assets/fonts/LICENSE-saira.txt`, `assets/fonts/LICENSE-ibm-plex-mono.txt`. The OFL lets you embed
and bundle the fonts with sites you sell; you may not sell the font files on their own.

## Photos and video (Pixabay Content License)

One video and two photos from Pixabay (https://pixabay.com/service/license-summary/), fetched through the official
API on 2026-10-24, then cropped, graded and re-encoded. Free for commercial use; do not sell them unaltered or as
stock. IDs: 159021 (video, Dimitri_K), 2791671 (photo, jarmoluk), 3191763 (photo, emkanicepic). Pages and the
files made from each are listed in `IMAGES.md`.

| File | SHA-256 |
| --- | --- |
| `assets/video/arm.mp4` | c85bee9f9ce04e3875d3b9475298a47ef1c7a678b170903ec0eac4abfbece3cc |
| `assets/img/arm-poster.webp` | 44cd21df5d297b79c0ce8e03393fce0de05422d2a5a4433dc2250f88e91e19a1 |
| `assets/img/cell.webp` | 8d841b8d63a29a5eb513484cb0766cefa4d71083f5f0d69875d3bda20b207448 |
| `assets/img/aisle.webp` | b6f95094f5815235132ed629ea941098707a56b5d797460337dc2c597dee3fcb |

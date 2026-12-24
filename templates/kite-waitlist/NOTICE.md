# Notices

## Original work (MIT licence, see `LICENSE`)

- The template: `index.html`, `joined.html`, `updates.html`, `privacy.html`, `404.html`,
  `content.js`, `css/kite.css`, `js/site.js`, `js/enhance.js`, `js/scene-line.js`, `js/deck.js`,
  `js/motion.js`.
- The Cardzo engine in `engine/` (tokens, palettes, type pairings, motion helpers, three.js
  scenes and runner).
- The drawn pictures: `assets/favicon.svg`, the header mark, the trip itinerary fragment, the
  feature cards and the hero stills, all drawn in SVG, HTML and CSS for this template. No
  AI-generated pictures.
- The one photograph is demo content from Pixabay, listed below.
- The sample product, people, figures, dates, prices and quotes in `content.js` are fictional.

The third-party files below are included unchanged unless a change is listed. Each keeps its own
licence; the MIT licence does not cover them and does not restrict what their licences allow.
Full details, as received with the engine, are also in `engine/NOTICE.md`.

## three.js 0.186.1 (MIT)

- Files: `engine/three/vendor/three/three.module.js`, `engine/three/vendor/three/three.core.js`
- Licence: MIT, full text in `engine/three/vendor/three/LICENSE` (Copyright 2010-2026 three.js authors)
- Source: https://registry.npmjs.org/three/-/three-0.186.1.tgz (files from `build/`)
- SHA-256:
  - `three.module.js` 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea
  - `three.core.js` 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6

## three.js addons 0.186.1 (MIT)

Shipped with the engine; this template does not load them.

- Files: `engine/three/vendor/three/addons/GLTFLoader.js`, `BufferGeometryUtils.js`, `SkeletonUtils.js`
- Source: the same npm tarball, `examples/jsm/`. Change: import paths only (`'three'` to
  `'../three.module.js'`), so they load without an import map.
- SHA-256 as shipped:
  - `GLTFLoader.js` ad114074806b6d4ef28b7b3744cb19c30d4be3d2a08b178181572ec22f76ba0b
  - `BufferGeometryUtils.js` ce6b8c82f29e4ad7e8e330ce2bccd921de6c36a5c05c8f50f9a8b039596b8551
  - `SkeletonUtils.js` 6ed06893a413aea61b6031867cb145a2e6f79b92a4f70f5cb24b403c262e9308

## webgl-noise, 3D simplex noise (MIT)

- Where: the `GLSL_NOISE` string in `engine/three/kit.js` (used by the engine's glass-blob
  scene, not by this template).
- Source: https://github.com/ashima/webgl-noise, Copyright (C) 2011 Ashima Arts, Copyright (C)
  2011-2016 Stefan Gustavson. MIT; the full notice is in `engine/NOTICE.md`.

## Fonts (SIL Open Font License 1.1)

Self-hosted from `engine/fonts/`, unmodified, each with its licence text beside it
(`engine/fonts/LICENSE-*.txt`). Source: the Fontsource npm packages, version 5.3.0.
This template uses Bricolage Grotesque and Figtree; the others ship with the engine so you can
switch the type pairing with one attribute.

| Font | File | SHA-256 |
| --- | --- | --- |
| Bricolage Grotesque | `bricolage-grotesque-latin-opsz-normal.woff2` | a79fdb52d4a5c76552452f69202add96e287401fff03d3e8c0e38b4dcb5a99cd |
| Figtree | `figtree-latin-wght-normal.woff2` | 4ba7d3d096695818fe0686be4f1e82c6b05134e18a22260336130335027462dd |
| Archivo | `archivo-latin-standard-normal.woff2` | e3a28eade21a900c7155a247757f4b2834c07bb7ef07ad7efa55cebaac1e8f5e |
| Fraunces | `fraunces-latin-opsz-normal.woff2` | 7234ed860a9cc83045413c4faee63c960a8f2d1917adcf728119307d56e0d783 |
| Funnel Display | `funnel-display-latin-wght-normal.woff2` | c7d6c1438efb681269e694fe08ad84bf7f79a6b7939d495546217fcef1346802 |
| Funnel Sans | `funnel-sans-latin-wght-normal.woff2` | 478c99dc8be6e8df5baeb9c509140bc7817cb479d617d773038028da168ef3fd |
| Instrument Sans | `instrument-sans-latin-wght-normal.woff2` | 2ee17598a98d8a59e4df8152d015bec9ab8e4d5672cc0ab42bef806b568e3971 |
| Newsreader | `newsreader-latin-opsz-normal.woff2` | 6e4f2958c3a7c4a80acde4e5a679abe7e01bc1e30b92be3c7a8b696ef401d101 |
| Public Sans | `public-sans-latin-wght-normal.woff2` | 5ed4d31c988e73b258894244f209069ebe77dc7e564861954b21198b6de90d68 |
| Schibsted Grotesk | `schibsted-grotesk-latin-wght-normal.woff2` | 4c8b93f431d462c696e12b9d6a033feb3394d36e66e781357c496b95d8a75e05 |
| Young Serif | `young-serif-latin-400-normal.woff2` | 6ba68b9927ad2a640d32cbea050ffc2b5d0ae6cbaa785afe470da9d6bf0ef39f |

Copyright lines for each font are in its `engine/fonts/LICENSE-*.txt` file.

## Motion 14.6.0 (MIT)

- Files: `vendor/motion/motion.js` (the package's single-file build, `dist/motion.js`, which sets
  `globalThis.Motion`), unchanged; `vendor/motion/LICENSE.md`.
- Loaded through `js/motion.js` (Cardzo), which re-exports `animate`, `scroll` and `inView`.
- Used for: the features deck (card shuffle) and the scroll-linked photo pan.
- Licence: MIT, Copyright (c) 2024 Motion B.V. Only the free MIT package; no Motion+ code.
- Source: `npm pack motion@14.6.0` (https://registry.npmjs.org/motion/-/motion-14.6.0.tgz)
- SHA-256:
  - `motion.js` 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf
  - `LICENSE.md` 1bf0dc3f7727723e5a032ed12164a47cf92c05204cb1a3485f123c24e2833ed1

## Anime.js 4.5.0 (MIT)

- Files: `vendor/animejs/anime.esm.min.js` (the package's ES module bundle,
  `dist/bundles/anime.esm.min.js`), unchanged; `vendor/animejs/LICENSE.md`.
- Used for: drawing the links between the "how it works" steps (SVG line drawing, staggered).
- Licence: MIT, Copyright (c) 2025 Julian Garnier.
- Source: `npm pack animejs@4.5.0` (https://registry.npmjs.org/animejs/-/animejs-4.5.0.tgz)
- SHA-256:
  - `anime.esm.min.js` a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1
  - `LICENSE.md` 3f3e835a9952cfc2a6ca836fb95b3257c981f24fa3ef51249055acb09931897b

Everything else that moves is native (CSS transitions and keyframes, the Web Animations API,
view transitions) through the engine's own helpers. No GSAP.

## Photograph (Pixabay Content License)

Demo content. Replace it with your own before you publish (see `IMAGES.md`).

| File | Pixabay ID | Page | Change |
| --- | --- | --- | --- |
| `assets/photos/gate-640.webp`, `assets/photos/gate-400.webp` | 1822133 (by ClickerHappy) | https://pixabay.com/photos/airport-terminal-man-travel-1822133/ | Cropped to 4:5 (no aircraft liveries), graded to the cobalt palette (ink to cobalt to pale blue), WebP |

- SHA-256:
  - `gate-640.webp` cdf9183842ebb561b9267bac9902ef4e83ba04b3faba229ce68eae7d53b2cc93
  - `gate-400.webp` 30b7b72a6072c2f92abdecdec7f5e6337f51ca3f2d134a7c6834093afbf760dc
- Licence: Pixabay Content License (https://pixabay.com/service/license-summary/): free to use,
  no attribution required; it may not be sold or redistributed as a standalone file. It ships
  here inside the template as demo content only.

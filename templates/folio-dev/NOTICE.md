# Notices

## Original work (MIT licence, see `LICENSE`)

- The template: `index.html`, `404.html`, `content.js`, `css/folio.css`, `js/app.js`,
  `js/highlight.js` (the syntax highlighter, written for this template), `js/enhance.js`,
  `js/scene-wave-mark.js`.
- The Cardzo engine in `engine/` (tokens, motion helpers, three.js scenes and runner), plus the
  theme added for this template, `engine/tokens/themes/harbour.css`.
- All images in `assets/`: the eight project covers, the portrait placeholder, the favicon and
  the two hero stills (`assets/scenes/wave-mark-3x1.svg`, `wave-mark-4x3.svg`). They are drawn in
  SVG for this template; the hero stills are computed from the same camera, swell and mark
  maths as `js/scene-wave-mark.js`. The sample CV (`assets/cv/nadia-rahimi-cv.pdf`) is generated
  text. No stock photography, no found images, no AI-generated pictures.
- The sample person, clients, figures and quotes in `content.js` are fictional.

The third-party files below are included unchanged unless a change is listed. Each keeps its
own licence; the MIT licence does not cover them and does not restrict what their licences
allow. Full details, as received with the engine, are also in `engine/NOTICE.md`.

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
  scene, not by this template's hero).
- Source: https://github.com/ashima/webgl-noise, Copyright (C) 2011 Ashima Arts, Copyright (C)
  2011-2016 Stefan Gustavson. MIT; the full notice is in `engine/NOTICE.md`.

## Fonts (SIL Open Font License 1.1)

Self-hosted from `engine/fonts/`, unmodified, each with its licence text beside it
(`engine/fonts/LICENSE-*.txt`). Source: the Fontsource npm packages, version 5.3.0.
This template uses Funnel Display and Funnel Sans; the others ship with the engine so you can
switch the type pairing with one attribute.

| Font | File | SHA-256 |
| --- | --- | --- |
| Funnel Display, Copyright 2023 The Funnel Project Authors | `funnel-display-latin-wght-normal.woff2` | c7d6c1438efb681269e694fe08ad84bf7f79a6b7939d495546217fcef1346802 |
| Funnel Sans, Copyright 2023 The Funnel Project Authors | `funnel-sans-latin-wght-normal.woff2` | 478c99dc8be6e8df5baeb9c509140bc7817cb479d617d773038028da168ef3fd |
| Archivo, Copyright 2020 The Archivo Project Authors | `archivo-latin-standard-normal.woff2` | e3a28eade21a900c7155a247757f4b2834c07bb7ef07ad7efa55cebaac1e8f5e |
| Bricolage Grotesque, Copyright 2022 The Bricolage Grotesque Project Authors | `bricolage-grotesque-latin-opsz-normal.woff2` | a79fdb52d4a5c76552452f69202add96e287401fff03d3e8c0e38b4dcb5a99cd |
| Figtree, Copyright 2022 The Figtree Project Authors | `figtree-latin-wght-normal.woff2` | 4ba7d3d096695818fe0686be4f1e82c6b05134e18a22260336130335027462dd |
| Fraunces, Copyright 2020 The Fraunces Project Authors | `fraunces-latin-opsz-normal.woff2` | 7234ed860a9cc83045413c4faee63c960a8f2d1917adcf728119307d56e0d783 |
| Instrument Sans, Copyright 2022 The Instrument Sans Project Authors | `instrument-sans-latin-wght-normal.woff2` | 2ee17598a98d8a59e4df8152d015bec9ab8e4d5672cc0ab42bef806b568e3971 |
| Newsreader, Copyright 2020 The Newsreader Project Authors | `newsreader-latin-opsz-normal.woff2` | 6e4f2958c3a7c4a80acde4e5a679abe7e01bc1e30b92be3c7a8b696ef401d101 |
| Public Sans, Copyright 2015 The Public Sans Project Authors | `public-sans-latin-wght-normal.woff2` | 5ed4d31c988e73b258894244f209069ebe77dc7e564861954b21198b6de90d68 |
| Schibsted Grotesk, Copyright 2023 The Schibsted-Grotesk Project Authors | `schibsted-grotesk-latin-wght-normal.woff2` | 4c8b93f431d462c696e12b9d6a033feb3394d36e66e781357c496b95d8a75e05 |
| Young Serif, Copyright 2023 The Young Serif Project Authors | `young-serif-latin-400-normal.woff2` | 6ba68b9927ad2a640d32cbea050ffc2b5d0ae6cbaa785afe470da9d6bf0ef39f |

The OFL lets you use, bundle and sell the fonts as part of a website. You cannot sell the font
files on their own.

## Motion 14.6.0 (MIT)

- File: `engine/vendor/motion/motion.js` (UMD build, gives `window.Motion`), licence `engine/vendor/motion/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/motion@14.6.0/dist/motion.js (downloaded 2026-10-24; never loaded from a CDN at runtime)
- Copyright (c) 2024 Motion B.V.
- Used for the scroll-driven layer only (`js/scroll-motion.js`: inView reveals and scroll-linked motion).

| File | SHA-256 |
| --- | --- |
| `motion.js` | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `LICENSE.md` | 1bf0dc3f7727723e5a032ed12164a47cf92c05204cb1a3485f123c24e2833ed1 |

## Not included

No other animation library, no analytics, no tracker, no runtime CDN. Code blocks use the visitor's
own monospace font (a system font stack), so no monospace font file is shipped.

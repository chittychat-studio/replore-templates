# Notices

Orbit's own code, styles and artwork (everything under `src/` except the files listed below as
third party) is original work for Cardzo, released under the MIT licence in `LICENSE`.
That includes the Cardzo engine copy in `src/engine/` (tokens, motion helpers, `three/kit.js`,
`three/runner.js`, `three/scene.css`, `three/scenes/`), the 3D scene `src/scenes/pour-over-set.js`
and every drawing in `src/components/art.tsx`.

The third-party files below are included unchanged unless a change is listed. Each keeps its own
licence; the MIT licence does not cover them and does not restrict what their licences allow.

## three.js 0.186.1 (MIT)

- Files: `src/engine/three/vendor/three/three.module.js`, `src/engine/three/vendor/three/three.core.js`
- Licence: MIT, full text in `src/engine/three/vendor/three/LICENSE` (Copyright 2010-2026 three.js authors)
  - `LICENSE` SHA-256 8b378ebe60e2fe500158cb0ac71cb5e8b7d92953c2abcc63a0eb90499653b5bc
- Source: https://registry.npmjs.org/three/-/three-0.186.1.tgz (npm tarball, files from `build/`)
- Tarball integrity (npm registry): sha512-blFeqb49wRCSGUGj7gtpfnSGHy2lwDk94RhUmS1c/hTby70kvChbWpkJ4Pm1390LqzzvTmzgXKHPEafJwCb8jA==
- SHA-256:
  - `three.module.js` 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea
  - `three.core.js` 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6

## three.js addons 0.186.1 (MIT)

- Files: `src/engine/three/vendor/three/addons/BufferGeometryUtils.js`, `GLTFLoader.js`, `SkeletonUtils.js`
- Source: the same npm tarball, `examples/jsm/utils/BufferGeometryUtils.js`,
  `examples/jsm/loaders/GLTFLoader.js`, `examples/jsm/utils/SkeletonUtils.js`
- Licence: MIT (three.js authors), same `LICENSE` file.
- Change: import paths only (`'three'` to `'../three.module.js'`, `'../utils/X.js'` to `'./X.js'`).
- SHA-256 of the originals:
  - `BufferGeometryUtils.js` 9fb63427ce6641fa14fd0baff9cc4d1b5f9c3d85fd084bf2e90e803c44ec1797
  - `GLTFLoader.js` 131c0f78c01d19368ae495caa65b3adaa10487810a36a05bb5901b769a35ac16
  - `SkeletonUtils.js` b1632a703206c3d830de9fcbe515696770d04b71a15ee6b50afa6d2c3298c86f
- SHA-256 as shipped:
  - `BufferGeometryUtils.js` ce6b8c82f29e4ad7e8e330ce2bccd921de6c36a5c05c8f50f9a8b039596b8551
  - `GLTFLoader.js` ad114074806b6d4ef28b7b3744cb19c30d4be3d2a08b178181572ec22f76ba0b
  - `SkeletonUtils.js` 6ed06893a413aea61b6031867cb145a2e6f79b92a4f70f5cb24b403c262e9308
- Orbit uses `BufferGeometryUtils.mergeVertices` (to weld the dripper's pleated surface).
  `GLTFLoader` and `SkeletonUtils` are only loaded by the engine's `product-turntable` scene, which
  Orbit ships but does not use.

## webgl-noise, 3D simplex noise (MIT)

- Where: the `GLSL_NOISE` string in `src/engine/three/kit.js` (used by the engine's glass-blob scene,
  not by Orbit's pages).
- Source: https://github.com/ashima/webgl-noise (`src/noise3D.glsl`). Copyright (C) 2011 Ashima Arts.
  Copyright (C) 2011-2016 by Stefan Gustavson. MIT licence; the full text is in the engine's
  `NOTICE.md` and is reproduced in the header comment above the string.

## Fonts (SIL Open Font License 1.1)

Unmodified latin-subset woff2 builds published by Fontsource on the npm registry. The OFL lets you
use, embed, bundle and sell the fonts with websites and software; you cannot sell the font files
on their own.

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Funnel Display (variable: wght), Copyright 2023 The Funnel Project Authors | `src/engine/fonts/funnel-display-latin-wght-normal.woff2` | @fontsource-variable/funnel-display 5.3.0 | c7d6c1438efb681269e694fe08ad84bf7f79a6b7939d495546217fcef1346802 |
| Funnel Sans (variable: wght), Copyright 2023 The Funnel Project Authors | `src/engine/fonts/funnel-sans-latin-wght-normal.woff2` | @fontsource-variable/funnel-sans 5.3.0 | 478c99dc8be6e8df5baeb9c509140bc7817cb479d617d773038028da168ef3fd |

Licence texts: `src/engine/fonts/LICENSE-funnel-display.txt`
(SHA-256 0a5657602834003a3c4e41cdf23c2862ab343cf005c6335381a75385290e0c1e) and
`src/engine/fonts/LICENSE-funnel-sans.txt`
(SHA-256 d9ab159dc929ab220993a8cd08dd13138dfe1d55699427415174cf435c0c67fe).

## npm dependencies (installed, not included)

Pinned in `package.json`: next 16.4.6, react 19.3.1, react-dom 19.3.1 (MIT); tailwindcss and
@tailwindcss/postcss 4.3.3 (MIT); typescript 5.9.3 (Apache-2.0); eslint 9.39.5 and
eslint-config-next 16.4.6 (MIT); @types packages (MIT). They are downloaded by `npm install` and are
not part of the files you receive.

## Motion: no animation library

All motion uses browser features: CSS transitions and keyframes, `@starting-style`, the Web
Animations API, IntersectionObserver, the View Transitions API, and three.js for the one 3D scene.
No GSAP and no other animation library.

## Imagery

No photographs or third-party images. Every picture is drawn in SVG or rendered by three.js from
this template's code; see `IMAGES.md`.

## Guidance followed (no files included)

Impeccable (https://github.com/pbakaus/impeccable, Apache-2.0), taste-skill
(https://github.com/Leonxlnx/taste-skill, MIT) and Emil Kowalski's skills
(https://github.com/emilkowalski/skills, MIT): written guidance only. No code or files from those
projects are included.

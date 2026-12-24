# Notices

The template's own code, styles and artwork (everything under `src/` except the files listed
below, and every SVG under `public/`) is original work for Cardzo, released under the MIT
licence in `LICENSE`. That includes the copied Cardzo template engine in `src/engine/`
(tokens, motion helpers, `three/kit.js`, `three/runner.js`, `three/scene.css`, `three/scenes/`,
`tokens/check_contrast.py`), the `obra` palette (`src/engine/tokens/themes/obra.css`) and the
`.d.ts` type files next to the engine modules.

The third-party files below are included unchanged unless a change is listed. Each keeps its own
licence; the MIT licence does not cover them and does not restrict what their own
licences allow.

## three.js 0.186.1 (MIT)

- Files: `src/engine/three/vendor/three/three.module.js`, `src/engine/three/vendor/three/three.core.js`
- Licence: MIT, full text in `src/engine/three/vendor/three/LICENSE` (Copyright 2010-2026 three.js authors)
- Source: https://registry.npmjs.org/three/-/three-0.186.1.tgz (files from `build/`)
- Integrity of the tarball (npm registry): sha512-blFeqb49wRCSGUGj7gtpfnSGHy2lwDk94RhUmS1c/hTby70kvChbWpkJ4Pm1390LqzzvTmzgXKHPEafJwCb8jA==
- SHA-256:
  - `three.module.js` 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea
  - `three.core.js` 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6
  - `LICENSE` 8b378ebe60e2fe500158cb0ac71cb5e8b7d92953c2abcc63a0eb90499653b5bc

## three.js addons 0.186.1 (MIT)

- Files: `src/engine/three/vendor/three/addons/GLTFLoader.js`, `BufferGeometryUtils.js`, `SkeletonUtils.js`
- Source: the same tarball, `examples/jsm/loaders/GLTFLoader.js`, `examples/jsm/utils/BufferGeometryUtils.js`,
  `examples/jsm/utils/SkeletonUtils.js`. Licence: MIT (three.js authors), same `LICENSE` file.
- Change: import paths only (`'three'` to `'../three.module.js'`, `'../utils/X.js'` to `'./X.js'`).
- Not used by this template's pages; shipped because the engine's scene runner can load the
  product-turntable scene. Never downloaded by a visitor unless that scene is mounted.
- SHA-256 of the files as shipped:
  - `GLTFLoader.js` ad114074806b6d4ef28b7b3744cb19c30d4be3d2a08b178181572ec22f76ba0b
  - `BufferGeometryUtils.js` ce6b8c82f29e4ad7e8e330ce2bccd921de6c36a5c05c8f50f9a8b039596b8551
  - `SkeletonUtils.js` 6ed06893a413aea61b6031867cb145a2e6f79b92a4f70f5cb24b403c262e9308
- SHA-256 of the original files: `GLTFLoader.js` 131c0f78c01d19368ae495caa65b3adaa10487810a36a05bb5901b769a35ac16,
  `BufferGeometryUtils.js` 9fb63427ce6641fa14fd0baff9cc4d1b5f9c3d85fd084bf2e90e803c44ec1797,
  `SkeletonUtils.js` b1632a703206c3d830de9fcbe515696770d04b71a15ee6b50afa6d2c3298c86f

## webgl-noise, 3D simplex noise (MIT)

- Where: the `GLSL_NOISE` string in `src/engine/three/kit.js` (used only by the glass-blob scene,
  which this template does not mount).
- Source: https://github.com/ashima/webgl-noise (`src/noise3D.glsl`), Copyright (C) 2011 Ashima Arts,
  Copyright (C) 2011-2016 Stefan Gustavson. MIT licence; full text in the engine's `NOTICE.md`
  and reproduced here:

  > Permission is hereby granted, free of charge, to any person obtaining a copy of this software
  > and associated documentation files (the "Software"), to deal in the Software without
  > restriction, including without limitation the rights to use, copy, modify, merge, publish,
  > distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the
  > Software is furnished to do so, subject to the following conditions: The above copyright
  > notice and this permission notice shall be included in all copies or substantial portions of
  > the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.

## Archivo (SIL Open Font License 1.1)

- File: `src/engine/fonts/archivo-latin-standard-normal.woff2` (variable: weight and width),
  Copyright 2020 The Archivo Project Authors
- Package: @fontsource-variable/archivo 5.3.0, https://registry.npmjs.org/@fontsource-variable/archivo/-/archivo-5.3.0.tgz
- Licence text: `src/engine/fonts/LICENSE-archivo.txt` (SHA-256 c3c8402eec0e31dc9a76851235b1c02a0bb821488b2db8e35bcc2ab60ca8fc2b)
- SHA-256: e3a28eade21a900c7155a247757f4b2834c07bb7ef07ad7efa55cebaac1e8f5e
- The OFL lets you use, embed and bundle the font with websites you sell; you cannot sell the
  font file on its own.

## npm packages (installed by you, not shipped in this folder)

| Package | Version | Licence | Source |
| --- | --- | --- | --- |
| astro | 5.18.2 | MIT | https://www.npmjs.com/package/astro |
| @astrojs/check | 0.9.12 | MIT | https://www.npmjs.com/package/@astrojs/check |
| typescript | 5.9.3 | Apache-2.0 | https://www.npmjs.com/package/typescript |

## Images

Every image under `public/` is an original SVG drawn for this template (flat shapes, no traced or
copied artwork, no photographs). See `IMAGES.md`. No stock or third-party images are included.

## Motion

No animation library. All motion uses CSS transitions and keyframes, CSS scroll-driven
animations, the Web Animations API and the View Transitions API. No GSAP.

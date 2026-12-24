# Notices

The engine's own code and styles (`tokens/`, `motion/`, `three/kit.js`, `three/runner.js`,
`three/scene.css`, `three/scenes/`, `demo/`) are original work for Cardzo, part of each
template under the MIT licence (`LICENSE`).

The third-party files below are included unchanged unless a change is listed. Each keeps its own
licence; the MIT licence does not cover them and does not restrict what their own
licences allow.

## three.js 0.186.1 (MIT)

- Files: `three/vendor/three/three.module.js`, `three/vendor/three/three.core.js`
- Licence: MIT, full text in `three/vendor/three/LICENSE` (Copyright 2010-2026 three.js authors)
- Source: https://registry.npmjs.org/three/-/three-0.186.1.tgz (npm tarball, files from `build/`),
  the same build already vendored in the portfolio starter.
- Tarball integrity checked against the npm registry: sha512-blFeqb49wRCSGUGj7gtpfnSGHy2lwDk94RhUmS1c/hTby70kvChbWpkJ4Pm1390LqzzvTmzgXKHPEafJwCb8jA==
- SHA-256:
  - `three.module.js` 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea
  - `three.core.js` 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6

## three.js addons 0.186.1 (MIT)

- Files: `three/vendor/three/addons/GLTFLoader.js`, `BufferGeometryUtils.js`, `SkeletonUtils.js`
- Source: the same npm tarball, `examples/jsm/loaders/GLTFLoader.js`,
  `examples/jsm/utils/BufferGeometryUtils.js`, `examples/jsm/utils/SkeletonUtils.js`
- Licence: MIT (three.js authors), same `LICENSE` file.
- Change: import paths only, so the files load without an import map or bundler
  (`'three'` to `'../three.module.js'`, `'../utils/X.js'` to `'./X.js'`). No other change.
- SHA-256 of the original files:
  - `GLTFLoader.js` 131c0f78c01d19368ae495caa65b3adaa10487810a36a05bb5901b769a35ac16
  - `BufferGeometryUtils.js` 9fb63427ce6641fa14fd0baff9cc4d1b5f9c3d85fd084bf2e90e803c44ec1797
  - `SkeletonUtils.js` b1632a703206c3d830de9fcbe515696770d04b71a15ee6b50afa6d2c3298c86f
- SHA-256 of the files as shipped (after the import change):
  - `GLTFLoader.js` ad114074806b6d4ef28b7b3744cb19c30d4be3d2a08b178181572ec22f76ba0b
  - `BufferGeometryUtils.js` ce6b8c82f29e4ad7e8e330ce2bccd921de6c36a5c05c8f50f9a8b039596b8551
  - `SkeletonUtils.js` 6ed06893a413aea61b6031867cb145a2e6f79b92a4f70f5cb24b403c262e9308

## webgl-noise, 3D simplex noise (MIT)

- Where: the `GLSL_NOISE` string in `three/kit.js`, used by `three/scenes/glass-blob.js`.
- Source: https://github.com/ashima/webgl-noise (`src/noise3D.glsl`), by Ashima Arts and Stefan
  Gustavson. Reproduced as a JavaScript string; the algorithm and constants are theirs.
- Licence (MIT):

  > Copyright (C) 2011 Ashima Arts. Copyright (C) 2011-2016 by Stefan Gustavson.
  >
  > Permission is hereby granted, free of charge, to any person obtaining a copy of this software
  > and associated documentation files (the "Software"), to deal in the Software without
  > restriction, including without limitation the rights to use, copy, modify, merge, publish,
  > distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the
  > Software is furnished to do so, subject to the following conditions:
  >
  > The above copyright notice and this permission notice shall be included in all copies or
  > substantial portions of the Software.
  >
  > THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
  > BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
  > NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
  > DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  > OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Fonts (SIL Open Font License 1.1)

All files are the unmodified latin-subset woff2 builds published by Fontsource on the npm
registry (the packaged form of the fontsource GitHub project; the google/fonts repository holds
TTF only). Each tarball's sha512 integrity was checked against the registry before extraction.
Licence texts are in `fonts/LICENSE-<family>.txt`. The OFL lets you use, embed, bundle and sell
the fonts with software and websites; you cannot sell the font files on their own.

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Fraunces (variable: wght, opsz), Copyright 2020 The Fraunces Project Authors | `fonts/fraunces-latin-opsz-normal.woff2` | @fontsource-variable/fraunces 5.3.0 | 7234ed860a9cc83045413c4faee63c960a8f2d1917adcf728119307d56e0d783 |
| Instrument Sans (variable: wght), Copyright 2022 The Instrument Sans Project Authors | `fonts/instrument-sans-latin-wght-normal.woff2` | @fontsource-variable/instrument-sans 5.3.0 | 2ee17598a98d8a59e4df8152d015bec9ab8e4d5672cc0ab42bef806b568e3971 |
| Newsreader (variable: wght, opsz), Copyright 2020 The Newsreader Project Authors | `fonts/newsreader-latin-opsz-normal.woff2` | @fontsource-variable/newsreader 5.3.0 | 6e4f2958c3a7c4a80acde4e5a679abe7e01bc1e30b92be3c7a8b696ef401d101 |
| Schibsted Grotesk (variable: wght), Copyright 2023 The Schibsted-Grotesk Project Authors | `fonts/schibsted-grotesk-latin-wght-normal.woff2` | @fontsource-variable/schibsted-grotesk 5.3.0 | 4c8b93f431d462c696e12b9d6a033feb3394d36e66e781357c496b95d8a75e05 |
| Bricolage Grotesque (variable: wght, opsz), Copyright 2022 The Bricolage Grotesque Project Authors | `fonts/bricolage-grotesque-latin-opsz-normal.woff2` | @fontsource-variable/bricolage-grotesque 5.3.0 | a79fdb52d4a5c76552452f69202add96e287401fff03d3e8c0e38b4dcb5a99cd |
| Figtree (variable: wght), Copyright 2022 The Figtree Project Authors | `fonts/figtree-latin-wght-normal.woff2` | @fontsource-variable/figtree 5.3.0 | 4ba7d3d096695818fe0686be4f1e82c6b05134e18a22260336130335027462dd |
| Archivo (variable: wght, wdth), Copyright 2020 The Archivo Project Authors | `fonts/archivo-latin-standard-normal.woff2` | @fontsource-variable/archivo 5.3.0 | e3a28eade21a900c7155a247757f4b2834c07bb7ef07ad7efa55cebaac1e8f5e |
| Funnel Display (variable: wght), Copyright 2023 The Funnel Project Authors | `fonts/funnel-display-latin-wght-normal.woff2` | @fontsource-variable/funnel-display 5.3.0 | c7d6c1438efb681269e694fe08ad84bf7f79a6b7939d495546217fcef1346802 |
| Funnel Sans (variable: wght), Copyright 2023 The Funnel Project Authors | `fonts/funnel-sans-latin-wght-normal.woff2` | @fontsource-variable/funnel-sans 5.3.0 | 478c99dc8be6e8df5baeb9c509140bc7817cb479d617d773038028da168ef3fd |
| Young Serif (400), Copyright 2023 The Young Serif Project Authors | `fonts/young-serif-latin-400-normal.woff2` | @fontsource/young-serif 5.3.0 | 6ba68b9927ad2a640d32cbea050ffc2b5d0ae6cbaa785afe470da9d6bf0ef39f |
| Public Sans (variable: wght), Copyright 2015 The Public Sans Project Authors | `fonts/public-sans-latin-wght-normal.woff2` | @fontsource-variable/public-sans 5.3.0 | 5ed4d31c988e73b258894244f209069ebe77dc7e564861954b21198b6de90d68 |

Package tarballs: `https://registry.npmjs.org/<package>/-/<name>-5.3.0.tgz`.

## Motion 14.6.0 (MIT)

- File: `engine/vendor/motion/motion.js` (UMD build, gives `window.Motion`), licence `engine/vendor/motion/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/motion@14.6.0/dist/motion.js (downloaded 2026-10-24; never loaded from a CDN at runtime)
- Copyright (c) 2024 Motion B.V.
- Used for the scroll-driven layer only (`js/scroll-motion.js`: inView reveals and scroll-linked motion).

| File | SHA-256 |
| --- | --- |
| `motion.js` | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `LICENSE.md` | 1bf0dc3f7727723e5a032ed12164a47cf92c05204cb1a3485f123c24e2833ed1 |

## Other motion

The engine's own motion files use browser features only: CSS transitions and keyframes, the Web
Animations API, CSS scroll-driven animations with an IntersectionObserver fallback, and the View
Transitions API.

## Guidance followed (no files included)

The engine was written to the written guidance of: Impeccable (https://github.com/pbakaus/impeccable,
Apache-2.0) for colour roles, type, motion purpose and the craft floor; taste-skill
(https://github.com/Leonxlnx/taste-skill, MIT) for removing generated-page tells and for its
motion tokens; and Emil Kowalski's skills (https://github.com/emilkowalski/skills, MIT),
`emil-design-eng` and `animation-performance`, for easing, durations, interruptibility and frame
cost. No code or files from those projects are included.

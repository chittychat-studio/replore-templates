# Notices

The template's own code, styles and content, and the Cardzo engine files under `src/engine/`
(`tokens/`, `motion/`, `three/kit.js`, `three/runner.js`, `three/scene.css`, `three/scenes/`), are
original work for Cardzo, released under the MIT licence (`LICENSE`).

Changes to engine files for this template: `three/scenes/aurora-mark.js` is a new scene written
for this template on the engine kit (after the engine's particle-field-morph); `three/runner.js`
lists only that one scene (the full engine lists nine); `tokens/themes/aurora.css` is new for this template;
`*.d.ts` files were added next to the motion and runner modules so TypeScript can import them.

The third-party files below are included unchanged. Each keeps its own licence; the MIT
licence does not cover them and does not restrict what their own licences allow.

## three.js 0.186.1 (MIT)

- Files: `src/engine/three/vendor/three/three.module.js`, `src/engine/three/vendor/three/three.core.js`
- Licence: MIT, full text in `src/engine/three/vendor/three/LICENSE` (Copyright 2010-2026 three.js authors)
- Source: https://registry.npmjs.org/three/-/three-0.186.1.tgz (npm tarball, files from `build/`)
- Tarball integrity (npm registry): sha512-blFeqb49wRCSGUGj7gtpfnSGHy2lwDk94RhUmS1c/hTby70kvChbWpkJ4Pm1390LqzzvTmzgXKHPEafJwCb8jA==
- SHA-256:
  - `three.module.js` 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea
  - `three.core.js` 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6
  - `LICENSE` 8b378ebe60e2fe500158cb0ac71cb5e8b7d92953c2abcc63a0eb90499653b5bc

## webgl-noise, 3D simplex noise (MIT)

- Where: the `GLSL_NOISE` string in `src/engine/three/kit.js` (shared engine kit; this template's
  scene does not use it).
- Source: https://github.com/ashima/webgl-noise (`src/noise3D.glsl`), by Ashima Arts and Stefan
  Gustavson. Reproduced as a JavaScript string; the algorithm and constants are theirs.
- Licence: MIT. Copyright (C) 2011 Ashima Arts. Copyright (C) 2011-2016 by Stefan Gustavson.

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

Unmodified latin-subset woff2 builds published by Fontsource on the npm registry. Licence texts
are in `src/engine/fonts/LICENSE-<family>.txt`. The OFL lets you use, embed, bundle and sell the
fonts with software and websites; you cannot sell the font files on their own.

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Funnel Display (variable: wght), Copyright 2023 The Funnel Project Authors | `src/engine/fonts/funnel-display-latin-wght-normal.woff2` | @fontsource-variable/funnel-display 5.3.0 | c7d6c1438efb681269e694fe08ad84bf7f79a6b7939d495546217fcef1346802 |
| Funnel Sans (variable: wght), Copyright 2023 The Funnel Project Authors | `src/engine/fonts/funnel-sans-latin-wght-normal.woff2` | @fontsource-variable/funnel-sans 5.3.0 | 478c99dc8be6e8df5baeb9c509140bc7817cb479d617d773038028da168ef3fd |

Licence files: `LICENSE-funnel-display.txt` 0a5657602834003a3c4e41cdf23c2862ab343cf005c6335381a75385290e0c1e,
`LICENSE-funnel-sans.txt` d9ab159dc929ab220993a8cd08dd13138dfe1d55699427415174cf435c0c67fe.

Package tarballs: `https://registry.npmjs.org/@fontsource-variable/<family>/-/<family>-5.3.0.tgz`.

## npm packages (installed, not vendored)

Pinned in `package.json`, installed by `npm install`, not shipped in this folder:
next 16.4.6, react 19.3.1, react-dom 19.3.1 (MIT); tailwindcss and @tailwindcss/postcss 4.3.3
(MIT); typescript 5.9.3 (Apache-2.0); eslint 9.39.5 and eslint-config-next 16.4.6 (MIT);
@types/node, @types/react, @types/react-dom (MIT).

## Images

None from third parties. Every picture on the site is drawn in SVG or HTML and CSS for this
template, or rendered live with three.js (see `IMAGES.md`).

## Motion

No animation library. CSS transitions and keyframes, the Web Animations API, IntersectionObserver
and the View Transitions API only.

## Guidance followed (no files included)

Impeccable (https://github.com/pbakaus/impeccable, Apache-2.0), taste-skill
(https://github.com/Leonxlnx/taste-skill, MIT) and Emil Kowalski's skills
(https://github.com/emilkowalski/skills, MIT). No code or files from those projects are included.

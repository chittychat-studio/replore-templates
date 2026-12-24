# Notices

Quorum (summit-event) is a Cardzo template. Its own code, styles, copy, drawings and data
(everything under `src/` except the third-party files listed below, plus `public/`) are original
work for Cardzo, released under the MIT licence in `LICENSE`.

That includes the parts copied from the Cardzo template engine into `src/engine/`
(`tokens/`, `motion/`, `three/kit.js`, `three/runner.js`, `three/scene.css`,
`three/scenes/orbit-rings.js`), and the hero scene in `src/scenes/`, which is adapted from the
engine's `orbit-rings` scene.

The third-party files below are included unchanged. Each keeps its own licence; the MIT
licence does not cover them and does not restrict what their own licences allow.

## three.js 0.186.1 (MIT)

- Files: `src/engine/three/vendor/three/three.module.js`, `src/engine/three/vendor/three/three.core.js`
- Licence: MIT, full text in `src/engine/three/vendor/three/LICENSE` (Copyright 2010-2026 three.js authors)
- Source: https://registry.npmjs.org/three/-/three-0.186.1.tgz (npm tarball, files from `build/`)
- Tarball integrity, checked against the npm registry when the engine vendored it:
  sha512-blFeqb49wRCSGUGj7gtpfnSGHy2lwDk94RhUmS1c/hTby70kvChbWpkJ4Pm1390LqzzvTmzgXKHPEafJwCb8jA==
- SHA-256:
  - `three.module.js` 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea
  - `three.core.js` 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6
  - `LICENSE` 8b378ebe60e2fe500158cb0ac71cb5e8b7d92953c2abcc63a0eb90499653b5bc

## Archivo (SIL Open Font License 1.1)

- File: `src/engine/fonts/archivo-latin-standard-normal.woff2` (variable: weight 100 to 900,
  width 62% to 125%; latin subset)
- Copyright 2020 The Archivo Project Authors (https://github.com/Omnibus-Type/Archivo)
- Package: @fontsource-variable/archivo 5.3.0,
  https://registry.npmjs.org/@fontsource-variable/archivo/-/archivo-5.3.0.tgz (unmodified)
- Licence: SIL Open Font License 1.1, full text in `src/engine/fonts/LICENSE-archivo.txt`.
  The OFL lets you use, embed and bundle the font in websites and software, including ones you
  sell; you may not sell the font file on its own.
- SHA-256:
  - `archivo-latin-standard-normal.woff2` e3a28eade21a900c7155a247757f4b2834c07bb7ef07ad7efa55cebaac1e8f5e
  - `LICENSE-archivo.txt` c3c8402eec0e31dc9a76851235b1c02a0bb821488b2db8e35bcc2ab60ca8fc2b

## Build dependencies (installed by npm, not shipped in this folder)

| Package | Version | Licence | Source |
| --- | --- | --- | --- |
| astro | 5.18.2 | MIT | https://www.npmjs.com/package/astro |
| @astrojs/check | 0.9.12 | MIT | https://www.npmjs.com/package/@astrojs/check |
| typescript | 5.9.3 | Apache-2.0 | https://www.npmjs.com/package/typescript |

Astro bundles the site at build time; none of its runtime is shipped to visitors except the
small amount of code it generates for the page scripts.

## Motion: no animation library

All interface motion uses browser features only: CSS transitions and keyframes, the Web
Animations API, IntersectionObserver and cross-document View Transitions. three.js draws the one
hero scene. No GSAP and no other animation library is included or required.

## Images

No photographs or third-party images are included. Every picture on the site is drawn in code:
see `IMAGES.md`.

## Guidance followed (no files included)

Designed to the written guidance of Impeccable (https://github.com/pbakaus/impeccable,
Apache-2.0), taste-skill (https://github.com/Leonxlnx/taste-skill, MIT) and Emil Kowalski's
skills (https://github.com/emilkowalski/skills, MIT): `emil-design-eng`, `review-animations`,
`animation-performance` and `break-ui`. No code or files from those projects are included.

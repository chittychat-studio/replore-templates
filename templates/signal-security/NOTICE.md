# Notices

Ward (signal-security) is a Cardzo template. Its own code, styles, copy, drawings and data
(everything under `src/` except the third-party files listed below, plus `public/`) are original
work for Cardzo, released under the MIT licence in `LICENSE`.

That includes the parts copied from the Cardzo template engine into `src/engine/`
(`tokens/`, `motion/`, `three/kit.js`, `three/runner.js`, `three/scene.css`,
`three/scenes/wave-grid.js`), the template's own theme and type pairing
(`tokens/themes/signal.css`, `tokens/type/signal.css`), and the hero scene in `src/scenes/`,
which is adapted from the engine's `wave-grid` scene.

The third-party files below are included unchanged. Each keeps its own licence; the MIT
licence does not cover them and does not restrict what their own licences allow.

## three.js 0.186.1 (MIT)

- Files: `src/engine/three/vendor/three/three.module.js`, `src/engine/three/vendor/three/three.core.js`
- Licence: MIT, full text in `src/engine/three/vendor/three/LICENSE` (Copyright 2010-2026 three.js authors)
- Source: https://registry.npmjs.org/three/-/three-0.186.1.tgz (npm tarball, files from `build/`)
- SHA-256:
  - `three.module.js` 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea
  - `three.core.js` 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6
  - `LICENSE` 8b378ebe60e2fe500158cb0ac71cb5e8b7d92953c2abcc63a0eb90499653b5bc

## Public Sans (SIL Open Font License 1.1)

- File: `src/engine/fonts/public-sans-latin-wght-normal.woff2` (variable: weight 100 to 900; latin subset)
- Copyright 2015 The Public Sans Project Authors (https://github.com/uswds/public-sans)
- Package: @fontsource-variable/public-sans 5.3.0,
  https://registry.npmjs.org/@fontsource-variable/public-sans/-/public-sans-5.3.0.tgz (unmodified)
- Licence: SIL Open Font License 1.1, full text in `src/engine/fonts/LICENSE-public-sans.txt`
- SHA-256:
  - `public-sans-latin-wght-normal.woff2` 5ed4d31c988e73b258894244f209069ebe77dc7e564861954b21198b6de90d68
  - `LICENSE-public-sans.txt` 705a497c781f6463ff819abb513bb495f3fb05256f1d20321e3275813c0bafa5

## Instrument Sans (SIL Open Font License 1.1)

- File: `src/engine/fonts/instrument-sans-latin-wght-normal.woff2` (variable: weight 400 to 700; latin subset)
- Copyright 2022 The Instrument Sans Project Authors (https://github.com/Instrument/instrument-sans)
- Package: @fontsource-variable/instrument-sans 5.3.0,
  https://registry.npmjs.org/@fontsource-variable/instrument-sans/-/instrument-sans-5.3.0.tgz (unmodified)
- Licence: SIL Open Font License 1.1, full text in `src/engine/fonts/LICENSE-instrument-sans.txt`
- SHA-256:
  - `instrument-sans-latin-wght-normal.woff2` 2ee17598a98d8a59e4df8152d015bec9ab8e4d5672cc0ab42bef806b568e3971
  - `LICENSE-instrument-sans.txt` c27a3c53c3beed7f5c26853afa15991478ff7145d3754a36b0382f84e10c0d03

The OFL lets you use, embed and bundle these fonts in websites and software, including ones you
sell; you may not sell the font files on their own.

## Build dependencies (installed by npm, not shipped in this folder)

| Package | Version | Licence | Source |
| --- | --- | --- | --- |
| astro | 5.18.2 | MIT | https://www.npmjs.com/package/astro |
| motion | 14.6.0 | MIT | https://www.npmjs.com/package/motion (github.com/motiondivision/motion) |
| animejs | 4.5.0 | MIT | https://www.npmjs.com/package/animejs (github.com/juliangarnier/anime) |
| @astrojs/check | 0.9.12 | MIT | https://www.npmjs.com/package/@astrojs/check |
| typescript | 5.9.3 | Apache-2.0 | https://www.npmjs.com/package/typescript |

Motion and anime.js are bundled into the built site by Astro (Vite) from `node_modules`; their MIT
licence notices travel with the package. Only their free, MIT-licensed packages are used: no
Motion+ code, no GSAP.

## Motion

- Motion 14.6.0 (MIT): the hero incident card (`HeroConsole.astro`), the quote deck card shuffle
  (`Proof.astro`) and the playbook steps (`Playbook.astro`).
- anime.js 4.5.0 (MIT): the console chart sequence (`Console.astro`): bars, the drawn "your
  normal" line, the incident markers and the side rows.
- Browser features: CSS transitions and keyframes, IntersectionObserver reveals (engine
  `motion/reveal.js`) and cross-document View Transitions. three.js draws the hero scene.

## Images

Two demo photographs from Pixabay, under the Pixabay Content License (free for commercial use, no
attribution required; may not be sold or redistributed as stand-alone files). They are cropped to
4:3 and graded into the site's green duotone. Replace them with your own before you publish.

| File | Pixabay ID | Source page | Author | SHA-256 |
| --- | --- | --- | --- | --- |
| `public/images/analyst-night-640.webp` | 6521720 | https://pixabay.com/photos/software-developer-web-developer-6521720/ | Innovalabs | ef4ee8d9cb92a135e2f3380a8cbec3563b6d9164f8a145f867706641fe65cd89 |
| `public/images/analyst-night-1120.webp` | 6521720 | as above | Innovalabs | c1b10ff2b666e484f966456e828ef1d684d9a49b1bce84dfbd3f461d5c1fdc9b |
| `public/images/office-night-640.webp` | 4991094 | https://pixabay.com/photos/city-window-architecture-urban-4991094/ | barbaracascao | 818f2cec03743b6eee2c0e698a1e0363140882832903fca9dba70e16316059e8 |
| `public/images/office-night-1120.webp` | 4991094 | as above | barbaracascao | c021157279cbe7c2d7e78e6a7ff055dc678dfea3a3a07c723071e8b999149581 |

Every other picture is drawn in code: see `IMAGES.md`.

## Guidance followed (no files included)

Designed to the written guidance of Impeccable (https://github.com/pbakaus/impeccable,
Apache-2.0), taste-skill (https://github.com/Leonxlnx/taste-skill, MIT) and Emil Kowalski's
skills (https://github.com/emilkowalski/skills, MIT): `emil-design-eng`, `review-animations`,
`animation-performance` and `break-ui`. No code or files from those projects are included.

# Notices

Nimbus (nimbus-docs) is a Cardzo template. Its own code, styles, copy, drawings and data
(everything under `src/` except the third-party files listed below, plus `public/`) are original
work for Cardzo, released under the MIT licence in `LICENSE`.

That includes the parts copied from the Cardzo template engine into `src/engine/`
(`tokens/`, `motion/`, `three/kit.js`, `three/runner.js`, `three/scene.css`,
`three/scenes/particle-field-morph.js`). `three/runner.js` is changed in one place: its scene
list names only the one scene this template ships.

The third-party files below are included unchanged unless a change is listed. Each keeps its own
licence; the MIT licence does not cover them and does not restrict what their own
licences allow.

## three.js 0.186.1 (MIT)

- Files: `src/engine/three/vendor/three/three.module.js`, `src/engine/three/vendor/three/three.core.js`
- Licence: MIT, full text in `src/engine/three/vendor/three/LICENSE` (Copyright 2010-2026 three.js authors)
- Source: https://registry.npmjs.org/three/-/three-0.186.1.tgz (npm tarball, files from `build/`)
- SHA-256:
  - `three.module.js` 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea
  - `three.core.js` 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6
  - `LICENSE` 8b378ebe60e2fe500158cb0ac71cb5e8b7d92953c2abcc63a0eb90499653b5bc

## Atkinson Hyperlegible Next and Atkinson Hyperlegible Mono (SIL Open Font License 1.1)

The engine's nimbus pairing (`src/engine/tokens/type/nimbus.css`): Atkinson Hyperlegible Next for
headings and text, Atkinson Hyperlegible Mono for code.

- Source: the official Google Fonts repository, https://github.com/google/fonts, pinned at commit
  `e7db6ca603fd4862010383ff17ffd6cc4ffac1c0`, files `ofl/<dir>/<file>.ttf` and `ofl/<dir>/OFL.txt`.
- Licence: SIL Open Font License 1.1, full texts in `src/engine/fonts/LICENSE-<family>.txt` (each
  family's `OFL.txt`, unchanged). None of these families declares a Reserved Font Name, so the
  converted files keep their names. You may embed and ship the fonts with a website; you may not sell the
  font files on their own.
- Change (each font file is a Modified Version under the OFL): converted from TTF to woff2 with
  fontTools 4.67.0 and brotli 1.2.1; subset to the latin unicode-range the CSS declares; variable
  axes limited to the range listed (outlines and metrics inside that range are unchanged); all
  OpenType layout features and name records kept.

| Family, copyright | Shipped file (`src/engine/fonts/`) | Source file (`ofl/...`) and axes kept | SHA-256 of source TTF | SHA-256 of shipped woff2 |
| --- | --- | --- | --- | --- |
| Atkinson Hyperlegible Next, Copyright 2020-2024 The Atkinson Hyperlegible Next Project Authors | `atkinson-hyperlegible-next-latin-wght-normal.woff2` | `atkinsonhyperlegiblenext/AtkinsonHyperlegibleNext[wght].ttf`; wght 400-800 | 5a455d1cfa099b601ab70751bb9673e8fe1854dc4500c80e1a220d0d75e31745 | 8f6aad0c3bc608f6bda59865e70de01f07c4b5b2b84575bef64293e66867677d |
| Atkinson Hyperlegible Mono, Copyright 2020-2024 The Atkinson Hyperlegible Mono Project Authors | `atkinson-hyperlegible-mono-latin-wght-normal.woff2` | `atkinsonhyperlegiblemono/AtkinsonHyperlegibleMono[wght].ttf`; wght 400-700 | 5ce8b1698d1ded7dff2178c1a3ad159470085a58ea239e8b2cb88f4fb4a6f646 | af9e04337286f9cbbfdb66da9dbe84ddd5f0678e43591e8b82237dcf67af1e6b |

| Licence text | SHA-256 |
| --- | --- |
| `src/engine/fonts/LICENSE-atkinson-hyperlegible-next.txt` | aca6a428580965d2297d1b718042dd427c2a9443ece3b0d02d758e161e0c4030 |
| `src/engine/fonts/LICENSE-atkinson-hyperlegible-mono.txt` | 1ebb31cf7393164f20d10c1d48406cddb5314feff8465531cf1e4ba37e9dd740 |

## Packages installed by npm (not shipped in this folder)

Installed from the npm registry by `npm install`, at the exact versions pinned in `package.json`.
Licences checked on 2026-10-24 against each package's own LICENSE file.

| Package | Version | Licence | Used for |
| --- | --- | --- | --- |
| `astro` | 5.18.2 | MIT | The site framework. Bundles Shiki (MIT) for code highlighting at build time; nothing from it runs in the visitor's browser. |
| `motion` | 14.6.0 | MIT (Copyright 2024 Motion B.V.); pulls in `framer-motion`, `motion-dom` and `motion-utils` 14.6.0, also MIT | UI motion: the scroll-linked entrance of the docs preview on the home page (`src/scripts/preview.ts`, `animate` and `scroll`). Only the free MIT package; no Motion+ code. |
| `animejs` | 4.5.0 | MIT (Copyright 2025 Julian Garnier) | The reading loop inside the docs preview (`src/scripts/preview.ts`, `createTimeline` and `stagger`). |
| `@astrojs/check` | 0.9.12 | MIT | `npm run check` (development only) |
| `typescript` | 5.9.3 | Apache-2.0 | Type checking (development only) |

Motion and anime.js never animate the same element: Motion moves the preview frame, anime.js
moves what is inside it.

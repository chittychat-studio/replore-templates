# Notices

Relay (relay-devtool) is a Cardzo template. Its own code, styles, copy, drawings and data
(everything under `src/` except the third-party files listed below, plus `public/`) are original
work for Cardzo, released under the MIT licence in `LICENSE`.

That includes the parts copied from the Cardzo template engine into `src/engine/`
(`tokens/`, `motion/`, `three/kit.js`, `three/runner.js`, `three/scene.css`,
`three/scenes/wave-grid.js`), and the hero scene in `src/scenes/`, which is adapted from the
engine's `wave-grid` scene.

The third-party files below are included unchanged unless a change is listed. Each keeps its own
licence; the MIT licence does not cover them and does not restrict what their own
licences allow.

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

## Host Grotesk and Martian Mono (SIL Open Font License 1.1)

The engine's relay pairing (`src/engine/tokens/type/relay.css`): Host Grotesk for headings and
text, Martian Mono for code, endpoints, keys and the terminal.

- Source: the official Google Fonts repository, https://github.com/google/fonts, pinned at commit
  `e7db6ca603fd4862010383ff17ffd6cc4ffac1c0`, files `ofl/<dir>/<file>.ttf` and `ofl/<dir>/OFL.txt`.
- Licence: SIL Open Font License 1.1, full texts in `src/engine/fonts/LICENSE-<family>.txt` (each
  family's `OFL.txt`, unchanged). Neither family declares a Reserved Font Name, so the converted
  files keep their names. You may embed and ship the fonts with a website; you may not sell the
  font files on their own.
- Change (each font file is a Modified Version under the OFL): converted from TTF to woff2 with
  fontTools 4.67.0 and brotli 1.2.1; subset to the latin unicode-range the CSS declares; variable
  axes limited to the range listed (outlines and metrics inside that range are unchanged); all
  OpenType layout features and name records kept.

| Family, copyright | Shipped file (`src/engine/fonts/`) | Source file (`ofl/...`) and axes kept | SHA-256 of source TTF | SHA-256 of shipped woff2 |
| --- | --- | --- | --- | --- |
| Host Grotesk, Copyright 2023 The Host Grotesk Project Authors | `host-grotesk-latin-wght-normal.woff2` | `hostgrotesk/HostGrotesk[wght].ttf`; wght 400-800 | 74c77b8e850d58dd3d8b22e39111a73bef3450de9fb57018ef99119f2d484f5d | 731c6fe29982bd5f6df5cec28186a11641ab4606a12c2071c320e0e5fdd577e2 |
| Martian Mono, Copyright 2021 The Martian Mono Project Authors | `martian-mono-latin-wght-normal.woff2` | `martianmono/MartianMono[wdth,wght].ttf`; wght 400-700, wdth fixed at 100 | c3467843ec1c2574b05fbcfd7147c7bfbcf63ddca8fc2bcb9d117f1bfb1b22e7 | e25e5c7a42670756083584eed28cc0cc0f40aa7930fe4861af2acd4d463c7cfb |

| Licence text | SHA-256 |
| --- | --- |
| `src/engine/fonts/LICENSE-host-grotesk.txt` | f04ad0873907546e160c7a79b1e42bd3cd380c7e5ee4c1b3c11f43faca1675e7 |
| `src/engine/fonts/LICENSE-martian-mono.txt` | ddafd2c3f37ef1d83ef284ca63e159befd3820850c5e9eded14ca52eee92c256 |

## Motion and anime.js (MIT, npm dependencies)

Installed by `npm install` from the npm registry at the exact versions pinned in `package.json`;
they are not copied into `src/`. Each package ships its own licence file inside `node_modules/`,
and the built site carries only the parts the pages import.

| Package | Version | Licence | Used for | Tarball integrity (npm registry, checked 2026-10-24) |
| --- | --- | --- | --- | --- |
| `motion` (motion.dev), with its dependencies `framer-motion`, `motion-dom` and `motion-utils` | 14.6.0 | MIT, Copyright (c) 2024 Motion B.V. | `animate`, `scroll` and `inView`: the terminal's new lines, the dashboard frame settling with scroll, the quotes deck (`src/scripts/terminal.ts`, `home.ts`, `shuffle.ts`) | sha512-qqaZbyubgk7x3zxjPgP1l3Br/KQXol/IIV1uqb358SoN4ApcqNuV7+wyDPg/XLErmuyQL5lL8JVI/fOmDsmBKQ== |
| `animejs` | 4.5.0 | MIT, Copyright (c) 2025 Julian Garnier | `createTimeline`, `stagger`, `svg.createDrawable`, `utils.set`: the dashboard bars and latency line, the flow diagram's connectors and packets (`src/scripts/home.ts`) | sha512-NQimYX+lz8WaXonGS9zVVoviCIAjONeJayxacUditaivYLqyXgGjFKjuyl0aUUhFKm5MriX9ty1TGovNzoJQWA== |

Only the free MIT packages are used: no Motion+ code.

## Not included

No images, icons, code highlighter or analytics from third parties. The few control icons (theme,
menu, pause and play), the mark, the hero scene and its still drawings, the dashboard and the
diagram are drawn in code for this template.

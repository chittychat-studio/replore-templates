# Notices

The template's own code, styles and content, and the Cardzo engine files under `src/engine/`
(`tokens/`, `motion/`, `three/kit.js`, `three/runner.js`, `three/scene.css`, `three/scenes/`), are
original work for Cardzo, released under the MIT licence (`LICENSE`).

Changes to engine files for this template:

- `three/scenes/loom-weave.js` is a new scene written for this template on the engine kit (after
  the engine's ribbon-flow).
- `three/runner.js` lists `loom-weave` in `SCENES`; nothing else in it changed.
- `tokens/themes/loom.css` is a new palette for this template (checked by `tokens/check_contrast.py`).
- `*.d.ts` files were added next to `three/runner.js` and the motion modules so TypeScript can
  import them.

The rest of the engine is included unchanged, including the scenes, themes and type pairings
this template does not use, so you can swap them in.

The third-party files below are included unchanged unless a change is listed. Each keeps its own
licence; the MIT licence does not cover them and does not restrict what their own
licences allow.

## three.js 0.186.1 (MIT)

- Files: `src/engine/three/vendor/three/three.module.js`, `src/engine/three/vendor/three/three.core.js`
- Licence: MIT, full text in `src/engine/three/vendor/three/LICENSE` (Copyright 2010-2026 three.js authors)
- Source: https://registry.npmjs.org/three/-/three-0.186.1.tgz (npm tarball, files from `build/`)
- Tarball integrity (npm registry): sha512-blFeqb49wRCSGUGj7gtpfnSGHy2lwDk94RhUmS1c/hTby70kvChbWpkJ4Pm1390LqzzvTmzgXKHPEafJwCb8jA==
- SHA-256:
  - `three.module.js` 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea
  - `three.core.js` 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6
  - `LICENSE` 8b378ebe60e2fe500158cb0ac71cb5e8b7d92953c2abcc63a0eb90499653b5bc

## three.js addons 0.186.1 (MIT)

Not used by this template's scene; kept for the engine's product-turntable scene.

- Files: `src/engine/three/vendor/three/addons/GLTFLoader.js`, `BufferGeometryUtils.js`, `SkeletonUtils.js`
- Source: the same npm tarball, `examples/jsm/loaders/GLTFLoader.js`,
  `examples/jsm/utils/BufferGeometryUtils.js`, `examples/jsm/utils/SkeletonUtils.js`
- Licence: MIT (three.js authors), same `LICENSE` file.
- Change: import paths only (`'three'` to `'../three.module.js'`, `'../utils/X.js'` to `'./X.js'`).
- SHA-256 of the original files:
  - `GLTFLoader.js` 131c0f78c01d19368ae495caa65b3adaa10487810a36a05bb5901b769a35ac16
  - `BufferGeometryUtils.js` 9fb63427ce6641fa14fd0baff9cc4d1b5f9c3d85fd084bf2e90e803c44ec1797
  - `SkeletonUtils.js` b1632a703206c3d830de9fcbe515696770d04b71a15ee6b50afa6d2c3298c86f
- SHA-256 as shipped:
  - `GLTFLoader.js` ad114074806b6d4ef28b7b3744cb19c30d4be3d2a08b178181572ec22f76ba0b
  - `BufferGeometryUtils.js` ce6b8c82f29e4ad7e8e330ce2bccd921de6c36a5c05c8f50f9a8b039596b8551
  - `SkeletonUtils.js` 6ed06893a413aea61b6031867cb145a2e6f79b92a4f70f5cb24b403c262e9308

## webgl-noise, 3D simplex noise (MIT)

- Where: the `GLSL_NOISE` string in `src/engine/three/kit.js` (used by the engine's glass-blob
  scene; not by this template's scene).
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

The site uses the engine's loom pairing: Instrument Serif (regular and italic) for headlines and
Albert Sans for text and the product UI. Licence texts are in
`src/engine/fonts/LICENSE-<family>.txt`. You may embed and ship the fonts with a website; you may
not sell the font files on their own.

### Instrument Serif and Albert Sans (the fonts this site uses)

- Source: the official Google Fonts repository, https://github.com/google/fonts, pinned at commit
  `e7db6ca603fd4862010383ff17ffd6cc4ffac1c0`, files `ofl/<dir>/<file>.ttf` and `ofl/<dir>/OFL.txt`.
- Licence: SIL Open Font License 1.1. `LICENSE-<family>.txt` is that family's `OFL.txt`, unchanged.
  None of these families declares a Reserved Font Name, so the converted files keep their names.
- Change (each file is a Modified Version under the OFL): converted from TTF to woff2 with fontTools
  4.67.0 and brotli 1.2.1; subset to the latin unicode-range the CSS declares; variable axes limited
  to the range listed (outlines and metrics inside that range are unchanged); all OpenType layout
  features and name records kept. Static files were only subset and converted.

| Family, copyright | Shipped file (`src/engine/fonts/`) | Source file (`ofl/...`) and axes kept | SHA-256 of source TTF | SHA-256 of shipped woff2 |
| --- | --- | --- | --- | --- |
| Instrument Serif (400), Copyright 2022 The Instrument Serif Project Authors | `instrument-serif-latin-400-normal.woff2` | `instrumentserif/InstrumentSerif-Regular.ttf`; static | 498efd461f6ddfcb7a111bf9a565709d2085d48201d501ead960d93e84ffbb88 | a8833242594f38a0e59b0e1078e7303fc571f3e20dd864e98ab00a5976d236c5 |
| Instrument Serif (400 italic), same copyright | `instrument-serif-latin-400-italic.woff2` | `instrumentserif/InstrumentSerif-Italic.ttf`; static | 08939b8bdf534afec24ae0ef5e03f948940cd9a8fe08e7fecbad040e62327385 | 6410b783487672c80f8e7fd32c36795b355704e714a783db6b3fe9dbd4d41f8b |
| Albert Sans, Copyright 2021 The Albert Sans Project Authors | `albert-sans-latin-wght-normal.woff2` | `albertsans/AlbertSans[wght].ttf`; wght 400-700 | 8fe5d4cf5822d7096d4d17ad781c90f97c745ac13a22be619db74966fba45fda | 691dbbb5a5666ea8cc1108ee87ffc14c96e1521d3e181d724b57030d574d9585 |

| Licence text | SHA-256 |
| --- | --- |
| `src/engine/fonts/LICENSE-instrument-serif.txt` | 129ed7618959716959f2941fdd5b49e0ad6e6c1d78726761786a00253d865521 |
| `src/engine/fonts/LICENSE-albert-sans.txt` | 5c856c086e8743b84932aae46ced424729a703932b601e9eb8aaeac15a617ec6 |

### Engine pairing fonts (not used by the site; kept so you can switch type pairing)

Unmodified latin-subset woff2 builds from Fontsource 5.3.0 on the npm registry
(`https://registry.npmjs.org/<package>/-/<name>-5.3.0.tgz`). Hashes of the other engine families are
in `src/engine/NOTICE.md`.

| Family | File (`src/engine/fonts/`) | Package | SHA-256 |
| --- | --- | --- | --- |
| Bricolage Grotesque (variable: wght, opsz), Copyright 2022 The Bricolage Grotesque Project Authors | `bricolage-grotesque-latin-opsz-normal.woff2` | @fontsource-variable/bricolage-grotesque 5.3.0 | a79fdb52d4a5c76552452f69202add96e287401fff03d3e8c0e38b4dcb5a99cd |
| Figtree (variable: wght), Copyright 2022 The Figtree Project Authors | `figtree-latin-wght-normal.woff2` | @fontsource-variable/figtree 5.3.0 | 4ba7d3d096695818fe0686be4f1e82c6b05134e18a22260336130335027462dd |
| Fraunces (variable: wght, opsz), Copyright 2020 The Fraunces Project Authors | `fraunces-latin-opsz-normal.woff2` | @fontsource-variable/fraunces 5.3.0 | 7234ed860a9cc83045413c4faee63c960a8f2d1917adcf728119307d56e0d783 |
| Instrument Sans (variable: wght), Copyright 2022 The Instrument Sans Project Authors | `instrument-sans-latin-wght-normal.woff2` | @fontsource-variable/instrument-sans 5.3.0 | 2ee17598a98d8a59e4df8152d015bec9ab8e4d5672cc0ab42bef806b568e3971 |
| Newsreader (variable: wght, opsz), Copyright 2020 The Newsreader Project Authors | `newsreader-latin-opsz-normal.woff2` | @fontsource-variable/newsreader 5.3.0 | 6e4f2958c3a7c4a80acde4e5a679abe7e01bc1e30b92be3c7a8b696ef401d101 |
| Schibsted Grotesk (variable: wght), Copyright 2023 The Schibsted-Grotesk Project Authors | `schibsted-grotesk-latin-wght-normal.woff2` | @fontsource-variable/schibsted-grotesk 5.3.0 | 4c8b93f431d462c696e12b9d6a033feb3394d36e66e781357c496b95d8a75e05 |
| Archivo (variable: wght, wdth), Copyright 2020 The Archivo Project Authors | `archivo-latin-standard-normal.woff2` | @fontsource-variable/archivo 5.3.0 | e3a28eade21a900c7155a247757f4b2834c07bb7ef07ad7efa55cebaac1e8f5e |
| Funnel Display (variable: wght), Copyright 2023 The Funnel Project Authors | `funnel-display-latin-wght-normal.woff2` | @fontsource-variable/funnel-display 5.3.0 | c7d6c1438efb681269e694fe08ad84bf7f79a6b7939d495546217fcef1346802 |
| Funnel Sans (variable: wght), Copyright 2023 The Funnel Project Authors | `funnel-sans-latin-wght-normal.woff2` | @fontsource-variable/funnel-sans 5.3.0 | 478c99dc8be6e8df5baeb9c509140bc7817cb479d617d773038028da168ef3fd |
| Young Serif (400), Copyright 2023 The Young Serif Project Authors | `young-serif-latin-400-normal.woff2` | @fontsource/young-serif 5.3.0 | 6ba68b9927ad2a640d32cbea050ffc2b5d0ae6cbaa785afe470da9d6bf0ef39f |
| Public Sans (variable: wght), Copyright 2015 The Public Sans Project Authors | `public-sans-latin-wght-normal.woff2` | @fontsource-variable/public-sans 5.3.0 | 5ed4d31c988e73b258894244f209069ebe77dc7e564861954b21198b6de90d68 |

Licence files (SHA-256): `LICENSE-bricolage-grotesque.txt` 923f4ddf0fd39f9b7794ab0df7332f3d95dc43e8ad7ec2289d6d9e8491177f51,
`LICENSE-figtree.txt` ee23e6c84000126692e112ff067b456470493349f993ceaa8b4d3766dd6fad5d,
`LICENSE-fraunces.txt` cd3384cafac6f2bddc3955273958a2e029f97027c8037ac539ef5744a77b579e,
`LICENSE-instrument-sans.txt` c27a3c53c3beed7f5c26853afa15991478ff7145d3754a36b0382f84e10c0d03,
`LICENSE-newsreader.txt` 26028ec4e13b650065fa525a09532176f8a668b76ff849ea01c564a7480f91e7,
`LICENSE-schibsted-grotesk.txt` 15222412a95d70042e66e79bfb3b985653e0693e4d41703bc131bee9c5aa1aa7,
`LICENSE-archivo.txt` c3c8402eec0e31dc9a76851235b1c02a0bb821488b2db8e35bcc2ab60ca8fc2b,
`LICENSE-funnel-display.txt` 0a5657602834003a3c4e41cdf23c2862ab343cf005c6335381a75385290e0c1e,
`LICENSE-funnel-sans.txt` d9ab159dc929ab220993a8cd08dd13138dfe1d55699427415174cf435c0c67fe,
`LICENSE-young-serif.txt` ea3081eef60700a513afba76c1b7130facee06be5d221b19a20b75aa52665e06,
`LICENSE-public-sans.txt` 705a497c781f6463ff819abb513bb495f3fb05256f1d20321e3275813c0bafa5.

## Installed from npm (not included in the template files)

Next.js 16.4.6, React 19.3.1, Tailwind CSS 4.3.3 and TypeScript 5.9.3 (MIT or Apache-2.0), pinned
in `package.json` and installed by `npm install`.

| Library | Version | Licence | Used for | Registry integrity |
| --- | --- | --- | --- | --- |
| Motion (`motion`, motion.dev; pulls in `framer-motion` 14.6.0, MIT) | 14.6.0 | MIT | UI motion in React via `motion/react`: the hero run strip, the run demo log and outcome swaps, the roster deck (card shuffle) | sha512-qqaZbyubgk7x3zxjPgP1l3Br/KQXol/IIV1uqb358SoN4ApcqNuV7+wyDPg/XLErmuyQL5lL8JVI/fOmDsmBKQ== |
| anime.js (`animejs`) | 4.5.0 | MIT | SVG line drawing: the closing weave (`svg.createDrawable`, `createTimeline`) | sha512-NQimYX+lz8WaXonGS9zVVoviCIAjONeJayxacUditaivYLqyXgGjFKjuyl0aUUhFKm5MriX9ty1TGovNzoJQWA== |

Only the free MIT packages are used: no Motion+ code. Licences were checked on the npm registry on
2026-10-24 (`npm view <pkg> license`).

## Motion

One tool per job, never two on the same element:

- Motion (`motion/react`): state-driven UI motion in the React components named above.
- anime.js: the one SVG drawing sequence.
- The engine's native helpers (CSS transitions and keyframes, the Web Animations API, scroll
  reveals with an IntersectionObserver fallback, count-up, the pinned story and the View
  Transitions theme switch) for everything else.
- three.js for the hero scene.

## Images

None. Every picture in the template is drawn in SVG or HTML and CSS from the palette, or rendered
live with three.js. See `IMAGES.md`.

## Guidance followed (no files included)

Built to the written guidance of Impeccable (https://github.com/pbakaus/impeccable, Apache-2.0),
taste-skill (https://github.com/Leonxlnx/taste-skill, MIT) and Emil Kowalski's skills
(https://github.com/emilkowalski/skills, MIT). No code or files from those projects are included.

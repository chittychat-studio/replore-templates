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

The files in this first table are the unmodified latin-subset woff2 builds published by Fontsource on the npm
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

### Fonts for the ledger, relay, harbor, nimbus, vela and loom pairings (added 2026-10-24)

- Source: the official Google Fonts repository, https://github.com/google/fonts, pinned at commit
  `e7db6ca603fd4862010383ff17ffd6cc4ffac1c0`, files `ofl/<dir>/<file>.ttf` and `ofl/<dir>/OFL.txt`
  (fetched from `https://raw.githubusercontent.com/google/fonts/<commit>/ofl/<dir>/<file>`).
- Licence: SIL Open Font License 1.1. `fonts/LICENSE-<family>.txt` is that family's `OFL.txt`,
  unchanged. None of these families declares a Reserved Font Name, so the converted files keep
  their family names.
- Change (each file is a Modified Version under the OFL): converted from TTF to woff2 with fontTools
  4.67.0 and brotli 1.2.1; subset to the same latin unicode-range the CSS declares; variable axes
  limited to the range listed (outlines and metrics inside that range are unchanged); all OpenType
  layout features and name records kept. Static files were only subset and converted.

| Family, copyright | Shipped file | Source file (`ofl/...`) and axes kept | SHA-256 of source TTF | SHA-256 of shipped woff2 |
| --- | --- | --- | --- | --- |
| Source Serif 4, Copyright 2014 The Source Serif 4 Project Authors | `fonts/source-serif-4-latin-opsz-normal.woff2` | `sourceserif4/SourceSerif4[opsz,wght].ttf`; wght 400-700, opsz 24-60 | 97b2d4da6e3cb494b5a1e66ae176914d852ccabef49e0c02c0df25f3e39aca0b | 0e1e830323cb338894127b1340293fe5ea1b587f67b3a1a4eeb7bb5cfe08b2cc |
| Hanken Grotesk, Copyright 2021 The Hanken Grotesk Project Authors | `fonts/hanken-grotesk-latin-wght-normal.woff2` | `hankengrotesk/HankenGrotesk[wght].ttf`; wght 400-700 | 813b3f8fa0965405669a89b38e51bbefd95eef6b8e20d1cb2d8c10cce062662f | d32d60470a7599768e2303b31178469d263fa3dae0aec07866cb6f84430de1a4 |
| Host Grotesk, Copyright 2023 The Host Grotesk Project Authors | `fonts/host-grotesk-latin-wght-normal.woff2` | `hostgrotesk/HostGrotesk[wght].ttf`; wght 400-800 | 74c77b8e850d58dd3d8b22e39111a73bef3450de9fb57018ef99119f2d484f5d | 731c6fe29982bd5f6df5cec28186a11641ab4606a12c2071c320e0e5fdd577e2 |
| Martian Mono, Copyright 2021 The Martian Mono Project Authors | `fonts/martian-mono-latin-wght-normal.woff2` | `martianmono/MartianMono[wdth,wght].ttf`; wght 400-700, wdth fixed at 100 | c3467843ec1c2574b05fbcfd7147c7bfbcf63ddca8fc2bcb9d117f1bfb1b22e7 | e25e5c7a42670756083584eed28cc0cc0f40aa7930fe4861af2acd4d463c7cfb |
| Red Hat Display, Copyright 2024 The Red Hat Project Authors | `fonts/red-hat-display-latin-wght-normal.woff2` | `redhatdisplay/RedHatDisplay[wght].ttf`; wght 500-900 | 46c9d4c4a2415e7e72020b318f5cda2bcbc9018d78b1a67e480a76d8d6e4b379 | 0b6ca4651b265c1d350e587147b5c11ee6273b1962a5c7c09f485eaf809991ad |
| Red Hat Text, Copyright 2024 The Red Hat Project Authors | `fonts/red-hat-text-latin-wght-normal.woff2` | `redhattext/RedHatText[wght].ttf`; wght 400-700 | 52343c51f688537b72967b78a7883ac29d96d698e0f0707bb11bac1987e0855d | cc60ac2ab48f6872da02d2dfebd49a01b673941a889b297af84536de97c08794 |
| Atkinson Hyperlegible Next, Copyright 2020-2024 The Atkinson Hyperlegible Next Project Authors | `fonts/atkinson-hyperlegible-next-latin-wght-normal.woff2` | `atkinsonhyperlegiblenext/AtkinsonHyperlegibleNext[wght].ttf`; wght 400-800 | 5a455d1cfa099b601ab70751bb9673e8fe1854dc4500c80e1a220d0d75e31745 | 8f6aad0c3bc608f6bda59865e70de01f07c4b5b2b84575bef64293e66867677d |
| Atkinson Hyperlegible Mono, Copyright 2020-2024 The Atkinson Hyperlegible Mono Project Authors | `fonts/atkinson-hyperlegible-mono-latin-wght-normal.woff2` | `atkinsonhyperlegiblemono/AtkinsonHyperlegibleMono[wght].ttf`; wght 400-700 | 5ce8b1698d1ded7dff2178c1a3ad159470085a58ea239e8b2cb88f4fb4a6f646 | af9e04337286f9cbbfdb66da9dbe84ddd5f0678e43591e8b82237dcf67af1e6b |
| Geologica, Copyright 2020 The Geologisk Project Authors | `fonts/geologica-latin-wght-normal.woff2` | `geologica/Geologica[CRSV,SHRP,slnt,wght].ttf`; wght 500-900, SHRP 0-100, CRSV fixed at 0, slnt fixed at 0 | 9124d9e88ac6c11d761f35241713a51d68e2c4ebedce0edaca834717a00959ec | 0c3665cfbaee05918bd554ac3b092392fcede616ae96429d4331552688dec6de |
| Onest, Copyright 2021 The Onest Project Authors | `fonts/onest-latin-wght-normal.woff2` | `onest/Onest[wght].ttf`; wght 400-700 | 966c5c29b4755da84b6854d5c21dd4eaa2420225d0e9874de602de176d4a9f31 | cf35ff240dfba61f866d891c661674a630ac036cb5026270cde301c4204beafb |
| Instrument Serif (400), Copyright 2022 The Instrument Serif Project Authors | `fonts/instrument-serif-latin-400-normal.woff2` | `instrumentserif/InstrumentSerif-Regular.ttf`; static | 498efd461f6ddfcb7a111bf9a565709d2085d48201d501ead960d93e84ffbb88 | a8833242594f38a0e59b0e1078e7303fc571f3e20dd864e98ab00a5976d236c5 |
| Instrument Serif (400 italic), same copyright | `fonts/instrument-serif-latin-400-italic.woff2` | `instrumentserif/InstrumentSerif-Italic.ttf`; static | 08939b8bdf534afec24ae0ef5e03f948940cd9a8fe08e7fecbad040e62327385 | 6410b783487672c80f8e7fd32c36795b355704e714a783db6b3fe9dbd4d41f8b |
| Albert Sans, Copyright 2021 The Albert Sans Project Authors | `fonts/albert-sans-latin-wght-normal.woff2` | `albertsans/AlbertSans[wght].ttf`; wght 400-700 | 8fe5d4cf5822d7096d4d17ad781c90f97c745ac13a22be619db74966fba45fda | 691dbbb5a5666ea8cc1108ee87ffc14c96e1521d3e181d724b57030d574d9585 |

## Motion: no animation library

All interface motion uses browser features only: CSS transitions and keyframes, the Web
Animations API, CSS scroll-driven animations with an IntersectionObserver fallback, and the View
Transitions API. No animation library of any kind is included or required.

## Guidance followed (no files included)

The engine was written to the written guidance of: Impeccable (https://github.com/pbakaus/impeccable,
Apache-2.0) for colour roles, type, motion purpose and the craft floor; taste-skill
(https://github.com/Leonxlnx/taste-skill, MIT) for removing generated-page tells and for its
motion tokens; and Emil Kowalski's skills (https://github.com/emilkowalski/skills, MIT),
`emil-design-eng` and `animation-performance`, for easing, durations, interruptibility and frame
cost. No code or files from those projects are included.

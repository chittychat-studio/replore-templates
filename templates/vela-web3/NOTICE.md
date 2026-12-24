# Notices

The template's own code, styles and content, and the Cardzo engine files under `src/engine/`
(`tokens/`, `motion/`, `three/kit.js`, `three/runner.js`, `three/scene.css`, `three/scenes/`), are
original work for Cardzo, released under the MIT licence (`LICENSE`).

Changes to engine files for this template: none to the engine's own code. Added for this
template: `src/app/vela-theme.css` (the Vela palette, on the engine's role names) and `*.d.ts`
type declarations next to `three/runner.js` and the motion modules, so TypeScript can import them
without `allowJs`. The hero uses the engine's `three/scenes/orbit-rings.js` unchanged.

The third-party files below are included unchanged. Each keeps its own licence; the MIT
licence does not cover them and does not restrict what their own licences allow. The
engine's own record of the same files is `src/engine/NOTICE.md`.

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

Shipped with the engine; this template's scene does not load them.

- Files: `src/engine/three/vendor/three/addons/GLTFLoader.js`, `BufferGeometryUtils.js`, `SkeletonUtils.js`
- Source: the same npm tarball, `examples/jsm/`. Change: import paths only (see `src/engine/NOTICE.md`).
- SHA-256 of the files as shipped:
  - `BufferGeometryUtils.js` ce6b8c82f29e4ad7e8e330ce2bccd921de6c36a5c05c8f50f9a8b039596b8551
  - `GLTFLoader.js` ad114074806b6d4ef28b7b3744cb19c30d4be3d2a08b178181572ec22f76ba0b
  - `SkeletonUtils.js` 6ed06893a413aea61b6031867cb145a2e6f79b92a4f70f5cb24b403c262e9308

## webgl-noise, 3D simplex noise (MIT)

- Where: the `GLSL_NOISE` string in `src/engine/three/kit.js` (shared engine kit; the orbit scene
  does not use it).
- Source: https://github.com/ashima/webgl-noise (`src/noise3D.glsl`), by Ashima Arts and Stefan
  Gustavson. Licence: MIT. Copyright (C) 2011 Ashima Arts. Copyright (C) 2011-2016 by Stefan
  Gustavson. Full notice in `src/engine/NOTICE.md`.

## Fonts (SIL Open Font License 1.1)

The site uses the engine's vela pairing: Geologica for display and headings, Onest for text. Licence
texts are in `src/engine/fonts/LICENSE-<family>.txt`. You may embed and ship the fonts with a
website; you may not sell the font files on their own.

### Geologica and Onest (the fonts this site uses)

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
| Geologica, Copyright 2020 The Geologisk Project Authors | `geologica-latin-wght-normal.woff2` | `geologica/Geologica[CRSV,SHRP,slnt,wght].ttf`; wght 500-900, SHRP 0-100, CRSV fixed at 0, slnt fixed at 0 | 9124d9e88ac6c11d761f35241713a51d68e2c4ebedce0edaca834717a00959ec | 0c3665cfbaee05918bd554ac3b092392fcede616ae96429d4331552688dec6de |
| Onest, Copyright 2021 The Onest Project Authors | `onest-latin-wght-normal.woff2` | `onest/Onest[wght].ttf`; wght 400-700 | 966c5c29b4755da84b6854d5c21dd4eaa2420225d0e9874de602de176d4a9f31 | cf35ff240dfba61f866d891c661674a630ac036cb5026270cde301c4204beafb |

| Licence text | SHA-256 |
| --- | --- |
| `src/engine/fonts/LICENSE-geologica.txt` | 778186245840aea0e60bec6a46e7fb1442e0cd78e41afeadffcd3e8824b379e0 |
| `src/engine/fonts/LICENSE-onest.txt` | 071195d8806e226faeee60259c28ca67b458227af5195a73f5cfcab06e3003bc |

### Engine pairing fonts (not used by the site; kept so you can switch type pairing)

Unmodified latin-subset woff2 builds from Fontsource 5.3.0 on the npm registry
(`https://registry.npmjs.org/<package>/-/<name>-5.3.0.tgz`). Hashes of the other engine families are
in `src/engine/NOTICE.md`.

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Bricolage Grotesque (variable: wght, opsz), Copyright 2022 The Bricolage Grotesque Project Authors | `src/engine/fonts/bricolage-grotesque-latin-opsz-normal.woff2` | @fontsource-variable/bricolage-grotesque 5.3.0 | a79fdb52d4a5c76552452f69202add96e287401fff03d3e8c0e38b4dcb5a99cd |
| Figtree (variable: wght), Copyright 2022 The Figtree Project Authors | `src/engine/fonts/figtree-latin-wght-normal.woff2` | @fontsource-variable/figtree 5.3.0 | 4ba7d3d096695818fe0686be4f1e82c6b05134e18a22260336130335027462dd |

Licence files: `LICENSE-bricolage-grotesque.txt` 923f4ddf0fd39f9b7794ab0df7332f3d95dc43e8ad7ec2289d6d9e8491177f51,
`LICENSE-figtree.txt` ee23e6c84000126692e112ff067b456470493349f993ceaa8b4d3766dd6fad5d.

The other nine engine fonts are shipped so you can switch pairings (see README, "Customising");
their packages and hashes are listed in `src/engine/NOTICE.md`:

| File | SHA-256 |
| --- | --- |
| `archivo-latin-standard-normal.woff2` | e3a28eade21a900c7155a247757f4b2834c07bb7ef07ad7efa55cebaac1e8f5e |
| `fraunces-latin-opsz-normal.woff2` | 7234ed860a9cc83045413c4faee63c960a8f2d1917adcf728119307d56e0d783 |
| `funnel-display-latin-wght-normal.woff2` | c7d6c1438efb681269e694fe08ad84bf7f79a6b7939d495546217fcef1346802 |
| `funnel-sans-latin-wght-normal.woff2` | 478c99dc8be6e8df5baeb9c509140bc7817cb479d617d773038028da168ef3fd |
| `instrument-sans-latin-wght-normal.woff2` | 2ee17598a98d8a59e4df8152d015bec9ab8e4d5672cc0ab42bef806b568e3971 |
| `newsreader-latin-opsz-normal.woff2` | 6e4f2958c3a7c4a80acde4e5a679abe7e01bc1e30b92be3c7a8b696ef401d101 |
| `public-sans-latin-wght-normal.woff2` | 5ed4d31c988e73b258894244f209069ebe77dc7e564861954b21198b6de90d68 |
| `schibsted-grotesk-latin-wght-normal.woff2` | 4c8b93f431d462c696e12b9d6a033feb3394d36e66e781357c496b95d8a75e05 |
| `young-serif-latin-400-normal.woff2` | 6ba68b9927ad2a640d32cbea050ffc2b5d0ae6cbaa785afe470da9d6bf0ef39f |

## npm dependencies (installed, not shipped in this folder)

UI motion libraries, licences read from each package on the npm registry on 2026-10-24:

| Package | Version | Licence | Used in |
| --- | --- | --- | --- |
| `motion` (motion.dev), with its dependencies `framer-motion`, `motion-dom`, `motion-utils` | 14.6.0 | MIT (Copyright (c) 2018 Framer B.V.); `tslib` 0BSD | `src/components/home/network-pulse.tsx` (block number, receipts), `src/components/home/app-deck.tsx` (card shuffle) |
| `animejs` | 4.5.0 | MIT (Copyright (c) 2025 Julian Garnier) | `src/components/home/network-pulse.tsx` (finality line drawing) |

Only the free MIT packages are used: no Motion+ code.

`next` 16.4.6 (MIT), `react` and `react-dom` 19.3.1 (MIT), `tailwindcss` and `@tailwindcss/postcss`
4.3.3 (MIT), `typescript` 5.9.3 (Apache-2.0), `eslint` 9.39.5 (MIT), `eslint-config-next` 16.4.6
(MIT), `@types/*` (MIT). Exact versions are pinned in `package.json`.

## Images

Four photographs, on the featured app cards of the home page, are **demo content** from Pixabay,
used under the Pixabay Content License (https://pixabay.com/service/license-summary/): free for
commercial use, no attribution required, not to be sold or redistributed as standalone files.
Replace them with your own before you publish. Each was fetched through the official Pixabay API
on 2026-10-24, cropped to 720 x 540 and saved as WebP (quality 72); the grade into the palette is
applied in CSS. None shows a brand, a logo or a face.

| File | Pixabay ID | Page | Photographer | SHA-256 of the shipped file |
| --- | --- | --- | --- | --- |
| `src/media/tollgate-terminal.webp` | 4625847 | https://pixabay.com/photos/pos-machine-technology-key-data-4625847/ | Engin_Akyurt | 3608360a3c2eee8a5ff9e6d161fb04386403af8c889dab5a1cd71f4cd2228465 |
| `src/media/remit-map.webp` | 3655760 | https://pixabay.com/photos/bulletin-board-pin-board-3655760/ | athree23 | f9fdad934fb73cdd850ae948fcfa9fc5871228406cd2b5d17fd225c8265c5866 |
| `src/media/harbor-phone.webp` | 8594571 | https://pixabay.com/photos/phone-iphone-mobile-green-8594571/ | rmartinr | 29664e572515a90549c8ffd244d09642d891519192788ba43ada52abc3f565ff |
| `src/media/ledgerline-stamp.webp` | 4969581 | https://pixabay.com/photos/stamp-table-pen-financial-4969581/ | ds_30 | 2eb443d298e5e7ffb09c2a92362d7043108da3588ff0635c29bb5e2b81b3543b |

Every other picture on the site is drawn in code: the three.js orbit scene, its SVG fallback, the
seat map, the finality line, the logo and the favicon (see `IMAGES.md`).

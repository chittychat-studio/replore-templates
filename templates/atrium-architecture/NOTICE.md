# Notices: Atrium (architecture studio template)

The template's own code, styles, content and drawings (`*.html`, `css/`, `js/`, `content.js`,
`assets/favicon.svg`) and the Cardzo engine (`engine/tokens/`, `engine/motion/`,
`engine/three/kit.js`, `engine/three/runner.js`, `engine/three/scene.css`,
`engine/three/scenes/`) are original work for Cardzo, released under the MIT licence 
(`LICENSE`).

The third-party files below are included unchanged unless a change is listed. Each keeps its own
licence; the MIT licence does not cover them and does not restrict what their own licences
allow. The engine's own notice, with the same entries, is in `engine/NOTICE.md`.

## three.js 0.186.1 (MIT)

- Files: `engine/three/vendor/three/three.module.js`, `engine/three/vendor/three/three.core.js`
- Licence: MIT, full text in `engine/three/vendor/three/LICENSE` (Copyright 2010-2026 three.js authors)
- Source: https://registry.npmjs.org/three/-/three-0.186.1.tgz (files from `build/`)
- npm integrity: sha512-blFeqb49wRCSGUGj7gtpfnSGHy2lwDk94RhUmS1c/hTby70kvChbWpkJ4Pm1390LqzzvTmzgXKHPEafJwCb8jA==

| File | SHA-256 |
| --- | --- |
| `three.module.js` | 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea |
| `three.core.js` | 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6 |
| `LICENSE` | 8b378ebe60e2fe500158cb0ac71cb5e8b7d92953c2abcc63a0eb90499653b5bc |

## three.js addons 0.186.1 (MIT)

- Files: `engine/three/vendor/three/addons/GLTFLoader.js`, `BufferGeometryUtils.js`, `SkeletonUtils.js`
- Source: the same npm tarball, `examples/jsm/`
- Licence: MIT (three.js authors), same `LICENSE` file
- Change: import paths only (`'three'` to `'../three.module.js'`, `'../utils/X.js'` to `'./X.js'`)
- Not used by this template's pages; kept so the engine stays complete if you add a GLB model.

| File (as shipped) | SHA-256 |
| --- | --- |
| `GLTFLoader.js` | ad114074806b6d4ef28b7b3744cb19c30d4be3d2a08b178181572ec22f76ba0b |
| `BufferGeometryUtils.js` | ce6b8c82f29e4ad7e8e330ce2bccd921de6c36a5c05c8f50f9a8b039596b8551 |
| `SkeletonUtils.js` | 6ed06893a413aea61b6031867cb145a2e6f79b92a4f70f5cb24b403c262e9308 |

## webgl-noise (MIT)

The `GLSL_NOISE` string in `engine/three/kit.js` reproduces Ashima Arts' and Stefan Gustavson's
3D simplex noise (https://github.com/ashima/webgl-noise, MIT). It is used only by the engine's
glass-blob scene, not by this template. The full licence text is in `engine/NOTICE.md`.

## Fonts (SIL Open Font License 1.1)

Unmodified latin-subset woff2 builds from Fontsource on the npm registry, version 5.3.0
(`https://registry.npmjs.org/<package>/-/<name>-5.3.0.tgz`). Licence texts are in
`engine/fonts/LICENSE-<family>.txt`. The OFL lets you use, embed, bundle and sell the fonts with
websites; you cannot sell the font files on their own.

This template's pages load **Newsreader** (display) and **Schibsted Grotesk** (text) through
`engine/tokens/type/gazette.css`. The other families stay in `engine/fonts/` so you can switch
type pairing with one attribute; delete them if you do not need them.

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Newsreader, Copyright 2020 The Newsreader Project Authors | `newsreader-latin-opsz-normal.woff2` | @fontsource-variable/newsreader | 6e4f2958c3a7c4a80acde4e5a679abe7e01bc1e30b92be3c7a8b696ef401d101 |
| Schibsted Grotesk, Copyright 2023 The Schibsted-Grotesk Project Authors | `schibsted-grotesk-latin-wght-normal.woff2` | @fontsource-variable/schibsted-grotesk | 4c8b93f431d462c696e12b9d6a033feb3394d36e66e781357c496b95d8a75e05 |
| Fraunces, Copyright 2020 The Fraunces Project Authors | `fraunces-latin-opsz-normal.woff2` | @fontsource-variable/fraunces | 7234ed860a9cc83045413c4faee63c960a8f2d1917adcf728119307d56e0d783 |
| Instrument Sans, Copyright 2022 The Instrument Sans Project Authors | `instrument-sans-latin-wght-normal.woff2` | @fontsource-variable/instrument-sans | 2ee17598a98d8a59e4df8152d015bec9ab8e4d5672cc0ab42bef806b568e3971 |
| Bricolage Grotesque, Copyright 2022 The Bricolage Grotesque Project Authors | `bricolage-grotesque-latin-opsz-normal.woff2` | @fontsource-variable/bricolage-grotesque | a79fdb52d4a5c76552452f69202add96e287401fff03d3e8c0e38b4dcb5a99cd |
| Figtree, Copyright 2022 The Figtree Project Authors | `figtree-latin-wght-normal.woff2` | @fontsource-variable/figtree | 4ba7d3d096695818fe0686be4f1e82c6b05134e18a22260336130335027462dd |
| Archivo, Copyright 2020 The Archivo Project Authors | `archivo-latin-standard-normal.woff2` | @fontsource-variable/archivo | e3a28eade21a900c7155a247757f4b2834c07bb7ef07ad7efa55cebaac1e8f5e |
| Funnel Display, Copyright 2023 The Funnel Project Authors | `funnel-display-latin-wght-normal.woff2` | @fontsource-variable/funnel-display | c7d6c1438efb681269e694fe08ad84bf7f79a6b7939d495546217fcef1346802 |
| Funnel Sans, Copyright 2023 The Funnel Project Authors | `funnel-sans-latin-wght-normal.woff2` | @fontsource-variable/funnel-sans | 478c99dc8be6e8df5baeb9c509140bc7817cb479d617d773038028da168ef3fd |
| Young Serif, Copyright 2023 The Young Serif Project Authors | `young-serif-latin-400-normal.woff2` | @fontsource/young-serif | 6ba68b9927ad2a640d32cbea050ffc2b5d0ae6cbaa785afe470da9d6bf0ef39f |
| Public Sans, Copyright 2015 The Public Sans Project Authors | `public-sans-latin-wght-normal.woff2` | @fontsource-variable/public-sans | 5ed4d31c988e73b258894244f209069ebe77dc7e564861954b21198b6de90d68 |

Licence text files (SHA-256): newsreader 26028ec4e13b650065fa525a09532176f8a668b76ff849ea01c564a7480f91e7,
schibsted-grotesk 15222412a95d70042e66e79bfb3b985653e0693e4d41703bc131bee9c5aa1aa7,
fraunces cd3384cafac6f2bddc3955273958a2e029f97027c8037ac539ef5744a77b579e,
instrument-sans c27a3c53c3beed7f5c26853afa15991478ff7145d3754a36b0382f84e10c0d03,
bricolage-grotesque 923f4ddf0fd39f9b7794ab0df7332f3d95dc43e8ad7ec2289d6d9e8491177f51,
figtree ee23e6c84000126692e112ff067b456470493349f993ceaa8b4d3766dd6fad5d,
archivo c3c8402eec0e31dc9a76851235b1c02a0bb821488b2db8e35bcc2ab60ca8fc2b,
funnel-display 0a5657602834003a3c4e41cdf23c2862ab343cf005c6335381a75385290e0c1e,
funnel-sans d9ab159dc929ab220993a8cd08dd13138dfe1d55699427415174cf435c0c67fe,
young-serif ea3081eef60700a513afba76c1b7130facee06be5d221b19a20b75aa52665e06,
public-sans 705a497c781f6463ff819abb513bb495f3fb05256f1d20321e3275813c0bafa5.

## Images

Every image in the template is original and drawn in code: the massing model (three.js, from
`js/scenes/atrium-massing.js`), its still fallback and every plan, section, facade, interior,
wall detail, site plan and map (SVG, from `js/drawings.js`), and the favicon. No photographs,
stock images or third-party artwork are included. Photograph slots are listed in `IMAGES.md`.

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

CSS transitions and keyframes, the Web Animations API, CSS scroll-driven animations with an
IntersectionObserver fallback, and the View Transitions API.

## Guidance followed (no files included)

Designed to the written guidance of Impeccable (https://github.com/pbakaus/impeccable,
Apache-2.0), taste-skill (https://github.com/Leonxlnx/taste-skill, MIT) and Emil Kowalski's
skills (https://github.com/emilkowalski/skills, MIT). No code or files from those projects are
included.

# Notices

The template's own code, styles and artwork (everything under `src/` except the files listed
below, plus `src/app/icon.svg`) are original work for Cardzo, released under the MIT licence
 in `LICENSE`. That includes the copied Cardzo engine in `src/engine/` (its own notices
are in `src/engine/NOTICE.md`), the TypeScript declaration files `src/engine/**/*.d.ts`, the
glass scene wrapper and its drawn SVG fallback (`src/components/glass-scene.tsx`), the account
preview, the hero payment, the card deck and the Sorrel mark.

The third-party files below are included unchanged unless a change is listed. Each keeps its own
licence; the MIT licence does not cover them and does not restrict what their own
licences allow. SHA-256 values were computed on the files as shipped in this template.

## three.js 0.186.1 (MIT)

- Source: https://registry.npmjs.org/three/-/three-0.186.1.tgz (`build/`)
- Licence: MIT, full text in `src/engine/three/vendor/three/LICENSE` (Copyright 2010-2026 three.js authors)

| File | SHA-256 |
| --- | --- |
| `src/engine/three/vendor/three/three.module.js` | 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea |
| `src/engine/three/vendor/three/three.core.js` | 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6 |
| `src/engine/three/vendor/three/LICENSE` | 8b378ebe60e2fe500158cb0ac71cb5e8b7d92953c2abcc63a0eb90499653b5bc |

## three.js addons 0.186.1 (MIT)

Same tarball, `examples/jsm/`. Change: import paths only (`'three'` to `'../three.module.js'`).
Not used by this template's scene (glass-blob), but kept because the engine's runner can load the other
engine scenes that need them.

| File | SHA-256 (as shipped) |
| --- | --- |
| `src/engine/three/vendor/three/addons/GLTFLoader.js` | ad114074806b6d4ef28b7b3744cb19c30d4be3d2a08b178181572ec22f76ba0b |
| `src/engine/three/vendor/three/addons/BufferGeometryUtils.js` | ce6b8c82f29e4ad7e8e330ce2bccd921de6c36a5c05c8f50f9a8b039596b8551 |
| `src/engine/three/vendor/three/addons/SkeletonUtils.js` | 6ed06893a413aea61b6031867cb145a2e6f79b92a4f70f5cb24b403c262e9308 |

## webgl-noise 3D simplex noise (MIT)

The `GLSL_NOISE` string in `src/engine/three/kit.js`, by Ashima Arts and Stefan Gustavson
(https://github.com/ashima/webgl-noise). Full licence text in `src/engine/NOTICE.md`.

## Fonts (SIL Open Font License 1.1)

The site uses the engine's ledger pairing: Source Serif 4 for display and Hanken Grotesk for text.
Licence texts are in `src/engine/fonts/LICENSE-<family>.txt`. You may embed and ship the fonts with a
website; you may not sell the font files on their own.

### Source Serif 4 and Hanken Grotesk (the fonts this site uses)

- Source: the official Google Fonts repository, https://github.com/google/fonts, pinned at commit
  `e7db6ca603fd4862010383ff17ffd6cc4ffac1c0`, files `ofl/<dir>/<file>.ttf` and `ofl/<dir>/OFL.txt`.
- Licence: SIL Open Font License 1.1. `LICENSE-<family>.txt` is that family's `OFL.txt`, unchanged.
  Neither family declares a Reserved Font Name, so the converted files keep their family names.
- Change (each file is a Modified Version under the OFL): converted from TTF to woff2 with fontTools
  4.67.0 and brotli 1.2.1; subset to the latin unicode-range the CSS declares; variable axes limited
  to the range listed (outlines and metrics inside that range are unchanged); all OpenType layout
  features and name records kept.

| Family, copyright | Shipped file (`src/engine/fonts/`) | Source file (`ofl/...`) and axes kept | SHA-256 of source TTF | SHA-256 of shipped woff2 |
| --- | --- | --- | --- | --- |
| Source Serif 4, Copyright 2014 The Source Serif 4 Project Authors | `source-serif-4-latin-opsz-normal.woff2` | `sourceserif4/SourceSerif4[opsz,wght].ttf`; wght 400-700, opsz 24-60 | 97b2d4da6e3cb494b5a1e66ae176914d852ccabef49e0c02c0df25f3e39aca0b | 0e1e830323cb338894127b1340293fe5ea1b587f67b3a1a4eeb7bb5cfe08b2cc |
| Hanken Grotesk, Copyright 2021 The Hanken Grotesk Project Authors | `hanken-grotesk-latin-wght-normal.woff2` | `hankengrotesk/HankenGrotesk[wght].ttf`; wght 400-700 | 813b3f8fa0965405669a89b38e51bbefd95eef6b8e20d1cb2d8c10cce062662f | d32d60470a7599768e2303b31178469d263fa3dae0aec07866cb6f84430de1a4 |

Licence texts (SHA-256): source-serif-4 5f94c3fd3a23131a417ab5a0c8452de57e70c3cfb9f604d88241f7065ebf9fd9,
hanken-grotesk e02ccb89a86839b22feff7872ff5cc355cc0f58318d29eee20e2cf83a612f16d.

### Engine pairing fonts (not used by the site; kept so you can switch type pairing)

Unmodified latin-subset woff2 builds from Fontsource 5.3.0 on the npm registry
(`https://registry.npmjs.org/<package>/-/<name>-5.3.0.tgz`).

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Bricolage Grotesque, Copyright 2022 The Bricolage Grotesque Project Authors | `bricolage-grotesque-latin-opsz-normal.woff2` | @fontsource-variable/bricolage-grotesque | a79fdb52d4a5c76552452f69202add96e287401fff03d3e8c0e38b4dcb5a99cd |
| Figtree, Copyright 2022 The Figtree Project Authors | `figtree-latin-wght-normal.woff2` | @fontsource-variable/figtree | 4ba7d3d096695818fe0686be4f1e82c6b05134e18a22260336130335027462dd |
| Funnel Display | `funnel-display-latin-wght-normal.woff2` | @fontsource-variable/funnel-display | c7d6c1438efb681269e694fe08ad84bf7f79a6b7939d495546217fcef1346802 |
| Funnel Sans | `funnel-sans-latin-wght-normal.woff2` | @fontsource-variable/funnel-sans | 478c99dc8be6e8df5baeb9c509140bc7817cb479d617d773038028da168ef3fd |
| Fraunces | `fraunces-latin-opsz-normal.woff2` | @fontsource-variable/fraunces | 7234ed860a9cc83045413c4faee63c960a8f2d1917adcf728119307d56e0d783 |
| Instrument Sans | `instrument-sans-latin-wght-normal.woff2` | @fontsource-variable/instrument-sans | 2ee17598a98d8a59e4df8152d015bec9ab8e4d5672cc0ab42bef806b568e3971 |
| Newsreader | `newsreader-latin-opsz-normal.woff2` | @fontsource-variable/newsreader | 6e4f2958c3a7c4a80acde4e5a679abe7e01bc1e30b92be3c7a8b696ef401d101 |
| Schibsted Grotesk | `schibsted-grotesk-latin-wght-normal.woff2` | @fontsource-variable/schibsted-grotesk | 4c8b93f431d462c696e12b9d6a033feb3394d36e66e781357c496b95d8a75e05 |
| Archivo | `archivo-latin-standard-normal.woff2` | @fontsource-variable/archivo | e3a28eade21a900c7155a247757f4b2834c07bb7ef07ad7efa55cebaac1e8f5e |
| Young Serif | `young-serif-latin-400-normal.woff2` | @fontsource/young-serif | 6ba68b9927ad2a640d32cbea050ffc2b5d0ae6cbaa785afe470da9d6bf0ef39f |
| Public Sans | `public-sans-latin-wght-normal.woff2` | @fontsource-variable/public-sans | 5ed4d31c988e73b258894244f209069ebe77dc7e564861954b21198b6de90d68 |

Licence texts (SHA-256): bricolage-grotesque 923f4ddf0fd39f9b7794ab0df7332f3d95dc43e8ad7ec2289d6d9e8491177f51,
figtree ee23e6c84000126692e112ff067b456470493349f993ceaa8b4d3766dd6fad5d; the others are listed in
`src/engine/NOTICE.md`.

## npm dependencies

Installed by `npm install`, not shipped in this folder. Exact versions are pinned in `package.json`.

| Package | Version | Licence | Used for |
| --- | --- | --- | --- |
| next | 16.4.6 | MIT | framework |
| react, react-dom | 19.3.1 | MIT | UI |
| motion (motion.dev) | 14.6.0 | MIT | UI motion through `motion/react`: the card shuffle in the features bento (`src/components/card-deck.tsx`) and the tab change in the account preview |
| animejs | 4.5.0 | MIT | the hero payment sequence and its SVG line drawing (`src/components/hero-payment.tsx`) |
| tailwindcss, @tailwindcss/postcss | 4.3.3 | MIT | layout utilities |
| typescript | 5.9.3 | Apache-2.0 | types |
| eslint, eslint-config-next, @types packages | see package.json | MIT | lint, types |

Only the free MIT packages are used: no Motion+ code. Licences checked on the npm registry on
2026-10-24 (`npm view <pkg>@<version> license`).

## Motion

One tool per job: Motion for UI motion (card shuffle, tab panels), anime.js for the one timed
sequence with SVG drawing (hero payment), and the engine's own helpers (CSS, the Web Animations
API, View Transitions and IntersectionObserver) for scroll reveals, count-up figures, smooth
in-page links and the theme switch. No GSAP.

## Photographs (Pixabay, demo content)

Two photos from Pixabay under the Pixabay Content License (https://pixabay.com/service/license-summary/),
fetched through the official API on 2026-10-24. Changes: cropped to 1200 x 800, turned into a
duotone in the mint palette (bottle green #0E2620 to pale mint #F3F8F5) and saved as WebP. No
faces, logos or brands. They are demo content: replace them before launch if you prefer your own.

| File | Pixabay ID | Page | Photographer | SHA-256 (as shipped) |
| --- | --- | --- | --- | --- |
| `src/assets/images/solo-potter.webp` | 1139098 | https://pixabay.com/photos/clay-pottery-hands-potter-1139098/ | LubosHouska | 99f05a7423e555035ac256de4f9aac71c6e144fdfddafea52b7f1f9f05f51d20 |
| `src/assets/images/studio-workshop.webp` | 4863393 | https://pixabay.com/photos/workshop-carpenter-crafts-artisan-4863393/ | ThMilherou | 4ead1446d1166536e546b13680637486ca1e1da940b939b7c746a3b3d1e8a021 |

## Not third-party

The Sorrel mark, the few control glyphs (menu, close, theme, busy), the card and invoice
drawings, the pot cards, the payment card, the account preview and the glass fallback drawing
were made for this template. Sorrel and every business, person and figure on the site
are fictional samples.

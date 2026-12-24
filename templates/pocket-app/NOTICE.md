# Notices

The template's own code, styles and artwork (everything under `src/` except the files listed
below, plus `public/images/phone-fallback.svg` and `src/app/icon.svg`) are original work for
Cardzo, released under the MIT licence in `LICENSE`. That includes the copied Cardzo
engine in `src/engine/` (its own notices are in `src/engine/NOTICE.md`), the added theme
`src/engine/tokens/themes/sundial.css`, the TypeScript declaration files `src/engine/**/*.d.ts`
and the 3D phone scene `src/scenes/phone.js`.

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
Not used by this template's scene, but kept because the engine's runner can load the other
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

Unmodified latin-subset woff2 builds from Fontsource 5.3.0 on the npm registry
(`https://registry.npmjs.org/<package>/-/<name>-5.3.0.tgz`). The site uses Funnel Display and
Funnel Sans; the other families come with the engine so you can switch type pairing. Licence
texts are in `src/engine/fonts/LICENSE-<family>.txt`. You may embed and ship the fonts with a
website; you may not sell the font files on their own.

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Funnel Display, Copyright 2023 The Funnel Project Authors | `funnel-display-latin-wght-normal.woff2` | @fontsource-variable/funnel-display | c7d6c1438efb681269e694fe08ad84bf7f79a6b7939d495546217fcef1346802 |
| Funnel Sans, Copyright 2023 The Funnel Project Authors | `funnel-sans-latin-wght-normal.woff2` | @fontsource-variable/funnel-sans | 478c99dc8be6e8df5baeb9c509140bc7817cb479d617d773038028da168ef3fd |
| Fraunces | `fraunces-latin-opsz-normal.woff2` | @fontsource-variable/fraunces | 7234ed860a9cc83045413c4faee63c960a8f2d1917adcf728119307d56e0d783 |
| Instrument Sans | `instrument-sans-latin-wght-normal.woff2` | @fontsource-variable/instrument-sans | 2ee17598a98d8a59e4df8152d015bec9ab8e4d5672cc0ab42bef806b568e3971 |
| Newsreader | `newsreader-latin-opsz-normal.woff2` | @fontsource-variable/newsreader | 6e4f2958c3a7c4a80acde4e5a679abe7e01bc1e30b92be3c7a8b696ef401d101 |
| Schibsted Grotesk | `schibsted-grotesk-latin-wght-normal.woff2` | @fontsource-variable/schibsted-grotesk | 4c8b93f431d462c696e12b9d6a033feb3394d36e66e781357c496b95d8a75e05 |
| Bricolage Grotesque | `bricolage-grotesque-latin-opsz-normal.woff2` | @fontsource-variable/bricolage-grotesque | a79fdb52d4a5c76552452f69202add96e287401fff03d3e8c0e38b4dcb5a99cd |
| Figtree | `figtree-latin-wght-normal.woff2` | @fontsource-variable/figtree | 4ba7d3d096695818fe0686be4f1e82c6b05134e18a22260336130335027462dd |
| Archivo | `archivo-latin-standard-normal.woff2` | @fontsource-variable/archivo | e3a28eade21a900c7155a247757f4b2834c07bb7ef07ad7efa55cebaac1e8f5e |
| Young Serif | `young-serif-latin-400-normal.woff2` | @fontsource/young-serif | 6ba68b9927ad2a640d32cbea050ffc2b5d0ae6cbaa785afe470da9d6bf0ef39f |
| Public Sans | `public-sans-latin-wght-normal.woff2` | @fontsource-variable/public-sans | 5ed4d31c988e73b258894244f209069ebe77dc7e564861954b21198b6de90d68 |

Licence texts (SHA-256): funnel-display 0a5657602834003a3c4e41cdf23c2862ab343cf005c6335381a75385290e0c1e,
funnel-sans d9ab159dc929ab220993a8cd08dd13138dfe1d55699427415174cf435c0c67fe; the others are
listed in `src/engine/NOTICE.md`.

## npm dependencies

Installed by `npm install`, not shipped in this folder: Next.js, React, React DOM (MIT),
Tailwind CSS and @tailwindcss/postcss (MIT), TypeScript (Apache-2.0), ESLint and
eslint-config-next (MIT). Exact versions are pinned in `package.json`.

## Motion

No animation library is included. Motion uses CSS transitions, the Web Animations API, the
View Transitions API and IntersectionObserver. No GSAP.

## Not third-party

App screens, icons, store badge stand-ins, QR placeholder, the phone fallback drawing and the
app icon were drawn for this template. The store badges are neutral stand-ins, not Apple or
Google artwork; see `IMAGES.md` before launch.

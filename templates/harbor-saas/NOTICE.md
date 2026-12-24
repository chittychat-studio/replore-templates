# Notices

The template's own code, styles and artwork (everything under `src/` except the files listed
below, plus `src/app/icon.svg`) are original work for Cardzo, released under the MIT licence
 in `LICENSE`. That includes the copied Cardzo engine in `src/engine/` (its own notices are
in `src/engine/NOTICE.md`), the added theme `src/engine/tokens/themes/harbor.css` and the
TypeScript declaration files `src/engine/**/*.d.ts`.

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
Not used by this template's scene (ribbon-flow), but kept so the engine runner can load the other
engine scenes that need them.

| File | SHA-256 (as shipped) |
| --- | --- |
| `src/engine/three/vendor/three/addons/GLTFLoader.js` | ad114074806b6d4ef28b7b3744cb19c30d4be3d2a08b178181572ec22f76ba0b |
| `src/engine/three/vendor/three/addons/BufferGeometryUtils.js` | ce6b8c82f29e4ad7e8e330ce2bccd921de6c36a5c05c8f50f9a8b039596b8551 |
| `src/engine/three/vendor/three/addons/SkeletonUtils.js` | 6ed06893a413aea61b6031867cb145a2e6f79b92a4f70f5cb24b403c262e9308 |

## webgl-noise 3D simplex noise (MIT)

The `GLSL_NOISE` string in `src/engine/three/kit.js`, by Ashima Arts and Stefan Gustavson
(https://github.com/ashima/webgl-noise). Not used by ribbon-flow; kept with the shared kit. Full
licence text in `src/engine/NOTICE.md`.

## Fonts (SIL Open Font License 1.1)

The site uses the engine's harbor pairing: Red Hat Display for titles and Red Hat Text for text,
tables and forms. Licence texts are in `src/engine/fonts/LICENSE-<family>.txt`. You may embed and
ship the fonts with a website; you may not sell the font files on their own.

### Red Hat Display and Red Hat Text (the fonts this site uses)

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
| Red Hat Display, Copyright 2024 The Red Hat Project Authors | `red-hat-display-latin-wght-normal.woff2` | `redhatdisplay/RedHatDisplay[wght].ttf`; wght 500-900 | 46c9d4c4a2415e7e72020b318f5cda2bcbc9018d78b1a67e480a76d8d6e4b379 | 0b6ca4651b265c1d350e587147b5c11ee6273b1962a5c7c09f485eaf809991ad |
| Red Hat Text, Copyright 2024 The Red Hat Project Authors | `red-hat-text-latin-wght-normal.woff2` | `redhattext/RedHatText[wght].ttf`; wght 400-700 | 52343c51f688537b72967b78a7883ac29d96d698e0f0707bb11bac1987e0855d | cc60ac2ab48f6872da02d2dfebd49a01b673941a889b297af84536de97c08794 |

| Licence text | SHA-256 |
| --- | --- |
| `src/engine/fonts/LICENSE-red-hat-display.txt` | 435fbfb7e66988b2a06686a4cb966faec733f35d8fe100a1601573c27f3e0bb8 |
| `src/engine/fonts/LICENSE-red-hat-text.txt` | 435fbfb7e66988b2a06686a4cb966faec733f35d8fe100a1601573c27f3e0bb8 |

### Engine pairing fonts (not used by the site; kept so you can switch type pairing)

Unmodified latin-subset woff2 builds from Fontsource 5.3.0 on the npm registry
(`https://registry.npmjs.org/<package>/-/<name>-5.3.0.tgz`). Hashes of the other engine families are
in `src/engine/NOTICE.md`.

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Bricolage Grotesque, Copyright 2022 The Bricolage Grotesque Project Authors | `src/engine/fonts/bricolage-grotesque-latin-opsz-normal.woff2` | @fontsource-variable/bricolage-grotesque | a79fdb52d4a5c76552452f69202add96e287401fff03d3e8c0e38b4dcb5a99cd |
| Figtree, Copyright 2022 The Figtree Project Authors | `src/engine/fonts/figtree-latin-wght-normal.woff2` | @fontsource-variable/figtree | 4ba7d3d096695818fe0686be4f1e82c6b05134e18a22260336130335027462dd |

| Licence text | SHA-256 |
| --- | --- |
| `src/engine/fonts/LICENSE-bricolage-grotesque.txt` | 923f4ddf0fd39f9b7794ab0df7332f3d95dc43e8ad7ec2289d6d9e8491177f51 |
| `src/engine/fonts/LICENSE-figtree.txt` | ee23e6c84000126692e112ff067b456470493349f993ceaa8b4d3766dd6fad5d |

## npm dependencies

Installed by `npm install`, not shipped in this folder. Exact versions are pinned in
`package.json`; licences checked on 2026-10-24.

| Package | Version | Licence | Used for |
| --- | --- | --- | --- |
| next | 16.4.6 | MIT | framework |
| react, react-dom | 19.3.1 | MIT | UI |
| motion (motion.dev) | 14.6.0 | MIT | UI motion through `motion/react`: hero app cards, tab pill and views, on-time ring, the quote deck (card shuffle). Free MIT package only; no Motion+ code |
| animejs | 4.5.0 | MIT | the How it works route drawing (`svg.createDrawable`, `stagger`) |
| @radix-ui/react-tabs | 1.2.1 | MIT | accessible tabs under `src/components/ui/tabs.tsx` |
| tailwindcss, @tailwindcss/postcss | 4.3.3 | MIT | styles |
| typescript | 5.9.3 | Apache-2.0 | types |
| eslint, eslint-config-next | 9.39.5, 16.4.6 | MIT | lint |

`src/components/ui/tabs.tsx` is written to the shadcn/ui pattern (shadcn/ui, MIT,
https://github.com/shadcn-ui/ui): thin wrappers over Radix primitives with `data-slot` hooks,
restyled with this template's palette roles. No Kokonut UI, Kokonut UI Pro, Bklit Studio or
21st.dev code is included.

## Motion

One tool per job: Motion (`motion/react`) for UI motion, anime.js for the SVG route drawing,
three.js for the hero scene, and the engine's native helpers (CSS transitions and keyframes,
the Web Animations API, the View Transitions API, IntersectionObserver) for section entrances,
count-up figures and the theme switch. No element is animated by two libraries. No GSAP.

## Photos (Pixabay Content License, demo content)

Downloaded through the Pixabay API on 2026-10-24, cropped and graded into the palette
(saturation 50%, contrast 108%, an 8% paper tint) and saved as WebP. Pixabay Content License:
free for commercial use, no attribution required, credited here anyway. No faces, logos or
brands. Replace them with your own photos before you publish.

| File | Pixabay ID | Source | Author | SHA-256 (as shipped) |
| --- | --- | --- | --- | --- |
| `src/media/floor-aisle.webp` (682 x 853) | 408222 | https://pixabay.com/photos/high-level-rack-warehouse-range-408222/ | delphinmedia | 2b31ae579c71e998a3de02a5f6e8167e9536680b604337bbb1079153d0d4bfee |
| `src/media/dock-aerial.webp` (1280 x 548) | 4408573 | https://pixabay.com/photos/production-facility-logistic-4408573/ | marcinjozwiak | f2fb1d55a0fde7a9a50c20b3f0cf73b75285f2a366208a125705203a9ee3f1c8 |

## Not third-party

The Harbor mark, control glyphs (menu, close, theme, disclosure), app interface, charts, ribbon fallback drawing, 404 illustration and
favicon were drawn for this template. Customer names, people and figures are invented sample
content; no real company's logo is used.

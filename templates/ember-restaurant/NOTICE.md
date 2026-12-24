# Notices

The template's own code, styles, content and artwork (everything under `src/` and `public/`
except the files listed below) is original work by Cardzo, released under the MIT licence
 in `LICENSE`. This includes the Cardzo template engine files copied into `src/engine/`
(tokens, motion helpers, `three/kit.js`, `three/runner.js`, `three/scene.css`) and the new
`hearth` scene in `src/engine/three/scenes/hearth.js`.

The third-party files below keep their own licences. The MIT licence does not cover them and
does not restrict what their own licences allow.

## three.js 0.186.1 (MIT)

- Files: `src/engine/three/vendor/three/three.module.js`, `src/engine/three/vendor/three/three.core.js`
- Licence: MIT, full text in `src/engine/three/vendor/three/LICENSE` (Copyright 2010-2026 three.js authors)
- Source: https://registry.npmjs.org/three/-/three-0.186.1.tgz (files from `build/`), unchanged
- npm integrity: sha512-blFeqb49wRCSGUGj7gtpfnSGHy2lwDk94RhUmS1c/hTby70kvChbWpkJ4Pm1390LqzzvTmzgXKHPEafJwCb8jA==
- SHA-256:
  - `three.module.js` 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea
  - `three.core.js` 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6

## Fonts (SIL Open Font License 1.1)

Unmodified latin-subset woff2 builds from Fontsource on the npm registry. Licence texts are in
`src/engine/fonts/LICENSE-<family>.txt`. You may use, embed and bundle them with websites and
software, including commercial ones; you may not sell the font files on their own.

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Fraunces (variable: wght, opsz), Copyright 2020 The Fraunces Project Authors | `src/engine/fonts/fraunces-latin-opsz-normal.woff2` | @fontsource-variable/fraunces 5.3.0 | 7234ed860a9cc83045413c4faee63c960a8f2d1917adcf728119307d56e0d783 |
| Instrument Sans (variable: wght), Copyright 2022 The Instrument Sans Project Authors | `src/engine/fonts/instrument-sans-latin-wght-normal.woff2` | @fontsource-variable/instrument-sans 5.3.0 | 2ee17598a98d8a59e4df8152d015bec9ab8e4d5672cc0ab42bef806b568e3971 |

Package tarballs: `https://registry.npmjs.org/<package>/-/<name>-5.3.0.tgz`.

## npm packages installed at build time (not shipped in this folder)

Pinned in `package.json`, downloaded by `npm install`, each under its own licence:

| Package | Version | Licence | Source |
| --- | --- | --- | --- |
| astro | 5.18.2 | MIT | https://www.npmjs.com/package/astro |
| typescript (dev) | 5.9.3 | Apache-2.0 | https://www.npmjs.com/package/typescript |
| @astrojs/check (dev) | 0.9.12 | MIT | https://www.npmjs.com/package/@astrojs/check |

The built site contains Astro's small runtime only where a page uses it; no other third-party
code is shipped.

## Changes to engine files

- `src/engine/three/runner.js`: the `SCENES` map lists only the `hearth` scene, so the bundler
  does not look for engine scenes this template does not include. No other change.
  - SHA-256 of the engine original: 3961975c3db96bc3f6fc1e0cdcee628cdd524458252d5a229b99f508293428d1
  - SHA-256 as shipped: e74cce6228a45b2cee7bf8df83bb561e49f1f6278967708725875462f96c9a4e

## Images

No photographs or third-party images are included. Every picture is original artwork made for
this template:

- `public/images/hearth-light.svg` and `public/images/hearth-dark.svg`: the hero scene's still
  frames, drawn from the scene's own geometry.
  SHA-256 light cd79599bb526aad798924f197f8f07b949dac276af8eb188a96aa582f0623ea7,
  dark c2aae68ec9b4a6d40cc442d08b9cec756ce2c634f1b46e5f45eefbbe97b702b3
- `public/favicon.svg` and `src/components/Mark.astro`: the Alder mark.
- `src/components/art.ts`: the ten drawn placeholders (dishes, chef, rooms, woodstore, map).

## Motion

All motion uses browser features only (CSS transitions and keyframes, the Web Animations API,
IntersectionObserver, the View Transitions API) plus three.js for the one hero scene. No
animation library is included. No GSAP.

## Guidance followed (no files included)

Written guidance only, no code or files copied: Impeccable (https://github.com/pbakaus/impeccable,
Apache-2.0), taste-skill (https://github.com/Leonxlnx/taste-skill, MIT) and Emil Kowalski's
skills (https://github.com/emilkowalski/skills, MIT): emil-design-eng, review-animations,
animation-performance, break-ui.


## Sample photographs (Pixabay)

Demo content only. Replace these with your own photographs before launch. They are adapted from Pixabay
and used under the Pixabay Content License: free for commercial use, no attribution required, and not to be
sold or redistributed on their own. None shows a recognisable person, brand or logo.

| File | Source and changes | URL | Licence | SHA-256 |
| --- | --- | --- | --- | --- |
| public/images/hero-oven.webp | Pixabay photo 4295268 by Alexas_Fotos, cropped to 656x821 with a light contrast and saturation adjustment | https://pixabay.com/photos/grill-bricked-up-fire-flames-blaze-4295268/ | Pixabay Content License (https://pixabay.com/service/license-summary/) | 689b7ed006d805de450374b6e761dec9390352077a9ec76fd4ee0d30b2756b64 |
| public/images/plums.webp | Pixabay photo 3641849 by NoName_13, cropped to 792x792 with a light contrast and saturation adjustment | https://pixabay.com/photos/plum-cake-plums-streusel-cake-cakes-3641849/ | Pixabay Content License (https://pixabay.com/service/license-summary/) | 981cf6f74b67110b1dd59ee1f1639b1e539ae66c305e712a8e3cd6e4c4588b76 |
| public/images/woodstore.webp | Pixabay photo 9827953 by cecigre, cropped to 1280x720 with a light contrast and saturation adjustment | https://pixabay.com/photos/by-woodshed-wood-three-fuel-9827953/ | Pixabay Content License (https://pixabay.com/service/license-summary/) | 6455b12d7cf4abb626e1ac81acd41bd6859015ec371c6a274d65695ebfee34b1 |
| public/images/dining-room.webp | Pixabay photo 1433494 by JillWellington, cropped to 1280x720 with a light contrast and saturation adjustment | https://pixabay.com/photos/dinner-table-home-table-setting-1433494/ | Pixabay Content License (https://pixabay.com/service/license-summary/) | fadd616f625b5de60a2b889201cf305bf0657af6150f5e4957b4d492bf65d5c5 |

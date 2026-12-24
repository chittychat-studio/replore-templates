# Notices: Tidepool (personal finance app template)

The template's pages, styles, scripts, the 3D pebble scene (`js/scene-pebble.js`), its rendered still and the
drawn art (`*.html`, `css/`, `js/`, `assets/favicon.svg`, `assets/img/pebble-still.webp`, `assets/img/grain.png`,
generated noise) and the Cardzo engine (`engine/tokens/`, `engine/motion/`, `engine/three/kit.js`,
`engine/three/runner.js`, `engine/three/scene.css`, `engine/three/scenes/`) are original work for Cardzo, released under
the MIT licence (`LICENSE`). The third-party files below keep their own licences. The engine's full
notice is in `engine/NOTICE.md`.

## Libraries (MIT)

| File | Package and version | Licence | Source | SHA-256 |
| --- | --- | --- | --- | --- |
| `engine/three/vendor/three/three.module.js` | three 0.186.1 | MIT, `engine/three/vendor/three/LICENSE` | https://registry.npmjs.org/three/-/three-0.186.1.tgz | 9052042d676cb0fdc1ddfefe193053f34b7ac0513a616fdac4535d49987812ea |
| `engine/three/vendor/three/three.core.js` | three 0.186.1 | MIT | same | 9edde002b066a9a05676a6127f67735b62baf399bdea529f2f7e31657da769e6 |
| `engine/vendor/motion/motion.js` | motion 14.6.0 (UMD build) | MIT, `engine/vendor/motion/LICENSE.md` | https://www.npmjs.com/package/motion | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `engine/vendor/anime/anime.esm.min.js` | animejs 4.5.0 (ES module) | MIT, `engine/vendor/anime/LICENSE.md` | https://www.npmjs.com/package/animejs | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |

three.js draws the pebble; anime.js runs the payday fill and the flow lines; Motion's `inView` triggers the
arrivals. The unused three.js addons are listed with checksums in `engine/NOTICE.md`.

## Font (SIL Open Font License 1.1)

| Family | File | Package | SHA-256 |
| --- | --- | --- | --- |
| Sora, Copyright 2019 The Sora Project Authors | `assets/fonts/sora-latin-wght-normal.woff2` | @fontsource-variable/sora 5.3.0 | fa26406eeda9a3c6ec3d9ea8813c3045d6dc755e30c716d5c094e8ef43be5a7f |

Licence text: `assets/fonts/LICENSE-sora.txt`.

## Photos

None. The style's colour fields, glass, charts and the pebble are all our own.

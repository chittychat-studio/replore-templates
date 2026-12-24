# Notices: The Inkwell and Ivy (victorian-bookshop template)

The template's own code, styles, content and drawn art (`*.html`, `css/`, `js/`, the SVG engraving of the shop front,
the corner pieces and fleurons, the CSS book, spines and bookplate, `assets/favicon.svg`) and the copied Cardzo engine
files (`engine/`) are original work for Cardzo, released under the MIT licence (`LICENSE`). The third-party
files below keep their own licences; the MIT licence does not cover them and does not restrict what their own
licences allow. Files are unchanged unless a change is listed.

## Motion 14.6.0 (MIT)

- Files: `vendor/motion/motion.js` (UMD build, gives `window.Motion`), `vendor/motion/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/motion@14.6.0/dist/motion.js (downloaded once, served locally; no runtime CDN)
- Licence: MIT, Copyright (c) 2024 Motion B.V.

| File | SHA-256 |
| --- | --- |
| `vendor/motion/motion.js` | 5cd165acfdf8e14ca5358c3d876142e5465419ee0d100bcf195da474cf8db2bf |
| `vendor/motion/LICENSE.md` | 1bf0dc3f7727723e5a032ed12164a47cf92c05204cb1a3485f123c24e2833ed1 |

## anime.js 4.5.0 (MIT)

- Files: `vendor/anime/anime.esm.min.js` (ES module), `vendor/anime/LICENSE.md`
- Source: https://cdn.jsdelivr.net/npm/animejs@4.5.0/dist/bundles/anime.esm.min.js (served locally)
- Licence: MIT, Copyright (c) Julian Garnier

| File | SHA-256 |
| --- | --- |
| `vendor/anime/anime.esm.min.js` | a19015a1a92d52025a2fb6703b6d67eadd1cc2aeaf880770e96e04cf6aa07be1 |
| `vendor/anime/LICENSE.md` | 3f3e835a9952cfc2a6ca836fb95b3257c981f24fa3ef51249055acb09931897b |

## Fonts (SIL Open Font License 1.1)

Downloaded once from the Fontsource npm packages (latin subset, woff2) and served locally; OFL text from google/fonts
next to each font in `fonts/`.

| File | Family, source | SHA-256 |
| --- | --- | --- |
| `fonts/playfair-display-latin-wght-normal.woff2` | Playfair Display (variable), `@fontsource-variable/playfair-display@5.2.8` | e0c764a8e9e1cce92163c55bac4b2ad6cd4cf8c696ce2289ab5c41565e65b7e2 |
| `fonts/playfair-display-latin-wght-italic.woff2` | Playfair Display italic (variable), same package | 54af24bd0f911f0fd7399d5445ea2023ff501d6a69f2d728f1213072f977ab14 |
| `fonts/LICENSE-playfair-display.txt` | https://github.com/google/fonts/blob/main/ofl/playfairdisplay/OFL.txt | 566be814f8e96e93dfa16101331557eb6b5467e9e03f627c0910fe93ca12300e |
| `fonts/cormorant-sc-latin-500-normal.woff2` | Cormorant SC 500, `@fontsource/cormorant-sc@5.2.8` | 8c674c81bae0fd413c3f67797913b7e1d0e8454b8ce384e1261e6f91721116f2 |
| `fonts/cormorant-sc-latin-700-normal.woff2` | Cormorant SC 700, same package | 1948d191eb000b41763e02121bbe5c41bb87895a03d26cda20a691e82ef09aab |
| `fonts/LICENSE-cormorant-sc.txt` | https://github.com/google/fonts/blob/main/ofl/cormorantsc/OFL.txt | 60700d351cac4650c51f3f9db318d2a420f8b45052dba2715eb5fec41f0f6956 |
| `fonts/libre-caslon-text-latin-400-normal.woff2` | Libre Caslon Text 400, `@fontsource/libre-caslon-text@5.2.7` | 29310efc1007f608549e29ff78fa5ce8dffe0c1aa82c21b082d1de9dfc7334f0 |
| `fonts/libre-caslon-text-latin-400-italic.woff2` | Libre Caslon Text 400 italic, same package | 20eac03c053229ce982a337fce41f12e42e18d33c4e29d8e89188ef4fa970425 |
| `fonts/libre-caslon-text-latin-700-normal.woff2` | Libre Caslon Text 700, same package | 2819c345e64c715cc4235a5e9c3576351d28b4c0bbbeb934fcbd50ceab0406a0 |
| `fonts/LICENSE-libre-caslon-text.txt` | https://github.com/google/fonts/blob/main/ofl/librecaslontext/OFL.txt | a294245c822c5aa9fd9a9f3189418e99415428be5fecadf797793d5d8f6a3ad3 |

## Pixabay media (Pixabay Content License)

Demo photos from Pixabay, free for commercial use under the Pixabay Content License
(https://pixabay.com/service/license-summary/), fetched through the official API. They are demo content: replace them
with your own before you publish. No faces, logos or readable publisher marks.

| File | Pixabay ID | Page | Author | Change | SHA-256 |
| --- | --- | --- | --- | --- | --- |
| `assets/plate-bound.webp` | 8405721 | https://pixabay.com/photos/books-leather-old-antique-binding-8405721/ | Joa70 | cropped 9:11, saturation 0.85, warm tint 8% | c50bda89a23d3e83ed7da0c0235fed2e19e018d09dddc1e0185d4962fc9b9763 |
| `assets/plate-pages.webp` | 10225493 | https://pixabay.com/photos/old-pages-literature-historical-10225493/ | Arturo_Anez | cropped 9:11, saturation 0.7, warm tint 10% | 5ed801dc96e5fca442613cfc16e42b370c170b33c173f0f18760b5d6ab1d5f9b |
| `assets/plate-cloth.webp` | 7391126 | https://pixabay.com/photos/books-antique-books-library-7391126/ | Janvanbizar | cropped 9:11, saturation 0.85, warm tint 8% | 8594bcec03e3adcf0d33d1b0be8ab7654ad1fe29792ca08fa233cb30bd095b82 |
| `assets/shelves.webp` | 419254 | https://pixabay.com/photos/library-books-old-books-419254/ | stux | cropped 7:5, saturation 0.85, warm tint 6% | 4a5aceb69e52ab27dfaa16341416451021c79ad8af394fbc9e8c9cc3c695fc2d |

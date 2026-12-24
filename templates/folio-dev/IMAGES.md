# Images

Every picture on the site, where it lives and what to replace it with. All paths are set in
`content.js` (except the hero stills and the favicon, which are set in `js/app.js` and
`index.html`). The placeholders are drawn for this template in the harbour palette; they are
finished enough to publish, but your own work will always sell you better.

Use the same aspect ratio as the placeholder so nothing jumps while the page loads. PNG, JPG,
WebP, AVIF and SVG all work.

| Slot | File | Aspect, size | Subject of the placeholder | Replace with |
| --- | --- | --- | --- | --- |
| Project cover: Tidepool | `assets/covers/tidepool.svg` | 16:10, 1600 x 1000 | Two device logs merging into one shared log | A real screenshot or a diagram still of the project |
| Project cover: Maasline departures | `assets/covers/maasline.svg` | 16:10, 1600 x 1000 | A tram stop display with live minutes | Photo of the display in situ, or the app screen |
| Project cover: Fieldbook | `assets/covers/fieldbook.svg` | 16:10, 1600 x 1000 | Survey plots on a tidal-flat map and the count panel | The app on a tablet, or a screen capture |
| Project cover: Kassa checkout | `assets/covers/kassa.svg` | 16:10, 1600 x 1000 | Network waterfall before and after | Your own before and after trace |
| Project cover: Inkwell | `assets/covers/inkwell.svg` | 16:10, 1600 x 1000 | A shared document with two named cursors | The editor in use |
| Project cover: Berth board | `assets/covers/berth.svg` | 16:10, 1600 x 1000 | Vessels as bars on a quay timeline | The planning board screen |
| Project cover: Swatch | `assets/covers/swatch.svg` | 16:10, 1600 x 1000 | Token file, swatches and a contrast report | Terminal output or generated docs |
| Project cover: Lowband | `assets/covers/lowband.svg` | 16:10, 1600 x 1000 | A recorded tunnel journey as a bandwidth trace | The extension panel |
| Portrait (About) | `assets/portrait.svg` | 4:5, 960 x 1200 | Head and shoulders drawn in the hero's dots | A portrait photo, cropped 4:5, face in the upper third |
| Hero still, wide | `assets/scenes/wave-mark-3x1.svg` | 3:1, 1800 x 600 | The 3D dot field with the initials, one still frame | A WebP capture of your own scene (see below) |
| Hero still, phone | `assets/scenes/wave-mark-4x3.svg` | 4:3, 1200 x 900 | The same field framed for a phone | A WebP capture of your own scene |
| Favicon | `assets/favicon.svg` | 1:1, 64 x 64 | Four buoy-yellow dots on harbour navy | Your mark |
| CV download | `assets/cv/nadia-rahimi-cv.pdf` | A4 PDF | A one-page sample CV | Your CV; update `person.cv` in `content.js` |

Covers appear cropped to 2:1 in the large featured slot on the home page; keep the subject in
the middle 80 percent of the height.

## The hero stills

The still image shows before the 3D field loads, when WebGL is missing, with reduced motion,
and when `index.html` is opened from disk. It is drawn with the template's own initials "NR",
so after you change `person.initials` it no longer matches. To capture your own:

1. Serve the folder (`python -m http.server 8000`) and open
   `http://localhost:8000/index.html?capture#/` with reduced motion turned on in your system.
2. In the browser console run
   `copy(await window.folioScene.ready.then(() => window.folioScene.snapshot("image/webp", 0.86)))`
   and paste the data URL into a file, or follow `engine/three/tools/render-fallback.md`.
3. Save as `assets/scenes/wave-mark-3x1.webp` (and a phone-width capture as `-4x3.webp`) and
   change the two file names in `viewHome()` in `js/app.js`.

## Alt text

Each cover and the portrait carry alt text in `content.js`. Describe what the picture shows,
not what it is for ("A tram stop display listing the next trams", not "Project image").
The hero stills are decorative (`alt=""`); the headline says what the page is.

# Images: Mochi

Mochi ships with no photographs and no stock media. Clay Style lives on soft shapes, so every
picture is ours: CSS clay (rounded elements with an inner highlight and a soft shadow), the
three.js clay scene, and one still rendered from that scene.

| Where | What it shows | Made with | File |
| --- | --- | --- | --- |
| Home hero | Eight clay shapes around the phone | three.js (`js/clay-scene.js`) | rendered live |
| Home hero, before the scene starts or without WebGL | The same shapes, finished pose | rendered from our scene, 869 x 791 WebP | `assets/clay-hero.webp` |
| Phones, week tray, widgets, steps, Try page, 404 | Clay pebbles, lumps and a cairn | CSS (`.pb`, `.lump` in `css/site.css`) | in the pages |
| Logo, favicon | A peach pebble | SVG | `content.js` (`logo`), `assets/favicon.svg` |

## Re-rendering the still

After changing colours or shapes, open the home page over http, wait two seconds, and in the
console run `copy(document.querySelector("[data-clay-scene]").snapshot())`. Paste the data URL
into a decoder and save it over `assets/clay-hero.webp`, then update its width and height in
`index.html`.

## Adding photographs

If you add a photograph, use your own or a licensed stock image (no
recognisable faces, no logos), put it in `assets/`, give it a width and height, and record its ID,
page URL and author here and in `NOTICE.md`.

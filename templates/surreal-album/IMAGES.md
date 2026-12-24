# Images: Salt Hours

The record in the hero is not a photograph: `js/record-scene.js` draws it on a canvas over the photograph (grooves,
label, sheen, the sun's rim light, its shadow on the salt by day and its reflection in the lake by night). The sleeve
disc is inline SVG in `index.html`; the favicon, the logo mark and the 404 art are our SVG.

The photographs are Pixabay demo content (Pixabay Content License), downloaded through the Pixabay API, cropped and
graded slightly warmer (dusk) or cooler (night) so they sit in the palette. No faces, no people, no logos.

| File | What it shows | Pixabay ID, page, author |
| --- | --- | --- |
| `assets/img/hero-dusk.webp` | Salt flat with hexagon plates, sun on the horizon (hero, light theme) | 594606, https://pixabay.com/photos/salt-lake-atacama-desert-hexagons-594606/, TravelCoffeeBook |
| `assets/img/hero-night.webp` | Milky Way over a still salt lake (hero, dark theme) | 2832866, https://pixabay.com/photos/the-atacama-desert-chile-salar-flats-2832866/, Andrew-Art |
| `assets/img/sleeve.webp` | Pink clouds over a salt flat (the sleeve) | 2134626, https://pixabay.com/photos/salar-uyuni-sunset-bolivia-2134626/, israelroca |
| `assets/img/lake.webp` | Mountains reflected in a salt lake at dusk (liner notes band) | 1802043, https://pixabay.com/photos/bolivia-uyuni-salt-lake-1802043/, otsuka88 |
| `assets/img/mist.webp` | Dunes in haze (lyric band) | 2583692, https://pixabay.com/photos/desert-landscape-highland-mountain-2583692/, StockSnap |
| `assets/img/hexagons.webp` | Salt plates running to dark mountains at sunrise (liner notes page) | 2379007, https://pixabay.com/photos/sunrise-salt-flats-landscape-flat-2379007/, whitfieldink |
| `assets/favicon.svg` | Record setting into the horizon | our SVG |

Swapping the hero photograph: the record sits where the sun (dusk) or the water line (night) is, set as fractions
of the image in `SCENES` at the top of `js/record-scene.js` (`x`, `y`, and the image `w`, `h`). Measure your photo
and change those four numbers.

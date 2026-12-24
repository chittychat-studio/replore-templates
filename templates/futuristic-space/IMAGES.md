# Images: Perigee

Photos are demo content from Pixabay (Pixabay Content License), found through the official API and resized or graded.
No faces, no logos. Replace them with your own; keep the sizes in the table so nothing shifts.

| File | Used for | Pixabay ID | Author | Page |
| --- | --- | --- | --- | --- |
| `assets/img/limb.webp` (1600x1062) | Hero: the edge of the Earth at orbital sunrise | 11096 | WikiImages | https://pixabay.com/photos/sunrise-atmosphere-earth-11096/ |
| `assets/img/night-map.webp` (1280x640) | Ground-track band: the Earth at night as a flat map, darkened | 140304 | 14398 | https://pixabay.com/photos/world-map-satellite-image-140304/ |
| `js/land.js` (data, not shipped as an image) | Which points of the dotted globe are land: sampled from this map's land and sea | 11048 | WikiImages | https://pixabay.com/photos/earth-map-atlas-cartology-world-11048/ |

Drawn in code (ours, MIT licence):

| File | What |
| --- | --- |
| `js/scene-orbit.js` | The three.js globe: land points, atmosphere line, the gold orbit, the satellite and its trail |
| `assets/img/globe-still.webp` (1200x1200) | Still of the globe shown before three.js loads, without WebGL and as the reduced-motion fallback; rendered from the same land points |
| Dispenser drawing (`index.html` + `js/home.js`) | SVG line drawing of the ring, sixteen ports and two microsat positions |
| 404 drawing (`404.html`) | SVG Earth, dashed orbit and a lost satellite |
| `assets/favicon.svg` | The Perigee mark |

Pixabay search ideas for your own swaps: "earth atmosphere sunrise space", "earth at night", "satellite in orbit"
(check every result for agency logos before use).

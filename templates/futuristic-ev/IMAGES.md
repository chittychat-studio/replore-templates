# Images: Arc

Photos are demo content from Pixabay (Pixabay Content License), fetched through the official API on 2026-10-24,
cropped and graded cooler and less saturated to sit with the graphite and orange palette. No faces, no logos, no
real car models. Replace them with your own photography; keep the file names or change the `src` in the HTML.

| File | What it is | Used for | Pixabay ID | Author | Page |
| --- | --- | --- | --- | --- | --- |
| `assets/img/cabin-road.webp` | Dusk motorway seen through a windscreen | Cabin section | 2602784 | StockSnap | https://pixabay.com/photos/car-road-trip-travel-ride-drive-2602784/ |
| `assets/img/switchback.webp` | Winding mountain road with light trails at night | Charging band background | 9990143 | sanoojck | https://pixabay.com/photos/road-landscape-curvy-mountains-9990143/ |

Made in code (our own art):
- The car itself: `js/scene-car.js` builds the coupe in three.js from an extruded side profile, a tinted
  greenhouse, five-blade or aero disc wheels and two light bars. No model file, no real car.
- `assets/img/arc-still.webp`: a still frame of that scene (transparent background), shown before WebGL starts,
  under reduced motion and where WebGL is missing. Re-capture it if you change the car.
- The design drawings (inline SVG), the hairline frame, the four-point star, `assets/favicon.svg`.

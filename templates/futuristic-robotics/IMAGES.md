# Images: Reach

The video and photos are demo content from Pixabay (Pixabay Content License), fetched through the official API on
2026-10-24, cropped, graded cool and desaturated to sit with the graphite and lime palette, and re-encoded small.
No faces, no logos, no real company marks. Replace them with your own footage of your own machine; keep the file
names or change the `src` in the HTML.

| File | What it is | Used for | Pixabay ID | Author | Page |
| --- | --- | --- | --- | --- | --- |
| `assets/video/arm.mp4` | A chrome robot arm turning its wrist in the dark (960x540, 11 s loop, muted, about 380 KB) | Hero camera panel, under the drawn heads-up display | 159021 | Dimitri_K | https://pixabay.com/videos/id-159021/ |
| `assets/img/arm-poster.webp` | A still frame of the same clip | Hero video poster, reduced motion and before playback | 159021 | Dimitri_K | https://pixabay.com/videos/id-159021/ |
| `assets/img/cell.webp` | Close-up of an industrial arm's wrist and two-finger gripper, desaturated | "The cell" photo with the four numbered callouts | 2791671 | jarmoluk | https://pixabay.com/photos/robot-arm-technology-robot-arm-2791671/ |
| `assets/img/aisle.webp` | Looking down a steel shelving aisle, black and white | "One night" chart background, darkened under a scrim | 3191763 | emkanicepic | https://pixabay.com/photos/steel-shelf-floor-shelf-level-3191763/ |

Made in code (our own art):
- The point cloud in "What it sees": `js/cloud.js` builds a three-shelf bay with seeded random boxes as points in
  three.js, with a sweeping scan line and the next pick in lime. No model file.
- `assets/img/cloud-fallback.webp`: a still frame of that scene, shown before WebGL starts and where WebGL is
  missing. Re-capture it if you change the bay.
- The heads-up display over the hero video (corner brackets, target lock, crosshair, joint readouts): inline SVG and
  HTML in `index.html`.
- The logo mark and `assets/favicon.svg`.

Callout positions on `cell.webp` are percentages in `js/content.js` (`callouts[].x` and `.y`): move them if you swap
the photo.

# Images: Fieldline

Every image slot in the template. The photo and video are Pixabay demo content (Pixabay Content License):
replace them with your own before you publish. No people, no faces, no logos.

| Slot | File | Source | Treatment |
| --- | --- | --- | --- |
| Hero sky (index) | none: drawn live | WebGL fragment shader in `js/aurora.js` (our own code) | Night in the dark theme, blue hour in the light theme; a CSS gradient stands in if WebGL is off |
| Hero ridge (index) | inline SVG in `index.html` | our own drawing | Flat silhouette on the horizon |
| Ray meters (index, changelog, 404) | none: CSS | `js/rays.js` | One ray per share of users |
| Closing band video (index) | `assets/aurora-peak.mp4` | Pixabay video ID 213425 by TungArt7, https://pixabay.com/videos/id-213425/ | 1280x720, 2.0 MB, muted, loops, plays inline, `preload="none"`, paused under reduced motion |
| Closing band poster | `assets/aurora-peak-poster.webp` | Pixabay video ID 213425 (its own thumbnail frame) | WebP |
| Changelog page head | `assets/aurora-lake.webp` | Pixabay photo ID 10491028 by suju-foto, https://pixabay.com/photos/aurora-borealis-nature-10491028/ | Cropped to a 1280x538 band, darkened on the left behind the title in CSS |
| Favicon | `assets/favicon.svg` | our own drawing | Fieldline ray mark |

Pixabay search ideas for your own replacements: "aurora borealis mountain", "northern lights lake", "aurora night
sky". Keep the green dominant so the page colours still match.

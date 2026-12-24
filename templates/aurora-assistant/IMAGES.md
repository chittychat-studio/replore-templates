# Images and video: every slot

Morrow's aurora curtains (hero, privacy header, 404), the closing light field, the chat cards and the favicon are drawn
in CSS and SVG (no image files). The photographs and the one video loop are **Pixabay demo media** (Pixabay Content
License, free for commercial use), fetched through the official API. Replace them with your own before you publish:
put the file in `assets/` and change the path in the HTML. Keep `alt` describing what the picture shows.

| Slot | Where | File | Size | Source |
| --- | --- | --- | --- | --- |
| Private band video (full bleed) | `index.html`, `.private__media` | `assets/aurora-snow.mp4` | 1280 x 720, 9 s, 0.5 MB | Pixabay video ID 161095, https://pixabay.com/videos/id-161095/, by Mohamed_hassan |
| Private band poster | same | `assets/aurora-snow-poster.webp` | 1280 x 720 | Pixabay video ID 161095 (first frame) |
| Day sky, 07:40 | `index.html`, `.day__sky` | `assets/sky-dawn.webp` | 900 x 1100 | Pixabay ID 7970677, https://pixabay.com/photos/desert-sunrise-fog-horizon-haze-7970677/, by Tho-Ge |
| Day sky, 11:15 | same | `assets/sky-noon.webp` | 900 x 1100 | Pixabay ID 1441936, https://pixabay.com/photos/sky-clouds-atmosphere-1441936/, by Simon |
| Day sky, 16:30 | same | `assets/sky-dusk.webp` | 900 x 1100 | Pixabay ID 1670219, https://pixabay.com/photos/sunset-clouds-sky-sun-sunlight-1670219/, by macayran |
| Day sky, 22:00 | same | `assets/sky-night.webp` | 900 x 1100 | Pixabay ID 5599375, https://pixabay.com/photos/aurora-borealis-lake-snow-aurora-5599375/, by kamilgrygo |
| Privacy page photo | `privacy.html`, `.doc__photo` | `assets/privacy-snow.webp` | 1600 x 800 | Pixabay ID 1197753, https://pixabay.com/photos/christmas-background-aurora-1197753/, by Noel_Bauza |

The video is muted, plays inline, loops, has a poster and loads nothing until it is near the screen
(`preload="none"`); it plays only while on screen and never under reduced motion (the poster shows).

Art direction for replacements: open skies at four times of day, northern lights, snow. No people, no faces, no logos.

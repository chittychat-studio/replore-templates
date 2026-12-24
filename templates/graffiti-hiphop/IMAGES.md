# Images and video: Shutter

All photos and the video are demo content from Pixabay (Pixabay Content License), fetched through the official API
on 2026-10-24 and graded into the palette: photos as red or yellow duotones, the wall texture darkened, the video
turned into a red-tinted monochrome at 960x540 (12 s, muted, 1.9 MB). No faces, no logos. Replace them with your
own artwork and video; keep the file names or change the `src` in the HTML.

| File | What it is | Used for | Pixabay ID | Author | Page |
| --- | --- | --- | --- | --- | --- |
| `assets/img/cover.webp` | Long exposure of a city road at night | Album sleeve (red duotone) | 4544152 | scholty1970 | https://pixabay.com/photos/night-life-road-vehicles-night-4544152/ |
| `assets/img/interior.webp` | Empty bus aisle | Story photo (red duotone) | 698688 | StockSnap | https://pixabay.com/photos/bus-seats-transportation-698688/ |
| `assets/img/seats.webp` | Seats and handrails inside a bus | Credits photo (yellow duotone) | 1263266 | naeeeem | https://pixabay.com/photos/bus-inside-empty-city-1263266/ |
| `assets/img/wall.webp` | Grunge wall texture | Hero, footer and 404 wall | 2732756 | FreeCreativeStuff | https://pixabay.com/photos/grunge-texture-vintage-wall-aged-2732756/ |
| `assets/video/rain.mp4`, `assets/img/rain-poster.webp` | Rain on a street at night (video, poster is its frame at 3 s) | Video section | 5277 | waiguobox | https://pixabay.com/videos/id-5277/ |

The video is muted, plays inline, has a poster, loads with `preload="none"` and only plays when the visitor presses
the button, so it never moves under reduced motion unless asked.

Drawn in code (our own art): the roll-down shutter, the throw-up title and drips (`index.html`, SVG), the tape, the
stickers, the posters, the tee, hoodie and cassette (inline SVG), the hazard stripe, `assets/favicon.svg`.

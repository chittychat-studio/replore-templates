# Images and video: Hothouse (maximal-festival)

Photos and video loops are Pixabay demo media (Pixabay Content License), downloaded through the official API.
Each is converted to high-contrast black and white and printed onto a flat brand colour in CSS
(`mix-blend-mode: multiply` or `screen`), so every picture becomes a duotone in the festival's palette. Crowds
appear only as silhouettes: no recognisable faces, no logos. Replace them with your own before you publish.

| Slot | Files | Treatment | Pixabay ID | Author | Page |
| --- | --- | --- | --- | --- | --- |
| Hero video loop | `assets/stage-11720.mp4` (960x540, 11 s, no audio, 360 KB), poster `assets/stage-11720-poster.webp` | grey, contrast up, screened on blue | 11720 | Iconikmg | https://pixabay.com/videos/id-11720/ |
| Scenes video loop | `assets/stage-330631.mp4` (960x540, 8 s, no audio, 276 KB), poster `assets/stage-330631-poster.webp` | grey, screened on orange | 330631 | flutie8211 | https://pixabay.com/videos/id-330631/ |
| Scenes: hands up | `assets/crowd-hands.webp` | grey, 4:5, multiplied on pink | 1056764 | Activedia | https://pixabay.com/photos/crowd-concert-music-festival-party-1056764/ |
| Stage card: The Crane | `assets/crowd-stage.webp` | grey, 3:2, multiplied on pink | 3387324 | thekaleidoscope | https://pixabay.com/photos/concert-live-audience-people-crowd-3387324/ |
| Stage card: Hull | `assets/decks.webp` | grey, square, screened on blue | 1850120 | Pexels | https://pixabay.com/photos/hand-turntable-dj-neon-lights-1850120/ |
| Scenes: confetti | `assets/confetti.webp` | full colour, 3:2 | 985152 | Golda | https://pixabay.com/photos/confetti-carnival-flying-sky-985152/ |
| Stars, stickers, favicon | drawn in `js/render.js` and `assets/favicon.svg` | flat SVG | | Our own | |

Videos are muted, play inline, loop, have a poster, are under 1 MB, load only when near the screen (the scenes
loop has `preload="none"`), play only while visible, and never play under reduced motion.

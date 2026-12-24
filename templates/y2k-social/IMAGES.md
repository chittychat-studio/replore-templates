# Images and video: every slot

| Slot | Where | File | Size | Source |
| --- | --- | --- | --- | --- |
| Chrome speech bubble (live) | `index.html` hero | `js/bubble-scene.js` | canvas | Our own three.js scene |
| Bubble still (fallback until the scene is live, and when WebGL is missing) | `index.html` hero | `assets/bubble-still.webp` | 640 x 640 | A frame rendered from our own scene |
| Sparkles, mint sticker, mood orbs, status dots | across the pages | inline SVG and CSS | - | Our own drawing |
| Favicon | every page | `assets/favicon.svg` | 32 x 32 | Our own drawing |
| Room video (mirror ball under coloured lights, no people) | `index.html` [04] | `assets/rooms.mp4` | 960 x 540, 9 s, 1.3 MB, no audio | Pixabay video ID 24452, https://pixabay.com/videos/id-24452/, by Engin_Akyurt |
| Room video poster | same | `assets/rooms-poster.webp` | 960 x 540 | Pixabay video ID 24452 (frame at 0:02) |

The video is **Pixabay demo media** (Pixabay Content License, free for commercial use), fetched through the official
API, trimmed to 9 seconds, scaled to 960 wide, slightly desaturated and stripped of audio. It is muted, plays inline,
loops, has a poster, loads nothing until it is near the screen (`preload="none"`), plays only on screen and never under
reduced motion. Replace it with your own footage before you publish.

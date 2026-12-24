# Lantern Hollow: Pixel Art indie game template

A site for an indie game in a Pixel Art style: a full-bleed parallax forest at night with tiny
sprites, a pixel wordmark, RPG dialogue boxes, a character select, snapshots, a devlog and a
wishlist sign-up with a block progress bar. Every picture is pixel art drawn in code.
Sample game: Lantern Hollow by Pine Cone Studio (fictional).

Pixel Art is **one theme by design** (night): a limited console-like palette with no light mode,
like a game's title screen. There is no theme switch.

## Pages

- `index.html`: the night-scene hero (Pip walks the path and lights the lanterns), about the valley
  in dialogue boxes, valley residents (pick a character with mouse or arrow keys), snapshots, the
  latest devlog posts, and the release box with progress and email sign-up (error and success states).
- `devlog.html`: every post in full, each with its own anchor.
- `404.html`: "Path not found", with a blinking continue prompt.

## Edit the content

Every word, character, post and number lives in **`content.js`**. The art lives in **`js/sprites.js`**:
each sprite is a few rows of letters (one letter per pixel, keys in the palette at the top), so you
can redraw a character in a text editor.

Colours and fonts: `css/theme.css`. Layout: `css/site.css`. Motion: `js/motion.js`.

## Quick start

1. Edit `content.js` (and `js/sprites.js` for art).
2. Serve the folder over http to see the motion (`python -m http.server 8000`, then open
   http://localhost:8000). From disk, every page still renders with its art, without motion.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages: no build command).

## The stack

- Plain HTML, CSS and JavaScript, canvas pixel art. No build step, no runtime CDN, no trackers.
- anime.js 4.5.0 (MIT): the signature timeline (walk, lanterns, window, reset) with 8 fps sprite frames.
- Motion 14.6.0 (MIT): scroll parallax on the hero layers, fireflies, the character hop, stepped entrances.
- The Cardzo engine (`engine/`): base tokens, reset and focus styles.
- Fonts: Press Start 2P (headings) and Pixelify Sans (text), SIL Open Font License, self-hosted.

Motion is transform and opacity only, in hard steps, paused when the hero is off screen. Under reduced
motion the scene is shown finished (all lanterns and the window lit) and nothing blinks or moves.

## Credits

See `NOTICE.md` (libraries and fonts with SHA-256) and `IMAGES.md`. Sample content: Lantern Hollow,
Pine Cone Studio, the characters and posts are fictional.

## Licence

Template code and art: MIT licence (`LICENSE`). Third-party files keep their own licences.

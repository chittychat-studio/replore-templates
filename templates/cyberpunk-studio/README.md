# Glasshound: game studio site

A site for an independent game studio announcing its game: a ruled HUD frame, a giant word with a faceted chrome
mask in front of it, notched panels, mono microcopy and one acid yellow neon. Sample studio: Glasshound Studio,
Rotterdam, and its game Static Harbor (both invented; every name, date, role and fact is sample content).

Style: Cyberpunk (family: Tech and future). One theme by design: the style is night-black with a single neon, so
there is no light mode.

## Pages

- `index.html`: HUD hero with the 3D mask, the game (rain band with three callouts), trailer frame (silent mood
  loop), devlog cards, studio and open roles, press kit fact sheet, newsletter, footer.
- `devlog.html`: one devlog post (article layout with captioned images).
- `404.html`: "Signal lost".

## Edit the content

- Copy lives in the HTML pages, one commented block per section. Studio name: search for "Glasshound"; game name:
  "Static Harbor". The giant hero word is the `<p class="word">` in the hero.
- Colours and fonts: the `:root` block at the top of `css/glasshound.css` (`--accent` is the neon).
- The trailer: replace `assets/video/rain-loop.mp4` and its poster with your trailer; keep `muted playsinline`
  and `preload="none"`, or switch to an embed.
- The newsletter form is a sample (shows a confirmation, sends nothing). Point it at your mailing list.
- The mask: `js/scene-mask.js` (shape, metal, slit colour). If you change it, re-render
  `assets/img/mask-still.webp` (the image shown without WebGL).

## Motion

- Signature, the mask (three.js 0.186.1): it turns in from the side in front of the giant word, its eye slit
  flickers on once, then it breathes and follows the pointer. Lazy loaded, pixel ratio capped at 2, paused off
  screen, a still frame under reduced motion, a still image without WebGL.
- The boot (anime.js 4.5.0, once): a scanline sweep runs down the frame, the word steps in with a short sideways
  split, the HUD text and panel fade up. No constant glitching.
- Sections arrive as they reach the screen (Motion 14.6.0 `inView`). Devlog cards lift on hover.
- `prefers-reduced-motion: reduce`: no boot, no travel; the mask is a single still frame.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) for the 3D and motion; opened from disk the
page shows the still mask. Deploy the folder to any static host.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (tokens and the three.js scene runner), three.js 0.186.1, Motion
14.6.0 and anime.js 4.5.0 (vendored, MIT), Oxanium, Share Tech Mono and Archivo (OFL, self-hosted). Photos and the
video loop from Pixabay (`IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.

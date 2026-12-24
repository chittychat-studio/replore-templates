# Remy Calder: Pixel Art developer portfolio template

A portfolio for a front-end or tools engineer, in an 8-bit interface style: near-black ground with a cell grid,
phosphor green, off-white and one amber, Silkscreen pixel caps over a readable mono, square buttons with a hard step
shadow, and pixel art drawn in code at whole-pixel scale. Sample person: Remy Calder (fictional).

**One theme by design.** Pixel Art here is a phosphor screen at night, so the template ships a single dark theme and
no light switch. Every colour is a token in `css/theme.css` if you want to make a light variant.

## Pages

- `index.html`: the hero (name, a line, three facts, two buttons, and an animated desk scene), a HUD status bar; level
  select, an overworld map of five projects where the little developer walks to the flag you pick (mouse, the level
  buttons, or arrow keys on the focused map) and a panel shows the project; the quest log (work history with done
  objectives); side quests (open source, talks, writing); the save point (a dialogue-box contact form with error,
  sending and saved states).
- `case.html`: a case study with a facts row, sticky contents and an animated pixel miniature of the product.
- `404.html`: "Game over", with a countdown and two ways back.

## Edit the content

Projects on the map: **`js/content.js`**. Work history, side quests and contact copy: `index.html`. Pixel art:
`js/sprites.js` (palette in `PAL`, sprites as string maps; the map's flags are `NODES`, and you can move them).
Colours and fonts: `css/theme.css`. Layout: `css/site.css`. Motion: `js/site.js`.

The contact form is demo behaviour: point it at your form service.

## Quick start

1. Edit `js/content.js` and the HTML pages.
2. Serve the folder over http (`python -m http.server 8000`, then open http://localhost:8000). The art and the map are
   drawn by ES modules, which browsers don't load from `file://`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages: no build command).

## The stack

- Plain HTML, CSS and JavaScript. No build step, no runtime CDN, no trackers, no image files.
- anime.js 4.5.0 (MIT) for sequences: the walk across the map, tile by tile, and the dialogue line typing itself.
- Motion 14.6.0 (MIT) for UI motion: first rise, entrances, the project panel swap.
- Canvases redraw at 8 frames a second on the wall clock, only while on screen.
- The Cardzo engine (`engine/tokens/base.css`): reset, type and spacing scale, focus.
- Fonts: Silkscreen (display) and JetBrains Mono (text), SIL Open Font License, self-hosted.

Under reduced motion the art holds a still frame, the hero appears on the chosen flag without walking, nothing blinks
and the dialogue line shows whole.

## Credits

See `NOTICE.md` (libraries and fonts with SHA-256) and `IMAGES.md` (every drawn image). Sample content: Remy Calder,
the projects and companies are fictional.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files keep their own licences.

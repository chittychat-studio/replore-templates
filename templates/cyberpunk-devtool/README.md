# Latch: developer tool template

A site for a command-line tool, SDK or developer product. The page is a terminal in a dark city: a ruled HUD,
notched panels, one red neon, cyan for diffs, mono everywhere, and the product itself as the hero: a terminal
session that boots, streams a replay and then lets the visitor type. Sample product: Wirelatch, a CLI that records
production traffic and replays it locally (invented; versions, prices and all terminal output are sample content).

Style: Cyberpunk (family: Tech and future). **One theme by design:** the night terminal. There is no light mode;
the template is built around black panels and a single neon accent. Glow is used only on that red accent.

## Pages

- `index.html`: ruled header cells, hero with the live terminal, workflow (record, replay, diff), a diff view with a
  working request picker, protocol matrix, command sheet with copy buttons, pricing over a rainy street,
  changelog, footer.
- `docs.html`: a quickstart with a sticky side nav that follows your reading, code blocks with copy buttons and a
  callout.
- `404.html`: "No route matches this path", told as a terminal error.

## Edit the content

- Copy lives in the HTML, one commented block per section. Search for "Wirelatch".
- The hero terminal: the request rows in `index.html` (`[data-reqs]`), the waterfall bars (`--l` start and `--w`
  width, in percent of 200 ms), and the canned answers to typed commands in `js/site.js` (`ANSWERS`).
- Diff panels: each `.diff` is one tab panel; lines are `.del` and `.add` spans inside the `pre`.
- Colours and fonts: `css/theme.css`. Layout: `css/latch.css`. Notched corners: the `.notch` class.
- Images: `assets/img/` (see `IMAGES.md`).

## Motion

- Signature, the boot (anime.js 4.5.0, about 3 s): the red HUD brackets draw round the terminal, the command types
  itself, the five requests stream in, the failing one splits into red and cyan copies once, the waterfall bars grow
  to their timings and the prompt appears.
- The headline gets one short red and cyan split on load. Nothing glitches on a loop.
- Panels, commands, plans and releases rise in once (Motion 14.6.0 `inView` with a CSS transition).
- The status dot pulses and the cursor blinks (CSS). Buttons press to 0.97.
- `prefers-reduced-motion: reduce`: the finished session shows at once, the dot and cursor stand still.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) for the motion, or open `index.html` for a
static view (the typed terminal, copy buttons and tabs work either way). Deploy the folder to any static host.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`), Motion 14.6.0 and anime.js 4.5.0
(vendored, MIT), Chakra Petch and JetBrains Mono (OFL, self-hosted). Photos from Pixabay, demo content (see
`IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.

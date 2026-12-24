# Sidetrack: a maximalist podcast site

Sidetrack is a website for a talk podcast, in the Maximalism style: five flat colours that clash on purpose (hot
pink, acid lime, tangerine, sky and cream) on a warm espresso-black studio ground with a dot pattern, giant heavy
type set word by word in different colours and tilts, an italic serif for asides, a monospace for timestamps, thick
ink outlines, hard offset shadows, scalloped stickers and starbursts. The sample show, Tangent, its two hosts, every
episode, date, venue and line of chat are invented sample content.

## What you get

- **Home** (`index.html`): the hero headline stacked in three colours beside the microphone in a scalloped lime
  sticker, with starburst and round stickers and a now-playing ticket that starts the latest episode; a tilted topic
  marquee; **the route map** for the newest episode with its player, scrubber, chapters and speech bubble; the back
  catalogue as a packed wall of drawn covers in mixed sizes with tag filters and an empty state; the hosts drawn as
  their mugs; live shows as tilted ticket stubs over a lime-graded crowd photo (on sale, few seats, sold out); a
  "write in" form with validation, sending and sent states; a copy-the-feed box; a giant wordmark footer.
- **Episode** (`episode.html?ep=88`): cover, date, length and tag, the route map (when the episode has one), every
  line said at each turn as speech-bubble cards, more episodes with the same tag, previous and next. Episodes with no
  route show a designed empty state; an unknown number shows a "no episode" state.
- **404** (`404.html`): a route that wanders off the page.
- Night (default) and day themes, from phone to desktop. Night is the default on purpose: a podcast studio at night.

## Motion

- Signature, the route map: press play (or the hero ticket) and the episode runs at sixty times speed on the wall
  clock. A thick line draws itself from sticker to sticker, one colour per tangent, with an ink dot at its head;
  each topic sticker pops as the talk reaches it, its chapter lights up, and the bubble shows who said what there.
  Scrub, click a sticker or a chapter, or use the keyboard to jump. It plays once by itself the first time it
  scrolls into view and pauses when the tab is hidden.
- Hero: the words rise in, the stickers slap down one by one, the microphone sticker sways slowly (paused off
  screen). The topic marquee runs sideways and pauses on hover and off screen. Filtering the wall settles the
  tiles. Buttons press into their shadow. Sections arrive once.
- Transform and opacity only (plus the SVG line's dash offset). Reduced motion: the route is drawn to the end, no
  autoplay, no sway, no marquee; scrubbing and jumping still work.

## Quick start

1. Edit `content.js`: show name, email and feed URL, the marquee topics, episodes (number, title, date, length, tag,
   colour, drawn object and, for the ones you want mapped, the route stops with minute marks and the line said at
   each), the hosts and the live dates.
2. Serve the folder (`python -m http.server 8000`, open http://localhost:8000).
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Customising

- Colours and type: `css/theme.css` (palette "tangent", type "tangent"). The five solids keep their values in both
  themes. Layout and components: `css/site.css`.
- Covers and mugs are drawn in `js/art.js`; add a new object to `THINGS` and name it in an episode's `thing`.
- The route map takes up to six stops per episode (positions in `POS` in `js/site.js`).
- The write-in form only shows a sent state. Post it to your inbox or form service where the comment says so.
- No audio player is wired: the route plays as a visual. Link each episode to your host's player or embed it on the
  episode page.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion 14.6.0
vendored (no CDN, no trackers). Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Geologica, Instrument Serif and Martian Mono (SIL Open Font License 1.1). Photos: Pixabay (demo content, see
`IMAGES.md`). Covers, mugs, stickers and favicon: our own SVG. Template by Cardzo, released under the MIT licence in
`LICENSE`.

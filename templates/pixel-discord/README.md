# Moss Club: a Pixel Art template for a chat community

A landing site for a chat-server community, here a friendly club for people learning pixel art. Pixel Art in
daylight, like an old desktop chat client printed on paper: 4 px ink borders, square corners, solid offset
shadows, a title bar on every window, a dot-matrix face for headings and labels. The sample community, Moss Club,
its members, channels, events and messages are fictional, and no real chat platform is named or shown.

![Home, light](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): "Draw small. Post often." beside a working chat window (campfire banner, channel list,
  the sample conversation typing itself in, a message box you can post from, with a member answering). Then the
  channels as a two-pane window with a live preview, this week as a seven-day strip with today marked and Remind me
  toggles, today's prompt with a working 16 x 16 drawing grid (palette, eraser, clear, another prompt, post to the
  channel, save as PNG), five role badges to pick from (up to two), house rules and questions, and a join window
  where your creature is built from your handle as you type.
- **Code of conduct** (`rules.html`): the six rules, how reporting works, volunteer mod hours and a one-question
  check on giving useful feedback.
- **404** (`404.html`): an error window, `#channel-not-found`, with a surprised creature.
- Light (parchment) and dark (the same windows after dark). The toggle remembers the choice; otherwise the system
  setting is followed. Phone to wide desktop, visible focus, keyboard support for tabs, the grid and the badges,
  reduced motion respected.

## Signature motion

- The campfire loops in 8 fps steps (flame frames, rising sparks, members bobbing a pixel), paused off screen.
- The sample conversation (anime.js timeline): "name is typing", then the message steps in, one after another.
- Every avatar is made from a handle (`js/pixels.js`): same handle, same creature. Joining seats yours at the fire
  and says hello in the chat.
- Scroll-driven (Motion): a 32-segment pixel meter under the header fills as you scroll; windows and their parts
  step in with `inView` (eased in steps, not smooth); the week's days stamp in one by one.
- With reduced motion on, everything is shown at once and nothing travels.

## Quick start

1. Serve the folder over http (ES modules do not load from `file://`):
   `python -m http.server 8080`, then open http://localhost:8080.
2. Edit the words in `content.js` and the colours in `css/palette.css`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify, GitHub Pages). No build step.

## Editing content

- `content.js`: name, logo, menu, the hero conversation and replies, channels and their posts, the week, prompts,
  roles, rules, questions and footer. Handles become creatures automatically.
- Pixel art: `js/pixels.js` (palette `PAL`, the creature generator, campfire, badges, sketches).
- Page-only copy sits in the HTML, marked with `EDIT:` comments.
- Type: `css/type.css` (DotGothic16 for headings and labels, Instrument Sans for reading).
- Point "Join the server" at your real invite link in `content.js` (`cta`) and the join form's submit handler in
  `js/home.js`.

## Stack

Plain HTML, CSS and ES modules, no build step. Motion 14.6.0 (UI and scroll motion) and anime.js 4.5.0 (the chat
sequence) are vendored in `vendor/`. The Cardzo engine's base tokens and theme toggle are in `engine/`. Fonts are
self-hosted. No trackers, no runtime CDN. Handle, badges and reminders are kept in the visitor's own browser
(localStorage) and the page works without it. NOTICE.md lists every third-party file.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own licences
(NOTICE.md). Handles, messages and events are sample content.

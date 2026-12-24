# glintpal: a Y2K social app template

A launch site for a friends-only social app that brings back the buddy list and the away message, in a grown-up Y2K
look: pearl or midnight ground with a fine square grid, candy-gloss pill buttons, one mirror-chrome object, four-point
sparkles, a bubbly inflated display face and mono timestamps. Cherry, mint and butter on chrome; no purple or pink
gradient anywhere. Light ("day") and dark ("night") themes. glintpal is an invented sample app; every name, message,
song and price is sample content.

## Pages

- `index.html`: hero, [01] the buddy list, [02] the away message composer, [03] what it leaves out (poster grid),
  [04] group rooms (video), [05] plans, [06] questions, [07] beta sign-up, footer.
- `safety.html`: safety and privacy in four tabs: who sees what (table), blocking and reporting, what we keep, for
  parents.
- `404.html`: "This page has signed off", with a chrome auto-reply bubble.

## The signature

- **The chrome speech bubble** (three.js, `js/bubble-scene.js`). An inflated mirror-chrome bubble floats in the hero
  and types: three glossy dots bounce in turn on its face. Beside it a friend's away message types itself at a human
  pace; when it finishes, the bubble squashes, the dots jump and it turns once, then the next message starts. The
  chrome reflects a small baked studio (white softbox, cherry and mint cards, a butter strip, a dark horizon line by
  day), so the brand colours run across the metal as it moves and follows the pointer. Lazy loaded, pixel ratio
  capped at 2, paused off screen, one still frame under reduced motion, and a same-size still image until it is live.
- **The buddy list** is a working window: groups fold, friends sign on one by one when it scrolls into view, a friend's
  page shows their away message, mood, song and top three, and the message box answers with an auto-reply when they
  are away (or a short reply when they are on). Nudge shakes the whole window, once every few seconds at most.
- **The composer** previews your away message live in a chrome bubble, with an 80 character counter, mood orbs and
  "show until" chips (keyboard arrows work). Setting it saves on this device only, and your message joins the hero's
  rotation on the next visit.
- The strike lines draw across the left-out words, the plan prices switch between monthly and yearly with the real
  difference, the sign-up form has empty, invalid, checking and done states.

## Edit in one place

`js/content.js` holds the hero messages, the buddy list (groups, friends, status, time, away message, mood, song, top
three), the moods, the "show until" choices, both plans and their prices, the questions and the safety table. Headlines
and paragraphs live in the HTML, one commented block per section. Colours and fonts: the top of `css/site.css`.

## Quick start

```
python -m http.server 8080
```

then open http://localhost:8080. No build step and no install; deploy the folder to any static host. The 3D bubble
needs to be served over http (ES modules), not opened as a file.

## Stack

Plain HTML, CSS and JavaScript on the Cardzo engine tokens (`engine/tokens/base.css`) and the engine's three.js runner
(`engine/three/runner.js`, `kit.js`, `scene.css`). three.js 0.186.1 module build in `engine/three/vendor/three/`.
Motion 14.6.0 (UMD, `engine/vendor/motion/`) for UI motion: profile and chat entrances, the nudge shake, the preview
pop, plan prices, section entrances. anime.js 4.5.0 (ESM, `engine/vendor/anime/`) for sequences: the headline lines,
the sparkles, friends signing on, the strike lines. Transform and opacity only, wall-clock timing; reduced motion shows
every end state, one hero message, the video poster and a still bubble. Fonts: Bagel Fat One (display), Golos Text
(text) and Azeret Mono (labels), OFL, self-hosted in `engine/fonts/`.

## Images and video

The chrome bubble is rendered in code (its still `assets/bubble-still.webp` is a frame of the same scene); the
sparkles, sticker, orbs and favicon are SVG and CSS. One Pixabay demo video for the rooms section (see `IMAGES.md`
and `NOTICE.md`): muted, inline, looped, with a poster, loaded only near the screen, paused off screen and under
reduced motion. Replace it with your own footage before you publish.

## Licence

Template code: MIT licence (`LICENSE`). Third-party files: `NOTICE.md`.

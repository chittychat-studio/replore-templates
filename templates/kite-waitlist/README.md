# Kite: a pre-launch waitlist that shows the line filling up

A waitlist site for a product that is not out yet. The hero draws your product's name in
thousands of points, one for each place in line: the word fills from the left as far as your
first wave is taken, the places still open drift through the frame on a slow crosswind, and when
a visitor joins, their own point turns your brand colour and flies into the word. Around it: the
email form with every state designed, the figures behind the list, how the product works with a
real piece of its interface, how the waves and the founding perks work, build notes, questions,
and a "your place" page with a referral link that moves people up the line.

Plain HTML, CSS and JavaScript. No build step, no framework, no trackers, no cookies, nothing
loaded from another site. Motion and anime.js are vendored as files in `vendor/`. A Cardzo
template.

> Kite, its team, figures, dates, prices and quotes are fictional sample content, and the photo
> beside the quote is demo content from Pixabay. Replace them before you publish.

## What you get

- A hero whose 3D moment is the waitlist itself: the product name in points, filled to the share of first-wave places taken, with the visitor's own point flying in when they join
- The offer right above the form and proof right under it: an initials stack and the live count of people in line
- A features deck: four product cards that fan out and shuffle (Motion), with an index, Previous, Pause and Next, still and stepped under reduced motion
- A live "days until the first invites" figure, counted on the visitor's clock
- An email form with every state designed: empty, invalid address, saving, joined, already on the list, offline, network and server errors, and a spam trap
- Demo mode that works with no backend, and one setting to send sign-ups to any endpoint that accepts JSON
- A "your place" page with the visitor's number, their wave, a copyable referral link, email and native sharing, and a reward ladder
- Referral links (?ref=code) captured and sent with the sign-up
- A real product fragment built in HTML and CSS: a shared trip itinerary, not a grey mock-up
- Sections for how it works (the steps joined by a line drawn with anime.js), proof figures, the features deck, launch waves with a live progress meter and countdown, founding perks, a tester quote with a graded photo, build notes, questions and a closing form
- Build notes page with an empty state, a plain-words privacy page and a 404 that works at any address
- Light and dark themes that follow the system until the visitor picks one; the switch opens as a circle from the button
- Phone, tablet and desktop layouts from 320 px up, a phone menu, visible focus, skip link, AA contrast, reduced motion respected
- Every word, number and date in one file: `content.js`

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: hero and form, how it works, figures, the features deck, the waves and perks, quote, build notes, questions, closing form |
| `joined.html` | Your place in line: number, wave, referral link, sharing, reward ladder. Shows a join form when the visitor has not joined yet |
| `updates.html` | Build notes, newest first, with an empty state |
| `privacy.html` | Privacy in plain words |
| `404.html` | Not found, for your host to serve at any missing address |

## Quick start

1. **Edit `content.js`.** Product name, promise, dates, the waitlist figures, every section's
   words, the questions and the privacy text are all there, with notes on each field.
2. **Preview.** Double-click `index.html`: every page works from disk, with the drawn still in
   place of the live 3D line (browsers do not run JavaScript modules from `file://`). For the
   full experience, serve the folder:

   ```
   python -m http.server 8000
   ```

   and open http://localhost:8000.
3. **Connect the list** (below), or leave demo mode on while you show the site around.

## Connecting the waitlist

In `content.js`, `waitlist.endpoint` is empty, which is demo mode: the form validates, waits a
moment, and keeps the result in the visitor's own browser. Nothing is sent anywhere.

Set it to any URL that accepts a JSON `POST`:

```json
{ "email": "ana@example.com", "ref": "ab12cd", "source": "home", "company": "" }
```

- `ref` is the referral code from the link the visitor arrived on, or `null`.
- `company` is a hidden spam trap. Real people never fill it; drop requests where it is set.
- Reply `200` or `201` with `{ "position": 8413, "code": "k7m2qp" }`. `position` is their place in
  line, `code` is their own referral code. Both are optional; the page estimates without them.
- Reply `409` when the address is already on the list (with the same JSON if you can).
- Anything else shows the "something went wrong on our side" message. The address stays in the box.

A form service, a small serverless function in front of your email tool, or your own API all
work. Allow your site's origin in the endpoint's CORS settings.

Update `waitlist.taken` (places taken) and `waitlist.seats` (size of the first wave) as the
list grows; the 3D word, the caption, the meter and the "places left" figure all follow them.

## Deploy

It is a folder of static files, so any static host works with no build command.

- **Cloudflare Pages**: Workers and Pages, Create, Pages, Upload assets, drop the folder. Or
  connect the repository with framework preset None, no build command, output directory `/`.
- **Netlify**: drag the folder onto app.netlify.com/drop, or connect the repository with no
  build command and publish directory `.`.
- **GitHub Pages**: Settings, Pages, Deploy from a branch, `main`, `/ (root)`. For a project site
  (`you.github.io/repo/`) open `404.html` and set `var BASE = "/repo/";`.

## Customising

- **Colours.** `data-palette="cobalt"` on `<html>` in each page picks the palette. Any engine
  palette works (`ink`, `terracotta`, `forest`, `cobalt`, `citrus`, `plum`, `sand`, `graphite`,
  `coral`, `mint`, `ember`, `glacier`): change the attribute and the
  `engine/tokens/themes/cobalt.css` link to match. Run `python engine/tokens/check_contrast.py`
  after editing a palette. The browser bar colours are in the `theme-color` meta tags and in
  `syncThemeButton()` in `js/site.js`.
- **Type.** `data-type="studio"` (Bricolage Grotesque and Figtree). Other pairings: `editorial`,
  `gazette`, `poster`, `precise`, `warm`. Change the attribute, the `engine/tokens/type/` link
  and the preload line. The 3D word is drawn in whichever display face is active.
- **The 3D line.** `hero.sceneWord` sets the word (short words read best; up to about six
  letters). Point count, drift speed and fill timing are documented at the top of
  `js/scene-line.js`.
- **Sections.** Each home section is one block in `viewHome()` in `js/site.js`; delete a block to
  drop it. An empty `quote.text`, an empty `features` list or an empty `updates.posts` list hides
  that section; `quote.photo: ""` drops the photo.
- **The features deck.** Three to seven cards read best. Each card's `ui` picks one of four
  drawn product fragments (`pass`, `people`, `change`, `export`); add your own type in
  `featureUI()` in `js/site.js`. Timing is at the top of `js/deck.js`. Opened from disk, the cards
  sit side by side instead.
- **Referral rewards.** `joined.ladder` in `content.js`. Counting real referrals is your
  endpoint's job; store `invited` with the visitor's entry to light up the ladder.
- **Sample note.** Set `site.sampleNote`, `proofNote`, `preview.note` and `quote.note` to `""`
  once the content is yours.

## How it is built

| File | What it does |
| --- | --- |
| `content.js` | Every word, number, date and link |
| `js/site.js` | Renders every page, the form and its states, sharing, theme switch, phone menu (classic script, runs from disk) |
| `js/enhance.js` | ES module: the 3D line, headline entrance, section reveals, count-up, page transitions, the step links (anime.js), the photo pan (Motion) |
| `js/deck.js` | The features deck: the card shuffle, on Motion's `animate()` |
| `js/motion.js` | Loads the vendored Motion build once and re-exports `animate` and `scroll` |
| `js/scene-line.js` | The 3D line, built on the engine's particle-field-morph |
| `vendor/` | Motion 14.6.0 and anime.js 4.5.0, unchanged, each with its licence |
| `css/kite.css` | The template's design layer |
| `engine/` | The Cardzo engine: tokens, palettes, type pairings, fonts, motion helpers, three.js runner and vendored three.js |

The 3D scene loads only when it nears the screen, caps pixel ratio at 2, pauses off screen and
in background tabs, draws one still frame under reduced motion, and falls back to the drawn still
(an inline SVG in the page's own colours and face) when WebGL is missing.

Pages are drawn by JavaScript from `content.js`, so search engines that do not run scripts see
only the title and description in each page's `<head>`. Keep those two lines strong.

## What is not included

- A backend or database for the list: connect your own endpoint (see above).
- Referral counting and confirmation emails: those belong to the service behind the endpoint.
- A share image for social cards: add a 1200 x 630 PNG and an `og:image` tag (see `IMAGES.md`).

## Credits and licence

Template and engine by Cardzo, released under the MIT licence in `LICENSE`. Third-party
parts (three.js, Motion and anime.js, MIT; fonts, SIL OFL 1.1; one Pixabay photo) are listed with
versions and SHA-256 in `NOTICE.md`. Every other picture is drawn in code for this template.

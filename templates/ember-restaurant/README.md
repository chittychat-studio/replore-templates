# Alder: a restaurant website template

A complete website for a restaurant, fine-dining room or cafe, built with Astro 5, TypeScript
and plain CSS. Moody, warm and calm, in light and dark, with a booking form that works the day
you publish it. The sample restaurant, Alder, is fictional: every name, dish, price, hour and
quote is sample content for you to replace.

## What you get

- **Seven pages:** Home, Menu, Reservations, Chef (about), Private dining, Gift cards and a 404.
- **A signature hero:** a wood-fired oven drawn in three.js in flat brand colour. Embers rise out
  of the mouth and cool from orange to ash; heat shimmer bends the dome above. It loads only when
  needed, caps the pixel ratio at 2, pauses off screen, stays still under reduced motion and
  falls back to a matching still image.
- **"Open now" in plain words:** a live line that reads your hours and time zone ("The fire is
  lit. Doors open at 17:30."). Today's row in every hours table is marked.
- **A real menu:** sections, dietary marks (vegetarian, vegan, gluten-free, dairy-free) with a
  filter, a seasonal note, a tasting menu, and a print stylesheet for a clean paper menu.
- **Booking form:** date limited to your booking window and open days, times that change with
  the day, party size, name, email, phone and notes. Full validation with an error summary,
  loading, error and success states. Posts to any form endpoint, or opens an email if you have
  none.
- **Private dining** with spaces, formats and an enquiry form; **gift cards** with a live card
  preview and a checkout link of your choice.
- **Light and dark** themes that follow the visitor's system, with a toggle. Phone, tablet and
  desktop layouts.
- **Picture slots that look finished before you have photos:** drawn placeholders in the
  palette, each captioned with the photograph it is waiting for. `IMAGES.md` is the shot list.
- **Fast and accessible:** static HTML, self-hosted fonts, no trackers, no runtime CDN,
  semantic markup, visible focus, keyboard and screen reader friendly patterns, AA contrast.
- **One file to edit:** `src/content/site.ts` holds every word, price, hour and picture.

## Quick start

You need Node.js 20.3 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve dist/ locally
npm run check      # type and template checks
```

Then open `src/content/site.ts` and make it yours: name, address, hours, time zone, menu,
prices, chef, quotes.

## Deploy

The build is a folder of static files (`dist/`). Any static host works.

**Netlify**
1. Push the project to GitHub, GitLab or Bitbucket.
2. In Netlify: Add new site, Import an existing project, pick the repository.
3. Build command `npm run build`, publish directory `dist`. Deploy.

**Cloudflare Pages**
1. Push the project to GitHub or GitLab.
2. In Cloudflare: Workers and Pages, Create, Pages, Connect to Git, pick the repository.
3. Framework preset Astro (build command `npm run build`, output directory `dist`). Save and deploy.

**Vercel**
1. Push the project to GitHub, GitLab or Bitbucket.
2. In Vercel: Add New, Project, import the repository. Vercel detects Astro.
3. Leave the defaults (build `npm run build`, output `dist`). Deploy.

After the first deploy, set `site` in `astro.config.mjs` to your real domain so canonical links
are right. All three hosts serve `dist/404.html` for missing pages.

## Connecting the forms

The booking, private dining and gift card forms work without any server.

- **With no endpoint** (the default), submitting opens the guest's email app with the request
  written out, addressed to `contact.bookingsEmail` (bookings), `contact.eventsEmail` (events)
  or `contact.email` (gift cards). Fine for a small restaurant; nothing to set up.
- **With an endpoint**, the form posts JSON to it and shows its own success or error state.
  Paste the URL into `reservations.endpoint` or `privateDining.endpoint` in `site.ts`. Services
  that accept JSON posts from a static site include Formspree, Basin and Getform, or your own
  function (Netlify Functions, Cloudflare Workers, Vercel Functions). A booking arrives as:

  ```json
  { "type": "reservation", "date": "2026-11-14", "time": "19:30", "party": 2,
    "name": "...", "email": "...", "phone": "", "notes": "" }
  ```

  The request has a 15 second timeout; on any failure the guest keeps everything they typed and
  sees a message with your phone number.
- **Booking software** (OpenTable, Resy, SevenRooms and similar): replace the form in
  `src/pages/reservations.astro` with their embed or link the "Book a table" buttons to their
  page. The labels come from `bookLabel` in `site.ts`.
- **Gift card payments:** set `giftCards.checkoutUrl` to a payment page (a Stripe Payment Link,
  Shopify or Square). The chosen amount, names, emails and message are added as query
  parameters. Leave it empty to receive orders by email.

Every form has a hidden honeypot field to turn away simple spam bots. Validate again on your
server: client-side checks help guests, they do not protect you.

## Customising

- **Content:** `src/content/site.ts`. Hours use 24-hour `"HH:MM"` in the restaurant's
  `timeZone`. The booking form offers a slot every `reservations.slotMinutes` from opening to
  `lastSeating`, and hides slots less than an hour away on the day.
- **Photos:** see `IMAGES.md`. Set `src`, `width` and `height` on a shot and the placeholder is
  replaced in exactly the same space.
- **Colours:** the palette is the engine's `ember` theme (`src/engine/tokens/themes/ember.css`),
  with light and dark roles. To change it, edit the role values in both modes, then run the
  contrast check from the Cardzo engine (`python tokens/check_contrast.py`) or any WCAG checker:
  text pairs need 4.5:1, borders and focus 3:1. The hero and its oven scene follow the theme;
  the footer, pictures and gift card always use the dark palette.
- **Type:** Fraunces for display and Instrument Sans for text (`src/engine/tokens/type/editorial.css`),
  self-hosted. To swap faces, replace the woff2 files and the two `@font-face` blocks.
- **Square or round:** controls and pictures are square. Set `--radius-control` and
  `--radius-media` at the top of `src/styles/site.css` to change both at once.
- **Navigation:** `nav` in `site.ts`.
- **Worst-case check:** copy `.env.example` to `.env`, set `PUBLIC_SAMPLE_DATA=worst` and run
  `npm run dev`. Every page renders with long names, a long email, an empty menu section and a
  one-guest party limit, so you can see what your real content will do before it goes live.

## The hero

`home.heroMedia` in `site.ts` chooses what fills the first screen beside the headline:

- `"scene"` (default): the wood-fired oven in three.js, cropped large off the right edge. Its
  colours come from the theme roles, so it follows light and dark and any palette change.
- `"photo"`: your photograph (`home.heroPhoto`) replaces the oven.
- `"beside"`: your photograph leads and the oven sits as a square tile in its lower corner.

Set `home.heroPhoto.src`, `width` and `height` first (see `IMAGES.md`).

The scene (`src/engine/three/scenes/hearth.js`, option `framing: "whole"` shows the full oven
centred) has two still images, `public/images/hearth-light.svg` and `hearth-dark.svg`, shown
before it loads and wherever WebGL is unavailable; the right one follows the theme. After
changing the palette, capture new stills: open the home page with `?capture` added to the
address, emulate reduced motion, and in the console run `hearth.snapshot("image/webp", 0.86)`
in each theme; save the images and point the two fallback `src` values in
`src/pages/index.astro` at them, keeping `width` and `height` at 1600.

## Project layout

```
src/
  content/site.ts        all content (edit this)
  pages/                 one file per page
  components/            header, footer, picture slots, drawn art, hours, menu rows
  scripts/               booking, forms, menu filter, live status, page setup
  styles/site.css        template styles on top of the engine tokens
  styles/print.css       printed menu
  engine/                Cardzo engine: tokens, fonts, motion helpers, three.js and the scene
public/                  favicon, robots.txt, the hero stills (light and dark)
```

## Credits and licences

- Template code, styles, drawings and the hearth scene: Cardzo, under the MIT licence
   in `LICENSE`.
- three.js 0.186.1 (MIT), Fraunces and Instrument Sans (SIL Open Font License 1.1). Versions,
  sources and SHA-256 checksums are in `NOTICE.md`.
- No photographs, stock images, trackers or animation libraries are included.

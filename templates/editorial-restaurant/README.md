# Folio: an editorial restaurant site

Folio is a website for a small restaurant that writes a new menu every day, set like a quiet print magazine: a
centred, letter-spaced wordmark with a dateline under it, one full-bleed film, a large standfirst with small
photographs set between the words, the menu as a contents page, a journal with a drop cap and a pull quote, and
a booking form designed as a printed reservation card. Cream paper, warm ink and one sorrel green; Young Serif for
headlines, Albert Sans for text. The sample restaurant, Sorrel, and its dishes, suppliers, prices and hours are
invented sample content.

## What you get

- **Home** (`index.html`): bar and dateline; a full-bleed hero film (the stock pot, muted, looping, with a pause
  control and a strip with both sittings); the standfirst with inline photos; tonight's menu as a contents page
  that holds still while each course takes its turn (photo, supplier, note, "Course 4 of 6"); the journal (a lead
  story with a drop cap, a side story, a text-only pull quote); the reservation card (date, sittings with a
  fully-booked one, a guest stepper, name, email, allergies; errors for past dates, Mondays, missing fields; a
  "held" state with a stamp); visit with today's hours marked; a footer with the wordmark.
- **Menu** (`menu.html`): every course with supplier, note and photo; filters for vegetarian and no gluten (with
  an empty state); a wine-pairing switch that adds the wines and updates the total.
- **404** (`404.html`).
- Light and dark themes (dark is the dining room after service), phone to desktop.

## Motion

- Signature: on wide screens the menu section pins while you scroll. Each course steps in from the margin and its
  photograph is wiped up from the bottom edge like a turned page (down) or from the top (back up), while the
  caption changes (Motion). Clicking a course scrolls to it. On phones the list switches the photo in place.
- The three small photos in the standfirst settle into the line in turn (anime.js).
- The hero film pauses off screen and with its button; under reduced motion it stays on its poster.
- Headline lines rise once; sections arrive once. Transform, opacity and clip-path only.

## Quick start

1. Edit `content.js`: the courses (name, supplier, note, photo, diet, wine), prices, journal, hours, sittings,
   fully booked sittings and the deposit note. Headlines and longer copy are in the HTML pages.
2. Serve the folder (`python -m http.server 8000`, open http://localhost:8000).
3. Deploy the folder as a static site (Cloudflare Pages, Netlify or GitHub Pages; no build command).

## Making it real

- The booking card only shows a "held" state. Post it to your booking system or inbox, and take the deposit there.
- Replace the photos and the film with your own dishes and room; keep each course photo at 4:5.

## Customising

- Colours and type: `css/theme.css` (palette "sorrel", type "folio"). Layout: `css/site.css`.
- The film is `assets/video/steam.mp4` (1280x720, 14 s, 1.2 MB, no sound) with `assets/img/steam-poster.webp`.

## Stack

Plain HTML, CSS and ES modules, no build step. Cardzo engine tokens and motion helpers (`engine/`), Motion 14.6.0
and anime.js 4.5.0 vendored (no CDN, no trackers). Licences and checksums: `NOTICE.md`.

## Credits

Fonts: Young Serif and Albert Sans (SIL Open Font License 1.1). Photos and film: Pixabay (demo content, see
`IMAGES.md`). Template by Cardzo, released under the MIT licence in `LICENSE`.

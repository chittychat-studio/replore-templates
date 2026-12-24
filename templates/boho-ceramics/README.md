# Ochre and Ash: a Bohemian template for a ceramics shop

A shop for a small pottery studio, in an earthy, hand-cut Bohemian style: big near-black organic shapes on a deep
clay field, photographs inside pebble shapes with a paper backing, wide-tracked grotesk capitals and an old-style
serif with tiny italic captions, and a woven stripe above the footer. The studio, its pieces, prices and dates
are fictional samples; the basket takes no payment.

![Home, light](docs/home-1440-light.webp)

## What you get

- **Home** (`index.html`): the cut-paper hero with the headline in two corners, the batch on two shelves (each
  piece in its own shape, stock shown, sold-out state), the pinned "from lump to vessel" sequence, five glaze
  chips that link to the shop filtered by glaze, workshop dates with a hold-a-seat toggle and a full state,
  and a letter sign-up with error and thank-you states.
- **Shop** (`shop.html`): every piece, filtered by glaze (also from `?glaze=`) and type, add to basket, empty
  state.
- **Basket drawer** on every page (kept in this browser only), with an empty state and a total.
- **404** (`404.html`): "Cracked in the kiln".
- Light and dark, phone to wide desktop, keyboard friendly, reduced motion respected.

## Signature motion

- **From lump to vessel (Motion scroll):** the section pins while you scroll and one clay silhouette is thrown
  from a lump into a cone, a cylinder and finally a tall vase; the outline is interpolated between four
  profiles, the step list lights up as each stage arrives and the wheel head keeps spinning. On phones it plays
  once when the wheel comes into view; under reduced motion it shows the finished vase.
- **Laying the cut paper (Motion):** the hero shapes slide in from the edges with a slight turn, the photos
  settle in their windows, and the shapes drift at different depths as you scroll. Shelf pieces drop into place.
- Note: the full-page screenshots in `docs` show the pinned section expanded to one screen.

## Quick start

1. Serve the folder over http (ES modules do not load from `file://`): `python -m http.server 8080`, then open
   http://localhost:8080.
2. Edit the words and pieces in `content.js`, colours in `css/palette.css`.
3. Deploy the folder as a static site (Cloudflare Pages, Netlify, GitHub Pages). No build step.

## Editing content

- `content.js`: brand, menu, glazes, the pieces (name, glaze, type, price, stock, photo and its size, shelf,
  display height, mask 1 to 6), workshop dates and footer.
- Page sections keep their words in the HTML, each marked with an `EDIT:` comment.
- The four throwing profiles are `STAGES` in `js/home.js` (radius and height pairs from foot to rim).

## Stack

Plain HTML, CSS and ES modules, no build step. Motion 14.6.0 is vendored in `vendor/` (anime.js 4.5.0 is
included for your own additions but not loaded). The Cardzo engine's base tokens and theme toggle are in
`engine/`. Fonts self-hosted (League Spartan, EB Garamond). No trackers, no runtime CDN. NOTICE.md lists every
third-party file with its licence and SHA-256.

## Licence

Template code: the MIT licence (`LICENSE`). Third-party files keep their own licences (NOTICE.md).
The photographs are Pixabay demo content (IMAGES.md). All copy and names are samples.

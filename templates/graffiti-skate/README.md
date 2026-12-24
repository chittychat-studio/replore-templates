# Kerb: skate brand shop

A shop and brand site for a small skateboard label: asphalt black and chalk wall sections, acid lime and hot orange,
halftone park photos, sticker prices, tape and a spray-paint headline. Sample brand: Kerb Dogs Skate Co., Marseille
(invented; every product, price, address and spot is sample content).

Style: Graffiti (family: Bold and expressive). One theme by design: the style lives on black street sections
alternating with chalk wall sections, so there is no separate light or dark mode.

## Pages

- `index.html`: hero with the spray-up, new drop rail (six products), lookbook with product hotspots, "Tag the wall"
  (a canvas you can spray on), spots we skate, crew newsletter, footer.
- `shop.html`: all twelve products with a category filter (also `shop.html?cat=decks|wheels|apparel`) and an empty
  state. "Add +" counts into a sample cart in the header.
- `404.html`: "Buffed. Page gone."

## Edit the content

- Copy lives in the HTML pages, one commented block per section. Brand name: search for "Kerb Dogs".
- Colours and fonts: the `:root` block at the top of `css/kerb.css`.
- Products: each is an `<li class="product">` with `data-cat`, a drawn SVG, size, name, spec and price. Replace the
  `<svg>` in `.product__art` with an `<img>` for product photos.
- The cart and the crew form are samples: the cart counts in the browser only and the form sends nothing. Connect
  them to your shop platform (Shopify Buy Button, Snipcart, Stripe Payment Links) and your mailing list.

## Motion

- Signature, the spray-up (anime.js 4.5.0): the lime disc punches in, the deck slides in and leans, tape slaps on,
  stickers pop, then a lime spray stroke is painted under "pavement" and the drips run down.
- Tag the wall (`js/tagwall.js`, canvas): visitors spray in lime, orange or black with a skinny or fat cap; a sample
  tag sprays itself the first time the wall comes into view.
- Products, spots and the crew card arrive once as they reach the screen (Motion 14.6.0 `inView`, CSS transitions).
- The orange ticker scrolls (CSS), pausing on hover and focus. Buttons press; product cards straighten on hover.
- `prefers-reduced-motion: reduce`: nothing moves; the ticker stops; the sample tag is drawn at once.

## Run and deploy

No build step. Serve the folder (`python -m http.server`) to see the motion, or open `index.html` from disk for a
static view (the tag wall and the cart work there too). Deploy the folder to any static host.

## Stack and credits

HTML, CSS and JavaScript on the Cardzo engine (`engine/tokens/base.css`), Motion 14.6.0 and anime.js 4.5.0
(vendored, MIT), Anton and Archivo (OFL) and Permanent Marker (Apache-2.0), self-hosted. Photos from Pixabay
(`IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE` (MIT licence).

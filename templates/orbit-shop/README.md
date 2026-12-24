# Orbit: a single-product store with a live 3D product

Orbit is a complete store for one hero product and a handful of accessories. The product stands on
a plinth in real 3D: visitors drag it to turn it, pick a glaze and watch it recolour, and scroll
through a story that swings the camera to each feature. Everything else a store needs is here too:
a shop with filters, a product page, a cart drawer and cart page, checkout steps, an order
confirmation, and the pages people look for before they buy.

The demo brand is **Pleat**, a fictional maker of a pleated stoneware pour-over set. All products,
prices, reviews, press quotes and people are sample content. Replace them before you launch.

## What you get

- **Pages:** Home, Product detail (one page per product), Shop, Cart drawer, Cart, Checkout,
  Order confirmation, Shipping and returns, About, 404, plus an error page.
- **Home:** hero with the 3D set, glaze and size pickers and add to cart; value claims; a pinned
  product story that turns the set to each feature; materials and specs; reviews with a rating
  summary; accessories; press; FAQ; newsletter sign-up.
- **Product page:** gallery (live 3D view plus drawn views), colour and size pickers that recolour
  and resize the 3D set live, price, quantity, add to cart, a delivery estimate worked out from
  today's date, stock states (in stock, low, sold out), details and specs accordion, reviews with
  "show more", related products.
- **Shop:** category, price and stock filters and five sorts, kept in the URL so a view can be
  shared; empty and loading states.
- **Cart:** saved in the browser (localStorage), synced across tabs, quantities, remove, promo codes,
  free-shipping meter, totals. A cart drawer (a native modal dialog) and a full cart page.
- **Checkout:** contact and address, shipping method with arrival dates, and a clearly marked
  payment placeholder where Stripe Checkout connects. No payment code is included.
- **Design:** the Cardzo engine's "sand" palette (bone ground, sea-green accent) and "precise" type
  pairing (Funnel Display and Funnel Sans, self-hosted), light and dark themes with a toggle that
  opens as a circle, phone to 1440 px layouts, visible focus, reduced-motion support throughout.
- **One content file:** `src/config/store.ts` holds every product, variant, price and line of copy.

## Quick start

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

Other scripts:

```bash
npm run build        # production build
npm run start        # serve the production build
npm run typecheck    # TypeScript, strict
npm run lint         # ESLint (Next.js rules)
npm run contrast     # WCAG contrast check of the colour theme (Python 3)
```

## Customising

### Products, prices and copy

Edit `src/config/store.ts`. Money is in cents (`6800` is $68). Each product has colours (`hex` is
the main colour, `trim` the second), optional sizes (`priceDelta` is added to the base price,
`scale` resizes the 3D set), stock (`"in"`, `"low"`, `"out"`), highlights, specs and details.
Mark one product `hero: true` to give it the 3D viewer.

The home page copy, FAQ, reviews, press quotes, About and shipping pages are further down the same
file. The reviews and press quotes are samples: delete them or replace them with real ones you have
permission to publish.

### Colours and type

- Palette: `data-palette="sand"` on `<html>` in `src/app/layout.tsx`. The palette file is
  `src/engine/tokens/themes/sand.css`. To use another engine palette, copy it from the engine into
  `src/engine/tokens/themes/`, import it in `src/app/globals.css` and change the attribute. Run
  `npm run contrast` after any colour change.
- Type: the faces load in `src/app/fonts.ts`; the type tokens are in `src/app/globals.css`
  (`[data-type="precise"]`).

### The 3D product

The set is drawn in code in `src/scenes/pour-over-set.js` (a lathe profile for each part, pleats
pushed in by angle). Change the profiles to change the shape, or replace the scene with your own:
any module that exports `create(canvas, opts)` built on `src/engine/three/kit.js` works with the
viewer in `src/components/product-viewer.tsx`. To show a real model instead, the engine's
`product-turntable` scene (also included) takes a `.glb` file.

The viewer loads three.js only when it nears the screen, caps the pixel ratio at 2, pauses off
screen and in hidden tabs, draws a still frame under reduced motion, and keeps the drawn fallback
if WebGL is missing.

### Promo codes and the newsletter

- Sample codes are in `store.promoCodes` (`SAMPLE10`, `FIRSTBREW`). They are checked in the
  browser for the demo only. In production let Stripe check codes (see below).
- Set `store.newsletterEndpoint` to your email tool's form URL; the form posts `email` to it.
  While it is empty, the form only shows its success message.

## Connecting Stripe later

Orbit has no payment code on purpose. The payment step in `src/components/checkout/checkout-flow.tsx`
is a placeholder. To take real payments with Stripe Checkout:

1. `npm install stripe` and add `STRIPE_SECRET_KEY` to `.env.local` (see `.env.example`).
2. Create a Product and Price in Stripe for each product and variant, and add the Price IDs to
   `src/config/store.ts`.
3. Add a route handler `src/app/api/checkout/route.ts` that receives the cart lines, looks the
   prices up on the server (never trust prices from the browser), and creates a Checkout Session
   with `mode: "payment"`, `allow_promotion_codes: true`, shipping options matching
   `store.shippingMethods`, automatic tax if you need it, and
   `success_url: "<your site>/checkout/confirmation?session_id={CHECKOUT_SESSION_ID}"`.
4. In the payment step, replace "Place sample order" with a button that posts to that route and
   redirects to the session URL it returns.
5. On the confirmation page, read the session on the server with the `session_id` and show the
   paid order instead of the sample one; clear the cart there.
6. Add a webhook (`checkout.session.completed`) to record orders and send them to fulfilment.

Test with Stripe's test keys and test cards before you switch to live keys.

## Deploy

Orbit is a standard Next.js app.

- **Vercel:** import the repository, keep the defaults, add `NEXT_PUBLIC_SITE_URL` (your domain).
- **Netlify:** import the repository; the Next.js runtime is detected. Add `NEXT_PUBLIC_SITE_URL`.
- **Any Node host:** `npm run build`, then `npm run start` behind your proxy.

Product pages are generated at build time from `store.ts`; the cart, checkout and confirmation
run in the browser.

## Files

```
src/config/store.ts          the content file
src/app/                     pages (App Router)
src/components/              UI; art.tsx holds the drawn product pictures
src/scenes/pour-over-set.js  the 3D product scene
src/lib/                     cart store, pricing, delivery dates, formatting
src/engine/                  a copy of the Cardzo engine (tokens, motion, three.js runner and kit)
```

## Credits

- three.js 0.186.1 (MIT), vendored in `src/engine/three/vendor/three/`.
- Funnel Display and Funnel Sans (SIL Open Font License 1.1), self-hosted.
- Cardzo template engine (MIT licence).
- No photographs; every picture is drawn or rendered by this template (see `IMAGES.md`).

Full list with versions, sources and SHA-256 hashes: `NOTICE.md`. Licence: `LICENSE`.

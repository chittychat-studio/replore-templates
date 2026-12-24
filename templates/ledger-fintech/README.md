# Ledger: a business banking site for a fintech app

A complete marketing site for a money app, with one signature moment: a glass lens, rendered in
three.js, turning slowly in front of three flat bands. The bands are the three pots every
payment is split into (tax, bills, your pay), and the same three colours run through the whole
site: the split calculator, the account preview, the pots and the 404.

The sample business is **Sorrel**, a fictional business account for freelancers. It is not a
bank. Every figure, price, partner, customer and legal line is sample content to replace, and a
real regulated product needs its legal and security pages written by a lawyer.

Stack: Next.js 16 (App Router), TypeScript, Tailwind CSS 4, three.js 0.186.1 (vendored in the
Cardzo engine), Motion 14.6.0 for UI motion and anime.js 4.5.0 for the hero sequence. No
trackers, no runtime CDN.

## What you get

- Seven pages plus a 404, an error state and a loading state, in light and dark, from 390 px phones to 1440 px desktops.
- The 3D glass lens: lazy loaded, pixel ratio capped at 2, paused off screen and in background tabs, one still frame under reduced motion, and a drawn fallback of the same size that follows light and dark.
- The product in the hero: a payment lands on the glass and its three branches draw into the tax, bills and pay rows (anime.js timeline, played once, shown at once under reduced motion), with proof right under the buttons.
- The card shuffle: a deck of pot cards in the features bento fans, closes and tucks on a calm loop (Motion), with Previous, Pause and Next; it pauses on hover, focus, off screen and in background tabs.
- "Who it's for": working alone and small studio panels, each with a duotone photo and sample figures, plus a short security strip on the home page.
- A working split calculator: type an invoice, set the tax and bills shares, and see the three amounts add up to the cent, with empty and invalid states.
- An account preview built in HTML: balance, three pots with goals, recent payments, an invoice list with filters and an empty state, and a card you can freeze.
- Features bento with drawn product pictures, a customer quote, pricing with a monthly and yearly switch that works without script, plan comparison table, every fee listed, and FAQ.
- Open an account form with inline validation, error summary, loading, success and server error states.
- Security page and starter privacy and terms texts, all marked as samples.
- The full Cardzo engine, using the mint palette and the ledger type pairing (Source Serif 4 and Hanken Grotesk, whose figures are tabular so amounts line up), so you can switch to any of 12 palettes and 7 type pairings.
- Visible focus everywhere, skip link, keyboard tabs, semantic headings, 44 px tap targets, theme switch that remembers your choice without a flash.

## Pages

| Route | Page |
| --- | --- |
| `/` | Hero with the glass and the payment card, figures, who it's for, the split calculator, account preview, features with the card shuffle, quote, security strip, pricing, FAQ, closing call to action |
| `/product` | Pots, invoices, cards and tax, each with its details, then the account preview |
| `/pricing` | Plans, plan by plan comparison, fees, billing questions |
| `/security` | How money and data are protected (sample text), how to report a problem |
| `/open-account` | Sign-up form with every state; reads `?plan=` from the pricing links |
| `/privacy`, `/terms` | Starter legal texts (have them rewritten and reviewed) |
| any other | 404 |

## Quick start

Node 20.9 or later.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`,
`npm run contrast` (Python 3, checks every palette against WCAG AA).

To preview the form's server error state, submit it with an email address ending in
`@fail.test`.

## Deploy

- **Vercel:** import the repository; the defaults work. Set your domain, then update `url` in
  `src/config/site.ts`.
- **Netlify:** new site from Git, build command `npm run build`; the Next.js runtime is detected
  automatically.
- **Any Node host:** `npm run build && npm run start` (port 3000, or set `PORT`).
- **Static export:** `DEMO_EXPORT=1 DEMO_BASE_PATH=/your-path npm run build` writes a static site
  to `out/` (see `next.config.ts`).

## Customising

1. **Words, numbers, links:** everything is in `src/config/site.ts`: the hero, figures, the
   split defaults, the sample account, features, plans, fees, FAQ, security facts, form copy and
   legal texts. Set `showSampleNotes: false` once nothing is sample any more. `currency` and
   `locale` there set how every amount is written.
2. **Colours:** the palette is `src/engine/tokens/themes/mint.css`. Edit the hex values, then run
   `npm run contrast`. The pot colours are set once at the top of `src/app/globals.css`
   (`--pot-tax`, `--pot-bills`, `--pot-pay`); the 3D bands read the same palette roles. To use
   another engine palette, change `data-palette` in `src/app/layout.tsx` and the theme import.
3. **Fonts:** `src/app/fonts.ts` loads Source Serif 4 and Hanken Grotesk. Point it at another file
   in `src/engine/fonts/` and switch `data-type` and the type import in `layout.tsx`.
4. **The glass:** options (`amplitude`, `speed`, `quality`) are in
   `src/components/glass-scene.tsx`; the scene itself is
   `src/engine/three/scenes/glass-blob.js`.
5. **The form:** `src/components/open-account-form.tsx` is UI only. Replace the timer in
   `submit` with a request to your own endpoint.
6. **Images:** see `IMAGES.md`. The two photos are in `src/assets/images/`.
7. **Motion:** the hero sequence timings are in `src/components/hero-payment.tsx`, the card
   shuffle timings (`T`) and cards (`site.deck`) in `src/components/card-deck.tsx` and
   `src/config/site.ts`.

Tailwind CSS 4 is set up with the engine's colour roles (`bg-surface`, `text-muted`,
`bg-field`...). The engine's element styles are unlayered, so they win over Tailwind on headings
and paragraphs; use the classes in `globals.css` there. Use `.shell` for page width, not
Tailwind's `container`.

## Not included

- No real banking, payments, sign-in or back end: the form, card freeze and invoice filters are
  front-end only.
- No legal review: the security, privacy and terms texts are starters.
- No social share image (see `IMAGES.md`). The two photos are Pixabay demo content.

## Credits

- three.js 0.186.1, MIT. Motion 14.6.0 and anime.js 4.5.0, MIT (npm). Source Serif 4 and
  Hanken Grotesk, SIL Open Font License 1.1, from the Google Fonts repository. Two photos from
  Pixabay (IDs 1139098 and 4863393, Pixabay Content License), demo content. Full list with
  checksums in `NOTICE.md`.
- The Cardzo template engine (tokens, motion helpers, scene runner), included in `src/engine/`.
- Design guidance followed: Impeccable, taste-skill and Emil Kowalski's design engineering
  skills (written guidance only; no files included).

## Licence

the MIT licence, in `LICENSE`. Third-party parts keep their own licences (`NOTICE.md`).

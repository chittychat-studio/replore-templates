# Fern and Clay: a Bohemian template for a plant shop

A shop site for an independent plant and pot shop, in the Bohemian style: warm cream, terracotta and olive, arched
photographs and a woven rattan band. Three plants drop onto an arched shelf in the hero and their string price tags
swing. The light finder is a drawn room with a sunny window: drag the little potted plant away from the window and
the shelf below changes to plants that are happy at that distance. Fern and Clay, its prices, stock, address and
hours are sample content.

## Pages

- `index.html`: hero shelf, light finder, the plant shelf (a staggered grid with one wide feature), a pot builder
  (four sizes, four glazes, live drawing and price), a care table, the shop visit with today's hours, a seasonal
  letter sign-up.
- `shop.html`: all plants with light, pet-safe and price filters, sorting, an empty state and the basket.
- `404.html`: an empty shelf and a pot that tips over.

The basket is shared across pages (kept in `localStorage` where the browser allows it). Light and evening themes.

## Quick start

No build step. Serve the folder with any static server, for example `python -m http.server 8080`, and open
http://localhost:8080. Deploy the folder as it is to any static host.

## Editing content

Everything lives in `content.js` (`window.SITE`): the plants (name, latin name, photo, price, size, the light
levels each one likes, water, humidity, pet safety), the four light levels, pot sizes and glazes, the care list,
the address and opening hours, and the footer. Prices are SAMPLE prices.

## Checkout and the letter

This is a front end only. The "Check out" button on the shop page shows a note; connect it to your shop platform or
payment provider in `js/shop.js`. The seasonal letter form validates and shows a saved state; replace the
`setTimeout` in `js/home.js` (`news()`) with a `fetch()` to your email service.

## Motion

anime.js drops the hero plants onto the shelf, swings their tags and tips the 404 pot. Motion drives one scroll
behaviour per section: the three arches lift at different speeds as the hero leaves, the sunbeams swing in from the
window as the room arrives, cards rise in and their photos drift inside the arches, the pot resizes with a small
spring, the care drops fill in, the shop photo drifts in its frame and a thin line under the header tracks the
page. With reduced motion everything shows in its final state; the draggable pot still works, because it is the
control.

## Stack and credits

HTML, CSS and ES modules; Motion 14.6.0 and anime.js 4.5.0, both MIT and vendored. Fonts: Young Serif and Figtree
(SIL OFL 1.1), self-hosted. Photographs are Pixabay demo content. Every file with its licence and SHA-256 is in
`NOTICE.md` and `IMAGES.md`.

Template code: MIT licence (`LICENSE`).

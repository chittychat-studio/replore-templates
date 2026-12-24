# Quorum: a conference site template

A complete website for a two-day conference, built with Astro 5, TypeScript and plain CSS, with
one three.js moment: the hero's hall of seats lights up as the countdown to the doors runs down.
Sample content is a fictional event, Quorum 2027 in Rotterdam, so you see every page at real
density before you put your own in.

A Cardzo template. Licence: see `LICENSE` (MIT licence) and `NOTICE.md`.

## What you get

- **Ten page types, all generated from typed data:** home, schedule, speakers, a page per speaker,
  a page per talk, tickets, venue and travel, sponsors, code of conduct and 404.
- **A real schedule:** day tabs, track and format filters, a switch between event time and the
  reader's own time zone, a sticky time rail, an "on now" marker and "jump to now" while the event
  runs, an empty state when filters match nothing, and the state kept in the URL for sharing.
  Fully keyboard and screen reader friendly; without JavaScript it shows both days in full.
- **Calendar files for everything:** every session has an `.ics` download, and the whole
  programme is one file at `/schedule.ics`. Generated at build time, times written in UTC so they
  land correctly in any calendar.
- **The signature hero:** five perforated rings, like a ticket's tear line, around a flat stage disc with an accent rim. Every
  dot is a seat. On load the hall fills to today's level; on the day, every seat is lit. Lazy
  loaded, paused off screen and in background tabs, pixel ratio capped at 2, still under reduced
  motion, and a matching SVG drawing underneath for when WebGL is missing or script is off.
- **A live countdown** that becomes "happening now" during the event and a thank-you afterwards.
- **Light and dark themes** that follow the system, with a switch that remembers the choice.
  The hero follows the switch (pale ground with ink seats, or the night version); the footer stays dark in both.
- **Ticket tiers** shaped like tickets, with on sale, few left, sold out and coming soon states, a
  side-by-side comparison table and a worked group-discount example.
- **A newsletter form** with validation, sending, sent and failed states, and a demo mode until you
  connect your email service.
- **Accessible and fast:** semantic HTML, a skip link, visible focus everywhere, AA contrast in both
  themes, 44 px touch targets, one self-hosted variable font, no trackers, no runtime CDN, no layout
  shift from images or the 3D scene.
- **Responsive from 320 px to wide desktop**, designed at 390, 768 and 1440.

## Pages

| Page | URL | Built from |
| --- | --- | --- |
| Home | `/` | `src/pages/index.astro` |
| Schedule | `/schedule/` | `src/pages/schedule.astro`, `src/scripts/schedule.ts` |
| Speakers | `/speakers/` | `src/pages/speakers/index.astro` |
| Speaker | `/speakers/<slug>/` | `src/pages/speakers/[slug].astro` |
| Talk | `/talks/<slug>/` | `src/pages/talks/[slug].astro` |
| Talk calendar file | `/talks/<slug>.ics` | `src/pages/talks/[slug].ics.ts` |
| Programme calendar file | `/schedule.ics` | `src/pages/schedule.ics.ts` |
| Tickets | `/tickets/` | `src/pages/tickets.astro` |
| Venue and travel | `/venue/` | `src/pages/venue.astro` |
| Sponsors | `/sponsors/` | `src/pages/sponsors.astro` |
| Code of conduct | `/code-of-conduct/` | `src/pages/code-of-conduct.astro` |
| Not found | any unknown URL | `src/pages/404.astro` |

## Quick start

You need Node.js 18.20.8 or later (20 or 22 recommended).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the static site to dist/
npm run preview    # serves dist/ locally to check the build
npm run check      # type-checks the data and pages
```

Then:

1. Set your domain in `astro.config.mjs` (`site: "https://your-domain"`). Calendar files and
   canonical links use it.
2. Replace the sample content in `src/data/` (see below). Set `sample: false` in
   `src/data/event.ts` when no sample content is left; the footer notice disappears.
3. Deploy the `dist/` folder.

### Preview the event while it is running

Add `?now=` to any URL to see the site at a given moment, in event time:

- `/?now=2027-04-15T11:20`: the countdown switches to "happening now".
- `/schedule/?now=2027-04-15T11:20`: day 1 opens, the sessions on now are marked and a bar shows
  the current time.
- `/?now=2027-04-20T10:00`: the after-event message.

## Deploy

The site is fully static: any static host works. Build command `npm run build`, output folder
`dist`.

**Netlify.** New site from Git, pick the repository. Build command `npm run build`, publish
directory `dist`. Netlify serves `404.html` for unknown URLs automatically.

**Cloudflare Pages.** Workers and Pages, Create, Pages, connect to Git. Framework preset
"Astro" (build command `npm run build`, output directory `dist`). Set the environment variable
`NODE_VERSION` to `22` if the build image defaults to an older Node. `404.html` is picked up
automatically.

**Vercel.** Add New, Project, import the repository. Vercel detects Astro; leave the defaults
(build `npm run build`, output `dist`). No adapter is needed for a static site.

Calendar files are served with the `.ics` extension; every host above sends them as
`text/calendar`, so they open in the visitor's calendar app.

## Edit the content

All copy and data lives in `src/data/`. You should not need to touch a page to change content.

| File | What it holds |
| --- | --- |
| `src/data/event.ts` | Name, dates, time zone, countdown times, navigation, contacts, tracks, rooms, ticket tiers and policies, FAQ, newsletter, home page headings |
| `src/data/sessions.ts` | Every session on the schedule |
| `src/data/speakers.ts` | Every speaker, bio and links |
| `src/data/sponsors.ts` | Sponsors by tier, sponsor packages, prospectus |
| `src/data/venue.ts` | Venue, map labels, travel, hotels, access |
| `src/data/types.ts` | The types for all of the above (read this for every field) |

The type checker (`npm run check`) tells you when a field is missing or misspelled.

### Editing the schedule

Each session in `src/data/sessions.ts` looks like this:

```ts
{
  slug: "tokens-are-a-contract",          // URL: /talks/tokens-are-a-contract/
  title: "Tokens are a contract, not a palette",
  format: "talk",                         // keynote | talk | workshop | panel | break
  day: 1,                                 // 1 or 2 (see event.days)
  start: "10:45",                         // event time zone, 24-hour clock
  end: "11:25",
  room: "graanzaal",                      // an id from rooms in event.ts
  track: "systems",                       // an id from tracks in event.ts (not for breaks)
  speakers: ["hana-sato"],                // slugs from speakers.ts; a panel's host goes first
  level: "Intermediate",
  abstract: ["First paragraph.", "Second paragraph."],
  takeaways: ["One thing people leave with"],
}
```

- Sessions that start at the same time sit side by side; the schedule groups them on the time rail.
- A workshop can run across several talk slots; give it its real start and end.
- Breaks (`format: "break"`) show as a quiet line and get no page or calendar file. They hide when
  a filter is on.
- A speaker only appears on the speakers page once they are in at least one session.
- To add a third day, add it to `event.days` and set `ends` to the last session's end time.
- Change `timezone` and `utcOffset` in `event.ts` together: `utcOffset` is the zone's offset on
  the event dates (for example `+02:00` for Amsterdam in April, `-04:00` for New York in May).

### Countdown and lit seats

`event.doors` is what the countdown counts to. `event.onSale` is when the seats start lighting:
the share of the wait that has passed (from on-sale to doors) is the share of seats lit. The SVG
fallback is drawn at build time, so a daily scheduled rebuild keeps it in step (Netlify, Cloudflare
and Vercel all support build hooks you can call on a schedule).

### Tickets and checkout

Every ticket button goes to `tickets.checkoutUrl` in `event.ts`. Point it at your ticketing
provider's checkout (Tito, Pretix, Eventbrite, Stripe Payment Links or your own). Until you do, it
goes to a placeholder section at the bottom of the tickets page.

### Newsletter

Set `newsletter.action` in `event.ts` to your email service's form endpoint and `newsletter.field`
to the name it expects for the email address. Until then the form runs in demo mode: it validates
and shows the success state, and sends nothing.

### Portraits and logos

Speaker portraits and sponsor logos are drawn placeholders. Add real ones by setting `photo` on a
speaker and `logo` on a sponsor; details in `IMAGES.md`.

## Customise the look

- **Colours:** the palette is the engine's `graphite` theme, in `src/engine/tokens/themes/graphite.css`
  (light and dark). Change the hex values there, then run `npm run contrast` (Python 3) to check
  every text and control pair against WCAG AA in both modes.
- **Type:** the `poster` pairing in `src/engine/tokens/type/poster.css`: Archivo condensed capitals
  for big headings, normal width for text. One variable font file covers both.
- **Sizes, spacing, radii, motion curves:** `src/engine/tokens/base.css`.
- **Site-wide shapes and shared pieces:** `src/styles/global.css` (pill buttons, chips, the ticket
  notch, the seat-dot list bullet).
- **Each component's look:** in the `<style>` block of its file in `src/components/`.
- **The hero scene:** `src/scenes/quorum-rings.js` (speed, sizes, colours come from the theme) and
  `src/scenes/seats.js` (ring count, seat order, how full the hall starts).

## How it works

- Astro renders every page to static HTML at build time from `src/data/`.
- Small client scripts add behaviour on top: `src/scripts/site.ts` (theme switch, phone menu,
  reveals), `src/scripts/schedule.ts` (tabs, filters, time zones, "now"), and inline scripts in
  `Hero.astro` (countdown) and `Newsletter.astro` (form states).
- `src/engine/` is a copy of the parts of the Cardzo engine this site uses: tokens, the motion
  helpers it calls, and the three.js runner, kit and vendored three.js 0.186.1. The runner's scene
  list is trimmed to the scenes this template ships.
- Cross-document view transitions carry speaker portraits from the grid to the speaker page in
  browsers that support them; elsewhere pages simply load.

## Browser support

Current Chrome, Edge, Firefox and Safari, and their mobile versions. The hero scene needs WebGL;
without it, the drawn fallback shows. View transitions and scroll-linked effects are progressive:
browsers without them get the same pages without the transition.

## Credits

- Design and code: Cardzo.
- three.js 0.186.1, MIT, three.js authors.
- Archivo, SIL Open Font License 1.1, The Archivo Project Authors (Omnibus-Type).
- Full list with versions, sources and checksums: `NOTICE.md`.
- All people, companies, the venue, hotels and prices in the sample content are fictional.

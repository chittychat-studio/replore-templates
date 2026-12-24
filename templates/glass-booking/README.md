# Saddleback: glass booking template

A booking site for a multi-night trip, in frosted glass over real mountain light. Sample brand: Saddleback, one
request that books a bunk in every hut along an invented five-night high traverse. Every hut, altitude, price and
bunk count is sample content. The same shell suits any booking that runs night by night or stop by stop: hut
treks, cycle tours, rail journeys, boat trips.

Style: Glassmorphism (family: Tech and future). Light and dark: dawn on the ridge under milk glass, and dusk above
a sea of cloud under smoked glass. One pane deep over a softened copy of the hero photo, with solid panels where
the browser has no backdrop blur.

## Pages

- `index.html`: hero with the search bar (start hut, first night, nights, walkers) and hut chips; the traverse
  (pinned elevation profile and hut card); night by night; the dorm plan with bunk picking and a running total;
  what a night includes; tariffs with a member switch; questions; closing panel.
- `plan.html`: stage by stage (distance, metres up and down, walking time, worked out from the trail), and the
  booking request with your nights, bunks or waitlist, the total and a form with validation, sending and sent
  states. It reads the trip you built on the home page (session storage).
- `404.html`: "Off the marked path".

## Edit the content

- `js/content.js` is the one file: huts (name, altitude, km along the trail, prices for members and non-members,
  next stage, warden note, dorm), the trail as kilometre and altitude points, start and finish, the season, what is
  included and the questions. The profile, stages, totals and tables are all drawn from it.
- `js/site.js` holds the shared helpers. Bunk availability is SAMPLE data made up from the date so the demo
  behaves like a live booking; replace `dorm()` with a call to your booking system.
- Colours and type: `css/theme.css`. Layout: `css/site.css`, `css/plan.css`.

## Motion

- Signature: the traverse pins while you scroll; a walker follows the trail on the elevation profile, the walked
  part lights in apricot, the distance and altitude read out live, and the hut card switches (fade and rise) as
  each hut is reached. Click or press Enter on a hut marker to read it any time.
- Scroll (Motion `scroll`): the hero photo drifts down and settles while its text lifts away; the window photo
  moves inside its frame; the closing photo eases from 114 to 100 percent; on the stages page a route line draws
  down the stages.
- Sections (Motion `inView`): night cards slide in from the right, bunks pop in tier by tier, the included list
  and tariff rows rise in turn, questions and the closing panel arrive once.
- Load (anime.js): the hero photo settles and the tag, headline, copy, search bar and chips arrive in sequence.
- `prefers-reduced-motion: reduce`: no pinning (the walker sits at the hut you choose), no parallax, no intro.

## Run and deploy

No build step. Serve the folder over http (`python -m http.server`) so the ES modules load. Deploy the folder to
any static host. The request form sends nothing: wire it to your booking backend or a form service.

## Stack and credits

HTML, CSS and ES modules on the Cardzo engine (`engine/tokens/base.css`), Motion 14.6.0 and anime.js 4.5.0
(vendored, MIT), Funnel Display, Funnel Sans and Atkinson Hyperlegible Mono (OFL, self-hosted). Photos from
Pixabay, demo content (see `IMAGES.md`). Licences and checksums: `NOTICE.md`. Template licence: `LICENSE`.

# Null Vector: esports team template

A site for an esports team: the sample team Null Vector in an invented tactical shooter league. Cyberpunk style as a
night broadcast HUD: void black, one ion cyan for our side and every live control, threat red only for the opponent,
notched panels, hairlines, Tektur caps and mono stats.

**One theme by design.** Cyberpunk lives on a dark ground, so this template ships dark only (no light toggle).

Every team, player, setting, score, date and price is sample content. The league, its game and its maps are invented;
no real game, team or sponsor is named.

## Pages
- `index.html`: hero with the wordmark on a lit stage floor (looping video), the next-match card with a live
  countdown and a results ticker; Replay the clutch (playable top-down round with kill feed, alive count and spike
  timer, scrubbable); roster with each player's crosshair drawn from their settings; playoff bracket and next
  fixtures; jersey with your name and number printed on the back, sizes and a bag state; fan-club form.
- `schedule.html`: every match with map scores, filters (upcoming, wins, losses), season record, empty state.
- `404.html`: disconnected, with a reconnect meter.

## Quick start
No build step. Serve the folder with any static server (`python -m http.server 8080`) and open
http://localhost:8080. Opening the file directly works too, without the intro motion.

## Edit content
The sample fixtures move forward in whole weeks so the next match is always ahead. Set `sampleDates` to `false` in
`js/content.js` when you enter your own dates.

`js/content.js` holds the team, the next match (`next.when` drives the countdown; after kick-off the card reads
"Live now", then "Played"), results, roster and crosshair settings, the season's matches with map scores, the
jersey price and sizes, and the replay round (player paths as `[second, x, y]` stops on the 800 x 560 map, death
times and the kill feed). Page copy is plain HTML. Colours and fonts: `css/theme.css`.

## Motion
- anime.js: the wordmark arrives as six strips from alternating sides with one short cyan/red split; one round
  clock drives the replay (14 s for the 100 s round, scrubbable); the bracket path draws; the 404 meter fills.
- Motion: every section reveals once with `inView` (rise 20 px and fade, 400 ms, children staggered 60 ms);
  `scroll()` sinks the wordmark into the stage and pushes the floor in as the hero leaves, turns the jersey a few
  degrees as its section passes, and slides the footer wordmark.
- CSS: the results ticker loops and pauses on hover.
Transform and opacity only, wall-clock timing; under reduced motion everything shows in its final state, the video
pauses on its poster and the replay waits for Play.

## Stack and credits
HTML, CSS and ES modules; Motion 14.6.0 and anime.js 4.5.0 vendored (MIT); Tektur, Onest and Geist Mono self-hosted
(OFL); one Pixabay video. Full list with SHA-256 in `NOTICE.md` and `IMAGES.md`. Template code: MIT licence
 (`LICENSE`).

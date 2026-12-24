# Images: every slot

Every picture in this template is our own pixel art, drawn in code with hard edges and integer scaling. There are no
photos and no video: an arcade bar's real photos would be full of other companies' game art and logos, so the
template draws its own and invents its own games. Put photos of your own room in later if you like (keep guests'
faces out unless you have their permission).

| Slot | Where | Made from |
| --- | --- | --- |
| Arcade carpet (hero ground) | `index.html` hero | `assets/carpet.svg`, a 128 px tile of pixel confetti |
| The cabinet: marquee and bulbs, bezel, control panel, joystick, buttons, coin slot, kick plate | `index.html` hero | HTML and CSS |
| Attract demo (a tiny auto-playing shooter) | `index.html` hero screen | `js/site.js`, canvas 160 x 44 scaled up crisp |
| Coin, drinks and snacks icons (12 x 12) | header, hero, Power-ups | `js/content.js` ICONS, drawn as SVG rects by `js/shell.js` |
| Marquee tiles for each game | The floor | CSS, colours in `js/content.js` GAMES |
| The walker (8 x 10, two frames) | The week | `js/site.js` |
| Token stack | Tokens | CSS |
| Floor map of the arch | `games.html` | SVG drawn by `js/games.js` from `js/content.js` |
| Night skyline (two layers) | footer, every page | SVG drawn by `js/shell.js` |
| Favicon | every page | `assets/favicon.svg`, the coin icon |

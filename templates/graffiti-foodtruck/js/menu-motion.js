/*
  menu-motion.js: the full menu page's scroll motion (Motion, js/scroll-motion.js). Runs after menu.js has
  written the rows. Each dish name slides in from the margin as its row comes up; the note under the table
  rises; the footer tag slides in. Transform and opacity only; nothing under reduced motion.
  Original work for Cardzo. MIT licence.
*/
import { rise, linked } from "./scroll-motion.js";

linked(".nr-mname", { x: [-24, 0], opacity: [0.4, 1] }, { each: true, offset: ["start end", "start 85%"] });
rise(".nr-mpage .nr-fine", { y: 16 });
linked(".nr-foot__tag", { x: [-90, 0], rotate: [-3, -3] }, { target: ".nr-foot", offset: ["start end", "end end"] });

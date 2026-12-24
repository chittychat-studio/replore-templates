/*
  enhance.js: the progressive extras, as an ES module. Everything here is optional: if it
  never runs (opened from disk, an old browser, a blocked script) every page still renders,
  with the hero's still image in place of the 3D field.

  - the 3D wave field with the initials in the hero (engine runner + js/scene-wave-mark.js)
  - the hero headline rising line by line on arrival (engine split-text)
  - parts of each section arriving once as they scroll in (engine reveal)
  - the proof figures counting up once (engine count-up)
  - the primary hero button leaning toward a mouse pointer (engine magnetic)
  - scroll (Motion inView + scroll, js/scroll-motion.js): the engine's [data-reveal] parts arrive with
    Motion's inView; the camera glides along the wave field and the hero copy lifts away as the hero
    leaves; the feature's results slide into line; the work pair drifts apart at two depths; the
    stack settles under the copy; role dates slide into the timeline; post rows slide in; quotes
    float at their own pace; the email address slides into place. Inner pages: titles lift away as
    the content comes up; project covers drift in their frames and the diagram settles; year
    headings slide in; a post fills a reading bar along the top of the window.

  It listens for "folio:render" and "folio:leave" from js/app.js and cleans up after itself.
  Add ?capture to the URL (index.html?capture#/) to expose the scene as window.folioScene, for
  capturing the fallback image (see engine/three/tools/render-fallback.md).
  Original work for the Cardzo folio-dev template. MIT licence.
*/
import { mountScene } from "../engine/three/runner.js";
import { reveals, linked, progressBar, sceneProgress, stopScroll } from "./scroll-motion.js";
import { countUp } from "../engine/motion/count-up.js";
import { revealText } from "../engine/motion/split-text.js";
import { magnetic } from "../engine/motion/magnetic.js";

let stops = [];
let scene = null;

function stopAll() {
  stopScroll();
  for (const stop of stops) { try { stop(); } catch { /* already stopped */ } }
  stops = [];
  if (scene) { scene.destroy(); scene = null; }
}

function enhance(view, route) {
  stopAll();
  if (!view) return;

  if (route && route.name === "home") {
    const title = view.querySelector(".hero__title");
    if (title && title.hasAttribute("data-split")) stops.push(revealText(title, { on: "load", by: "lines", delay: 80 }));

    const fig = view.querySelector("[data-hero-scene]");
    if (fig) {
      const content = window.FOLIO || {};
      const wide = fig.getBoundingClientRect().width / Math.max(1, fig.getBoundingClientRect().height) > 2;
      scene = mountScene(fig, {
        scene: () => import("./scene-wave-mark.js"),
        options: {
          quality: "auto",
          initials: (content.person && content.person.initials) || "",
          markX: wide ? 2.9 : 0,
          markZ: wide ? 0 : 0.6,
          markWidth: wide ? 5.6 : 5.0,
        },
        rootMargin: "200px 0px",
      });
      if (/[?&]capture\b/.test(location.search)) window.folioScene = scene;
    }
    stops.push(magnetic(view.querySelectorAll("[data-magnetic]"), { strength: 0.25, max: 10 }));
  }

  reveals("[data-reveal]", { root: view });
  scrollStory(view);
  stops.push(countUp(view.querySelectorAll("[data-count]"), { duration: 900 }));
}

/* Scroll story (Motion): one scroll behaviour per section, never on a [data-reveal] element, a split
   heading or a hover-scaled cover image (their parents or children move instead). */
function scrollStory(view) {
  const q = (sel) => view.querySelector(sel);
  const settle = { offset: ["start end", "center center"] };
  const leave = (t) => ({ target: t, offset: ["start start", "end start"] });
  // home
  if (q(".hero")) linked(q(".hero__top"), { y: [0, -56] }, leave(q(".hero")));
  if (q(".work-feature")) linked(q(".work-feature .mini-results"), { x: [40, 0] }, { target: q(".work-feature"), ...settle });
  linked(view.querySelectorAll(".work-card--a .cover"), { y: [20, -20] }, { each: true });
  linked(view.querySelectorAll(".work-card--b .cover"), { y: [64, -64] }, { each: true });
  if (q(".about .stack")) linked(q(".about .stack"), { y: [48, 0] }, { target: q(".about .stack"), ...settle });
  linked(view.querySelectorAll(".role__period"), { x: [-28, 0] }, { each: true, ...settle });
  linked(view.querySelectorAll(".post-list--home .post-row"), { x: [28, 0] }, { each: true, ...settle });
  linked(view.querySelectorAll(".quote blockquote"), { y: [24, -24] }, { each: true });
  if (q(".contact__email")) linked(q(".contact__email"), { x: [-44, 0] }, { target: q(".contact"), ...settle });
  // inner pages
  const head = q(".page-head, .project__head, .post__head");
  if (head) linked(head, { y: [0, -44] }, leave(head));
  linked(view.querySelectorAll(".project-card .cover"), { y: [24, -24] }, { each: true });
  if (q(".project__cover img")) linked(q(".project__cover img"), { scale: [1.08, 1.08], y: [-24, 24] }, { target: q(".project__cover") });
  linked(view.querySelectorAll(".diagram__svg"), { scale: [0.94, 1] }, { each: true, ...settle });
  linked(view.querySelectorAll(".year-group__title"), { x: [-36, 0] }, { each: true, ...settle });
  if (q(".read-progress")) progressBar(q(".read-progress > span"), q(".post"));
  if (q(".not-found .flatline")) linked(q(".not-found .flatline"), { x: [0, -48] }, leave(q(".not-found")));
}

document.addEventListener("folio:leave", stopAll);
document.addEventListener("folio:render", (e) => enhance(e.detail.view, e.detail.route));

// The first page was rendered by app.js before this module loaded.
if (window.FolioApp && window.FolioApp.route) enhance(document.getElementById("main"), window.FolioApp.route);

/*
  enhance.js: the motion layer and the 3D model, added on top of pages that already work.
  An ES module: browsers skip it when the site is opened from disk (file://), and every page
  still reads in full there, with the drawn still in place of the live model.

  Motion budget (one authored moment, the rest quiet):
    - the massing model rising on the home hero and on each project page (signature);
    - the hero line rising once on load; section headings once as they arrive;
    - drawings and photographs opening from their bottom edge once;
    - the four scales of the approach section held on a sticky stage;
    - practice numbers counting up once;
    - scroll (Motion inView + scroll, js/scroll-motion.js): parts of each section arrive once as they
      enter; the camera walks a little round the massing model as the hero (or the project intro)
      leaves, and the hero copy lifts away; the numbers row slides into line; the selected work frames
      drift past their captions; a scale bar fills along the held approach stage; each sector's count
      slides in; the awards heading drifts against its table; photographs and portraits drift in
      their frames; the closing note rises. Inner page titles lift away as the content comes up.
      Project: the drawings settle to full size. Residences: the facade stack drifts beside the
      copy. Contact: the map settles. 404: the empty plot sinks.
  Reduced motion: no travel anywhere, short fades only, the model drawn once and still.
*/
import { reveals, rise, linked, parallax, progressBar, sceneProgress } from "./scroll-motion.js";
import { revealText } from "../engine/motion/split-text.js";
import { countUp } from "../engine/motion/count-up.js";
import { pinnedStory } from "../engine/motion/pinned-story.js";
import { enableCrossDocument } from "../engine/motion/view-transitions.js";
import { mountScene } from "../engine/three/runner.js";

const loadScene = () => import("./scenes/atrium-massing.js");
const handles = [];

function mountModels() {
  document.querySelectorAll("[data-atrium-scene]").forEach((fig) => {
    const options = {
      quality: "auto",
      blocks: Number(fig.dataset.blocks) || 6,
      seed: Number(fig.dataset.seed) || 7,
      form: fig.dataset.form || "tower",
      shiftX: Number(fig.dataset.shift) || 0,
    };
    const handle = mountScene(fig, { scene: loadScene, options, rootMargin: "200px 0px" });
    handles.push(handle);
    // The camera walks round the model as its section scrolls away (Motion scroll progress).
    const section = fig.closest(".hero, .project-intro") || fig;
    sceneProgress((p) => { const inst = handle.instance; if (inst && inst.setProgress) inst.setProgress(p); }, section);
    // The hero switcher announces a new project; the live model raises its building.
    fig.addEventListener("atrium:form", (e) => {
      options.form = e.detail.form; // used if the scene has not loaded yet
      const inst = handle.instance;
      if (inst && inst.setForm) inst.setForm(e.detail.form);
    });
  });
}

/* Scroll story (Motion): one scroll behaviour per section, never on an element the engine reveal
   ([data-reveal]), the split headings, the pinned stage or a hover transition already moves. */
function scrollStory() {
  rise(".section-head > :not([data-split]), .page-head .lead, .project-head__lead, .careers > div, .notfound__copy > :not(h1)", { y: 20 });
  const leave = (t) => ({ target: t, offset: ["start start", "end start"] });
  const settle = { offset: ["start end", "center center"] };
  linked(".hero__copy", { y: [0, -60] }, leave(".hero"));
  linked(".page-head", { y: [0, -40] }, leave(".page-head"));
  linked(".numbers__list", { x: [48, 0] }, { target: ".numbers", ...settle });
  linked(".selected .work__fig", { y: [28, -28] }, { each: true });
  progressBar(".approach__progress > span", ".approach .pinned");
  linked(".sector-row__count", { x: [36, 0] }, { each: true, ...settle });
  linked(".awards__head", { y: [48, -24] }, { target: ".awards" });
  linked(".slot__frame > *", { scale: [1.12, 1.12], y: [-26, 26] }, { each: true });
  linked(".person__portrait > *", { y: [18, -18] }, { each: true });
  linked(".statement", { x: [40, 0] }, { target: ".studio-intro", offset: ["start center", "end center"] });
  linked(".closing__body", { y: [56, 0] }, { target: ".closing", ...settle });
  linked(".drawings .panel", { scale: [0.92, 1] }, { each: true, ...settle });
  linked(".next-project__name", { x: [-48, 0] }, { target: ".next-project", ...settle });
  parallax(".res-head__stack", { y: [0, 60], target: ".res-head", offset: ["start start", "end start"] });
  linked(".map .panel", { scale: [0.94, 1] }, { target: ".map", ...settle });
  linked(".notfound__fig .dw", { y: [0, 40] }, leave(".notfound"));
}

function start() {
  enableCrossDocument();
  revealText(".hero__title", { on: "load", duration: 280 });
  revealText("[data-split]:not(.hero__title)");
  reveals();
  countUp("[data-count]", { duration: 900 });
  pinnedStory("[data-pinned]");
  mountModels();
  scrollStory();
  // For capturing the still fallbacks (see engine/three/tools/render-fallback.md).
  if (new URLSearchParams(location.search).has("capture")) window.atriumScenes = handles;
}

// Page scripts render before this module runs (classic deferred scripts come first in the
// document), but residences and project pages may re-render; listen for that too.
start();
document.addEventListener("atrium:rendered", () => { reveals("[data-reveal]:not([data-reveal-state])"); countUp("[data-count]"); }, { once: false });

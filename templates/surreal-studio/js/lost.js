/*
  lost.js: the 404 page. The hero's stair, frozen at the wrong angle so the gap shows; the ball waits at the
  edge. Renders once (no loop); the still image stays without WebGL.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { ready, themeName, onTheme } from "./site.js";

const plate = document.getElementById("plate");
const canvas = plate?.querySelector("canvas");
let gl = true;
try { const c = document.createElement("canvas"); gl = !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { gl = false; }
if (canvas && gl) {
  import("./stair-scene.js").then(({ init }) => {
    const scene = init(canvas, { theme: themeName(), zoom: 1.25 });
    scene.setTurn(0.42);
    scene.renderOnce(22 * 620 + 100);
    plate.dataset.scene = "live";
    onTheme((t) => { scene.setTheme(t); scene.renderOnce(22 * 620 + 100); });
  }).catch(() => {});
}
ready();

// The same feel as Replore's home page (its SPEC RS106): one frame clock, soft springs with no bounce, transform and opacity only.
import Lenis from "lenis";
import { animate, frame, inView, scroll } from "motion";
export const soft = { type: "spring", visualDuration: 0.6, bounce: 0 } as const;
export const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!calm) {
  const lenis = new Lenis({ lerp: 0.1, allowNestedScroll: true, anchors: true });
  frame.update((d) => lenis.raf(d.timestamp), true);
  // what is below the first screen arrives once, a row at a time
  document.querySelectorAll<HTMLElement>("main h2, .steps li, .screens li, .t-about > *:not(h2), .t-make, .foot p, .card:not([hidden])").forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight * 0.95) return;
    const row = [...el.parentElement!.children].indexOf(el) % 3;
    el.style.opacity = "0";
    inView(el, () => {
      if (el.style.opacity !== "0") return;   // a filter has already shown it
      animate(el, { opacity: [0, 1], transform: ["translateY(28px)", "translateY(0px)"] }, { ...soft, delay: row * 0.06 }).then(() => { el.style.transform = ""; });
    }, { amount: 0.1 });
  });
  // the fan opens a little as the page moves on
  const stage = document.querySelector<HTMLElement>(".stage");
  if (stage && matchMedia("(min-width: 981px)").matches) scroll(animate(stage, { transform: ["translateY(0px)", "translateY(46px)"] }, { ease: "linear" }), { target: stage.parentElement!, offset: ["start start", "end start"] });
}

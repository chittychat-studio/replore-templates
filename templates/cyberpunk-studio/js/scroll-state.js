/*
  scroll-state.js: scroll progress shared between the page and the three.js mask. enhance.js writes the hero's
  progress (0 at the top, 1 when the hero has left, from Motion's scroll()); scene-mask.js reads it each frame.
  Original work for Cardzo. MIT licence.
*/
export const scrollState = { hero: 0 };

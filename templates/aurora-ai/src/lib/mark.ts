/*
  The Aurora mark: an arch with a crossbar (a round-shouldered A, the first light over the horizon)
  and one point inside it, the answer. Drawn on a 120 x 64 box starting at y = 40.
  One source for the logo, the favicon, the scene fallback and the particle scene, so they
  always match. To use your own mark, replace these paths and keep the viewBox in step.
*/

export const MARK_VIEWBOX: [number, number, number, number] = [0, 40, 120, 64];

/** The arch: a thick half ring, outer radius 56, inner radius 38, centred on (60, 100). */
export const MARK_ARCH = "M4 100 A56 56 0 0 1 116 100 L98 100 A38 38 0 0 0 22 100 Z";

/** The crossbar, overlapping both legs of the arch. */
export const MARK_BAR = "M14 82 H106 V92 H14 Z";

/** The point inside the arch. */
export const MARK_DOT = "M66.5 72 A6.5 6.5 0 1 1 53.5 72 A6.5 6.5 0 1 1 66.5 72 Z";

export const MARK_PATHS = [MARK_ARCH, MARK_BAR, MARK_DOT];

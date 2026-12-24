/*
  crayon.js (Little Lantern Books): one drawn crayon, shared by the home page teaser and the colouring page.
  Original work for the Cardzo template gallery. MIT licence.
*/
export function crayonSVG(hex) {
  return `<svg viewBox="0 0 52 74" aria-hidden="true"><path d="M10 26L26 2l16 24z" fill="${hex}" stroke="var(--line)" stroke-width="3" stroke-linejoin="round"/><path d="M20 11h12" stroke="var(--line)" stroke-width="2.5"/><rect x="8" y="26" width="36" height="46" rx="4" fill="${hex}" stroke="var(--line)" stroke-width="3"/><rect x="8" y="38" width="36" height="16" fill="#FFFDF7" stroke="var(--line)" stroke-width="3"/></svg>`;
}

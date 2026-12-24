/*
  art.js (Little Lantern Books): the book's drawings as inline SVG, our own work. One 3px ink outline
  (var(--line)), flat palette fills, characters with dot eyes. Every function returns markup for an <svg> or a <g>.
  Original work for the Cardzo template gallery. MIT licence.
*/
const O = 'stroke="var(--line)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';

/* Pip, standing, facing us. Drawn in a 200 x 220 box; `arm` raises the right paw (holding a string). */
export function pip({ arm = false, cls = "" } = {}) {
  return `<g class="pip ${cls}">
    <path class="pip__tail" d="M128 196c34 6 48-14 40-30-6-12-22-8-20 4" fill="none" ${O}/>
    <ellipse cx="62" cy="58" rx="30" ry="30" fill="var(--fur)" ${O}/><ellipse cx="62" cy="60" rx="16" ry="17" fill="#F4B7B2"/>
    <ellipse cx="138" cy="58" rx="30" ry="30" fill="var(--fur)" ${O}/><ellipse cx="138" cy="60" rx="16" ry="17" fill="#F4B7B2"/>
    <path d="M68 134c-12 30-8 62 32 66 40-4 44-36 32-66z" fill="var(--fur)" ${O}/>
    <path d="M84 162c4 18 28 18 32 0" fill="#E7E1EF" stroke="none"/>
    <ellipse cx="100" cy="94" rx="52" ry="44" fill="var(--fur)" ${O}/>
    <circle class="pip__eye" cx="80" cy="92" r="5.5" fill="var(--line)"/><circle class="pip__eye" cx="120" cy="92" r="5.5" fill="var(--line)"/>
    <ellipse cx="100" cy="108" rx="7" ry="5.5" fill="#EE7F7A" ${O} stroke-width="2.5"/>
    <path d="M70 108l-22-4M70 114l-20 4M130 108l22-4M130 114l20 4" ${O} stroke-width="2"/>
    <ellipse cx="68" cy="112" rx="8" ry="5" fill="#F4B7B2" opacity=".8"/><ellipse cx="132" cy="112" rx="8" ry="5" fill="#F4B7B2" opacity=".8"/>
    <path d="M62 132c22 14 54 14 76 0l3 13c-26 15-56 15-82 0z" fill="var(--kite)" ${O}/>
    <path d="M118 142l10 26-14 2-6-24z" fill="var(--kite)" ${O}/>
    ${arm
      ? `<path class="pip__arm" d="M130 150c10-10 20-26 26-44" fill="none" ${O} stroke-width="11"/><path d="M130 150c10-10 20-26 26-44" fill="none" stroke="var(--fur)" stroke-width="5" stroke-linecap="round"/><circle cx="157" cy="103" r="8" fill="var(--fur)" ${O}/>`
      : `<ellipse cx="136" cy="168" rx="9" ry="13" fill="var(--fur)" ${O} transform="rotate(-20 136 168)"/>`}
    <ellipse cx="64" cy="168" rx="9" ry="13" fill="var(--fur)" ${O} transform="rotate(20 64 168)"/>
    <ellipse cx="82" cy="202" rx="16" ry="8" fill="var(--fur)" ${O}/><ellipse cx="118" cy="202" rx="16" ry="8" fill="var(--fur)" ${O}/>
  </g>`;
}

/* The Night Kite: a red diamond with a cross spar and a bow tail. Drawn around (0,0), about 100 x 130. */
export function kite({ cls = "", tail = true } = {}) {
  return `<g class="kite ${cls}">
    ${tail ? `<path class="kite__tail" d="M0 66c-14 22 14 36 0 58s14 36 0 56" fill="none" ${O} stroke-width="2.5"/>
    <path d="M-10 92l10 6 10-6-10-6z" fill="var(--sun)" ${O} stroke-width="2.5"/><path d="M-10 128l10 6 10-6-10-6z" fill="var(--sky)" ${O} stroke-width="2.5"/><path d="M-10 162l10 6 10-6-10-6z" fill="var(--sun)" ${O} stroke-width="2.5"/>` : ""}
    <path class="kite__body" d="M0-64L46-4 0 66-46-4z" fill="var(--kite)" ${O}/>
    <path d="M0-64V66M-46-4H46" ${O} stroke-width="2.5"/>
    <path class="kite__hi" d="M0-64L46-4H0z" fill="#F07A68"/><path d="M0-64L46-4H0z" fill="none" ${O} stroke-width="2.5"/>
    <circle cx="-14" cy="-8" r="3.5" fill="var(--line)"/><circle cx="14" cy="-8" r="3.5" fill="var(--line)"/>
    <path d="M-8 8c5 5 11 5 16 0" fill="none" ${O} stroke-width="2.5"/>
  </g>`;
}

/* Grandpa Owl with round spectacles, sitting. Drawn in a 160 x 180 box. */
export function owl({ cls = "" } = {}) {
  return `<g class="owl ${cls}">
    <path d="M30 60c0-34 22-50 50-50s50 16 50 50v66c0 30-22 46-50 46s-50-16-50-46z" fill="#C7895B" ${O}/>
    <path d="M34 34L30 8 54 22M126 34l4-26-24 14" fill="#C7895B" ${O}/>
    <path d="M52 112c0-20 12-30 28-30s28 10 28 30v24c0 16-12 24-28 24s-28-8-28-24z" fill="#F3D9B8" ${O}/>
    <path d="M64 108l6 6 6-6M84 108l6 6 6-6M70 126l6 6 6-6M88 126l6 6 6-6" fill="none" ${O} stroke-width="2"/>
    <circle cx="60" cy="56" r="18" fill="#FFFDF7" ${O}/><circle cx="100" cy="56" r="18" fill="#FFFDF7" ${O}/>
    <path d="M78 56h4" ${O}/>
    <circle class="owl__eye" cx="62" cy="58" r="6" fill="var(--line)"/><circle class="owl__eye" cx="98" cy="58" r="6" fill="var(--line)"/>
    <path d="M74 76l6 12 6-12z" fill="var(--sun)" ${O} stroke-width="2.5"/>
    <path d="M40 84c-8 18-8 40 6 56M120 84c8 18 8 40-6 56" fill="none" ${O}/>
    <path d="M56 172l-6 8M64 172v9M96 172v9M104 172l6 8" ${O} stroke-width="2.5"/>
  </g>`;
}

/* A five-point star, centred on (x, y). */
export const star = (x, y, r = 7, cls = "star") => {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r;
    p.push(`${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`);
  }
  return `<polygon class="${cls}" points="${p.join(" ")}" fill="var(--star)" stroke="var(--line)" stroke-width="2" stroke-linejoin="round"/>`;
};

/* Four story scenes for the look-inside spreads. Each is drawn on a 600 x 320 spread (two 300-wide pages). */
export function scene(name, { fold: withFold = true } = {}) {
  const fold = !withFold ? "" : `<path d="M300 0v320" stroke="var(--line)" stroke-width="3"/><path d="M286 0h28v320h-28z" fill="rgba(38,36,58,.06)"/>`;
  if (name === "hill") return `
    <rect width="600" height="320" fill="#FFE1B3"/><circle cx="470" cy="210" r="46" fill="var(--sun)" ${O}/>
    <path d="M-10 250c80-60 200-70 330-30s210 20 290-10v120H-10z" fill="var(--hill)" ${O}/>
    <path d="M-10 290c120-30 260-30 620 0v40H-10z" fill="var(--hill-2)" ${O}/>
    <g transform="translate(120 150) scale(.62)">${pip({ arm: true })}</g>
    <path d="M218 214C300 150 380 110 452 72" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="1 0"/>
    <g transform="translate(470 66) rotate(18) scale(.5)">${kite()}</g>
    ${fold}`;
  if (name === "wind") return `
    <rect width="600" height="320" fill="var(--night)"/>${star(60, 50)}${star(160, 34, 5)}${star(250, 80, 6)}${star(380, 40, 5)}${star(540, 120, 7)}
    <path d="M30 150c40-20 80 20 120 0s70-30 100 0M330 220c40-20 80 20 120 0s70-30 100 0M60 250c30-12 60 12 90 0" fill="none" stroke="var(--sky)" stroke-width="3" stroke-linecap="round"/>
    <path d="M-10 300c120-24 260-24 620 0v30H-10z" fill="var(--hill-2)" ${O}/>
    <g transform="translate(470 80) rotate(-12) scale(.55)">${kite()}</g>
    <path d="M462 118C420 160 380 180 340 200" fill="none" stroke="var(--star)" stroke-width="2"/>
    <g transform="translate(270 168) rotate(-14) scale(.5)">${pip({ arm: true })}</g>
    ${fold}`;
  if (name === "harbour") return `
    <rect width="600" height="320" fill="var(--night)"/>${star(40, 40, 5)}${star(200, 60)}${star(420, 30, 5)}${star(560, 70, 6)}
    <circle cx="520" cy="60" r="26" fill="var(--star)" ${O}/>
    <rect x="0" y="246" width="600" height="80" fill="var(--sea)" ${O}/>
    <path d="M30 250v-70l30-26 30 26v70zM100 250v-90h60v90zM400 250v-60l40-30 40 30v60z" fill="#E9DCC3" ${O}/>
    <rect x="44" y="196" width="14" height="16" fill="var(--sun)" ${O} stroke-width="2"/><rect x="120" y="180" width="14" height="16" fill="var(--sun)" ${O} stroke-width="2"/><rect x="430" y="206" width="16" height="16" fill="var(--sun)" ${O} stroke-width="2"/>
    <rect x="452" y="136" width="20" height="34" fill="#C7895B" ${O}/>
    <g transform="translate(446 82) scale(.32)">${owl()}</g>
    <path d="M200 270h70l-10 16h-50zM234 270v-40l26 34z" fill="var(--page)" ${O}/>
    <path d="M300 280h60l-8 14h-44z" fill="var(--kite)" ${O}/>
    <g transform="translate(250 70) rotate(10) scale(.42)">${kite()}</g>
    <g transform="translate(200 118) rotate(8) scale(.36)">${pip({ arm: true })}</g>
    <path d="M258 104L268 112" stroke="var(--line)" stroke-width="2"/>
    ${fold}`;
  return `
    <rect width="600" height="320" fill="#3B4472"/>
    <rect x="40" y="40" width="150" height="130" rx="8" fill="var(--night)" ${O}/>${star(80, 80, 6)}${star(150, 120, 5)}<circle cx="140" cy="76" r="14" fill="var(--star)" ${O} stroke-width="2"/>
    <path d="M115 40v130M40 105h150" stroke="var(--line)" stroke-width="3"/>
    <rect x="0" y="268" width="600" height="60" fill="#5B4A6E" ${O}/>
    <path d="M300 200h250v-40h20v120h-20v-20H300v20h-14v-90h14z" fill="#C7895B" ${O}/>
    <path d="M314 196h236v-26c-60-10-180-10-236 0z" fill="var(--page)" ${O}/>
    <path d="M330 196c40-40 140-40 200 0z" fill="var(--sky)" ${O}/>
    <g transform="translate(330 148) scale(.28)"><ellipse cx="100" cy="94" rx="52" ry="44" fill="var(--fur)" ${O}/><ellipse cx="62" cy="58" rx="30" ry="30" fill="var(--fur)" ${O}/><path d="M70 96q10 8 20 0M110 96q10 8 20 0" fill="none" ${O}/></g>
    <g transform="translate(220 196) rotate(-8) scale(.46)">${kite()}</g>
    ${fold}`;
}

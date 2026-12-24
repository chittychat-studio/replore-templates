/*
  engraving.js: every drawing on the site, made in code as SVG line engraving (original work, MIT licence).
  Strokes carry class "ln" so anime.js can draw them in; hatching is clipped to each shape the way an engraver
  cuts parallel lines to show shade. Colours come from CSS (currentColor and the --line / --ink roles).
*/
let uid = 0;
const id = (p) => `${p}${++uid}`;

/* Parallel hatch lines across a box, at an angle (degrees), spaced by gap. Returned as one path. */
export function hatch(x0, y0, x1, y1, gap = 5, angle = -35) {
  const t = Math.tan((angle * Math.PI) / 180);
  const w = x1 - x0, h = y1 - y0;
  let d = "";
  for (let s = -Math.abs(t * w) - h; s < h + Math.abs(t * w) + gap; s += gap) {
    const ya = y0 + s, yb = y0 + s + t * w;
    d += `M${x0} ${ya.toFixed(1)}L${x1} ${yb.toFixed(1)}`;
  }
  return d;
}

/* A hatched shadow inside a shape: clip to the shape and to the shadow side. */
function shade(shape, box, side, gap = 4.5, angle = -35, cls = "ln ln--hatch") {
  const c = id("c");
  const [x0, y0, x1, y1] = box;
  return `<clipPath id="${c}"><path d="${shape}"/></clipPath>
    <g clip-path="url(#${c})"><clipPath id="${c}s"><rect x="${side[0]}" y="${y0}" width="${side[1] - side[0]}" height="${y1 - y0}"/></clipPath>
    <path class="${cls}" clip-path="url(#${c}s)" d="${hatch(x0, y0, x1, y1, gap, angle)}"/></g>`;
}

/* Stipple: a field of dots in a crescent, seeded so it never changes between loads. */
function stipple(cx, cy, r, n, seed = 7, bias = 0.55) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * r;
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
    if ((x - cx) / r + (y - cy) / r * 0.3 < bias - 0.6 + rnd() * 0.4) continue; // keep the shadow side
    d += `M${x.toFixed(1)} ${y.toFixed(1)}h0.01`;
  }
  return `<path class="dots" d="${d}"/>`;
}

/* I. The hero flacon with a bulb atomiser, inside an oval cartouche. viewBox 0 0 340 500. */
export function atomiser() {
  const body = "M112 262C112 236 132 224 170 224C208 224 228 236 228 262L238 410C238 440 208 454 170 454C132 454 102 440 102 410Z";
  const shoulder = "M112 262C126 250 214 250 228 262";
  return `<svg viewBox="0 0 340 500" class="art art--atomiser" role="img" aria-labelledby="atomiser-t">
  <title id="atomiser-t">Engraving of a faceted glass flacon with a silk-covered bulb atomiser</title>
  <g class="cartouche">
    <ellipse class="ln" cx="170" cy="262" rx="160" ry="232"/>
    <ellipse class="ln ln--fine" cx="170" cy="262" rx="151" ry="223"/>
    ${Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2; return `<circle class="bead" cx="${(170 + Math.cos(a) * 155.5).toFixed(1)}" cy="${(262 + Math.sin(a) * 227.5).toFixed(1)}" r="1.4"/>`; }).join("")}
    <path class="ln ln--fine" d="M150 30Q170 14 190 30M158 34Q170 26 182 34M170 18V8M164 12H176"/>
    <path class="ln ln--fine" d="M150 494Q170 510 190 494"/>
  </g>
  <g class="floor"><path class="ln ln--hatch" d="${hatch(70, 452, 270, 468, 3.5, 0)}" clip-path="url(#floorclip)"/>
    <clipPath id="floorclip"><ellipse cx="170" cy="458" rx="92" ry="9"/></clipPath></g>
  <g class="flacon">
    <path class="ln" d="${body}"/>
    <path class="ln ln--fine" d="${shoulder}"/>
    <path class="ln ln--fine" d="M138 252C134 320 130 380 126 446M170 250V454M202 252C206 320 210 380 214 446"/>
    <path class="ln ln--fine" d="M110 320C150 330 190 330 232 320"/>
    ${shade(body, [96, 220, 244, 458], [196, 244], 4.2)}
    <path class="ln ln--fine liquid" d="M108 334C150 344 190 344 233 334"/>
    <path class="ln ln--fine" d="M118 276C120 300 118 330 114 360" />
    <rect class="ln" x="136" y="352" width="68" height="54"/>
    <rect class="ln ln--fine" x="140" y="356" width="60" height="46"/>
    <text class="etch etch--small" x="170" y="373" text-anchor="middle">P &amp; T</text>
    <text class="etch" x="170" y="392" text-anchor="middle">No. II</text>
    <path class="ln" d="M154 224V196H186V224"/>
    <path class="ln ln--fine" d="M158 224V200M182 224V200"/>
    <path class="ln" d="M146 196H194V184H146Z"/>
    <path class="ln ln--fine" d="M146 190H194"/>
    <path class="ln" d="M154 184C154 168 160 160 170 160C180 160 186 168 186 184"/>
    <path class="ln ln--fine" d="M160 172H180"/>
    <path class="ln nozzle" d="M154 170H134V176H154"/>
  </g>
  <g class="tube"><path class="ln" d="M186 174C228 168 262 186 268 236C270 256 268 268 268 280"/>
    <path class="ln ln--fine" d="M186 179C224 174 256 190 262 236C264 256 262 268 262 280"/></g>
  <g class="bulb" data-bulb>
    <path class="ln" d="M256 282H274V292H256Z"/>
    <path class="ln bulb__skin" d="M265 292C240 292 232 322 236 344C240 368 252 380 265 380C278 380 290 368 294 344C298 322 290 292 265 292Z"/>
    <path class="ln ln--fine" d="M244 304C256 312 274 312 286 304M238 324C254 334 276 334 292 324M238 346C254 356 276 356 292 346M246 366C256 372 274 372 284 366"/>
    <path class="ln ln--fine" d="M250 298C246 330 250 360 258 378M265 292V380M280 298C284 330 280 360 272 378"/>
    ${shade("M265 292C240 292 232 322 236 344C240 368 252 380 265 380C278 380 290 368 294 344C298 322 290 292 265 292Z", [230, 288, 300, 384], [276, 300], 3.6)}
    <path class="ln" d="M265 380V392M258 392H272L276 398H254Z"/>
    <path class="ln ln--fine tassel" d="M256 398L250 440M260 398L257 444M265 398V446M270 398L273 444M274 398L280 440M248 440H282"/>
  </g>
  <g class="mist" data-mist aria-hidden="true"></g>
</svg>`;
}

/* The three scent bottles on the shelf. viewBox 0 0 200 300. */
export function bottle(kind) {
  if (kind === "tall") {
    const b = "M60 110L70 96H130L140 110V270H60Z";
    return svg(`<path class="ln" d="${b}"/>${shade(b, [56, 92, 144, 274], [112, 144])}
      <path class="ln ln--fine" d="M70 110V270M130 110V270M60 128H140"/>
      <rect class="ln" x="74" y="168" width="52" height="60"/><rect class="ln ln--fine" x="78" y="172" width="44" height="52"/>
      <text class="etch" x="100" y="204" text-anchor="middle">I</text>
      <path class="ln" d="M88 96V80H112V96M84 80H116V72H84Z"/><circle class="ln" cx="100" cy="54" r="18"/>
      ${shade("M100 36A18 18 0 1 1 99.9 36Z", [80, 34, 120, 74], [102, 120], 3.2)}<path class="ln ln--fine" d="M82 54H118"/>
      <path class="ln ln--hatch" d="${hatch(50, 272, 150, 280, 3, 0)}"/>`, "Tall faceted bottle with a ball stopper");
  }
  if (kind === "globe") {
    const b = "M100 120C140 120 160 156 160 196C160 240 134 272 100 272C66 272 40 240 40 196C40 156 60 120 100 120Z";
    return svg(`<path class="ln" d="${b}"/>${shade(b, [36, 116, 164, 276], [114, 164])}
      <path class="ln ln--fine" d="M48 170C80 182 120 182 152 170M42 210C80 224 120 224 158 210"/>
      <ellipse class="ln" cx="100" cy="204" rx="30" ry="22"/><ellipse class="ln ln--fine" cx="100" cy="204" rx="25" ry="17"/>
      <text class="etch" x="100" y="210" text-anchor="middle">II</text>
      <path class="ln" d="M88 122V98H112V122M82 98H118V90H82Z"/>
      <path class="ln" d="M100 30L118 58L100 90L82 58Z"/><path class="ln ln--fine" d="M100 30V90M82 58H118M91 44L109 44M91 74H109"/>
      ${shade("M100 30L118 58L100 90L82 58Z", [80, 28, 120, 92], [100, 120], 3)}
      <path class="ln ln--hatch" d="${hatch(50, 272, 150, 280, 3, 0)}"/>`, "Round flask with a tall faceted stopper");
  }
  const b = "M44 176L72 146H128L156 176V262L128 272H72L44 262Z";
  return svg(`<path class="ln" d="${b}"/>${shade(b, [40, 142, 160, 276], [118, 160])}
    <path class="ln ln--fine" d="M72 146V272M128 146V272M44 176H156"/>
    <rect class="ln" x="80" y="196" width="40" height="46"/><text class="etch" x="100" y="226" text-anchor="middle">III</text>
    <path class="ln" d="M88 146V124H112V146M76 124H124V112H76Z"/>
    <path class="ln" d="M76 112L84 92H116L124 112M84 92L92 80H108L116 92"/><path class="ln ln--fine" d="M100 80V112M90 92V112M110 92V112"/>
    <path class="ln ln--hatch" d="${hatch(40, 272, 160, 280, 3, 0)}"/>`, "Low hexagonal bottle with a crown stopper");
}
function svg(inner, title) {
  return `<svg viewBox="0 0 200 300" class="art art--bottle" role="img" aria-label="Engraving: ${title}">${inner}</svg>`;
}

/* Botanicals for the pyramid. viewBox 0 0 260 260. */
export function botanical(kind) {
  if (kind === "bergamot") {
    const fruit = "M150 92A52 52 0 1 1 149.9 92Z";
    return `<svg viewBox="0 0 260 260" class="art art--botanical" role="img" aria-label="Engraving of a bergamot branch with a whole fruit and a cut half">
      <path class="ln" d="M14 40C60 52 92 70 118 96M60 52C54 30 62 16 78 8M60 52C70 34 92 26 112 30"/>
      <path class="ln" d="M78 8C104 14 116 34 112 30C96 44 74 44 60 52C66 30 70 16 78 8Z"/>
      <path class="ln ln--fine" d="M64 46C78 34 92 24 104 20M74 40L80 28M86 34L94 24M96 30L104 22"/>
      <path class="ln" d="M30 44C22 70 30 96 52 108C58 84 50 62 30 44Z"/><path class="ln ln--fine" d="M32 50C38 70 44 88 50 104M36 66L44 64M40 80L48 78M44 92L50 90"/>
      <path class="ln" d="${fruit}"/>${shade(fruit, [96, 90, 204, 198], [164, 204], 4, -30)}
      ${stipple(150, 144, 50, 340, 11)}
      <path class="ln ln--fine" d="M140 94C146 88 154 88 160 94"/>
      <circle class="ln" cx="66" cy="196" r="44"/><circle class="ln ln--fine" cx="66" cy="196" r="38"/>
      <path class="ln ln--fine" d="${Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return `M66 196L${(66 + Math.cos(a) * 36).toFixed(1)} ${(196 + Math.sin(a) * 36).toFixed(1)}`; }).join("")}"/>
      <circle class="ln ln--fine" cx="66" cy="196" r="5"/>
      <path class="ln ln--hatch" d="${hatch(20, 236, 210, 246, 3, 0)}"/>
    </svg>`;
  }
  if (kind === "rose") {
    return `<svg viewBox="0 0 260 260" class="art art--botanical" role="img" aria-label="Engraving of a damask rose on a thorned stem">
      <path class="ln" d="M130 40C100 40 80 62 82 88C84 116 106 132 130 132C154 132 176 116 178 88C180 62 160 40 130 40Z"/>
      <path class="ln" d="M130 58C112 58 102 72 104 88C106 104 118 112 130 112C142 112 154 104 156 88C158 72 148 58 130 58Z"/>
      <path class="ln ln--fine" d="M130 72C120 72 116 80 118 88C120 96 126 98 132 96C138 94 142 88 140 82C138 76 134 74 130 76C126 78 126 84 130 86"/>
      <path class="ln ln--fine" d="M82 88C70 76 72 58 86 50M178 88C190 76 188 58 174 50M104 126C92 136 92 150 100 156M156 126C168 136 168 150 160 156"/>
      ${shade("M130 40C100 40 80 62 82 88C84 116 106 132 130 132C154 132 176 116 178 88C180 62 160 40 130 40Z", [78, 36, 182, 136], [146, 182], 3.6, -30)}
      <path class="ln" d="M130 132C128 170 126 210 124 250"/>
      <path class="ln ln--fine" d="M128 160L120 154M127 186L135 180M125 214L117 208"/>
      <path class="ln" d="M127 176C100 160 70 166 56 186C84 198 110 192 127 176Z"/>
      <path class="ln ln--fine" d="M124 178C100 178 78 182 62 186M110 178L104 170M96 180L88 172M82 182L76 176"/>
      <path class="ln" d="M126 206C152 188 186 192 200 210C172 224 146 220 126 206Z"/>
      <path class="ln ln--fine" d="M128 206C152 206 176 208 194 210M144 206L150 198M160 207L168 200M176 208L182 202"/>
      <path class="ln ln--hatch" d="${hatch(70, 248, 190, 256, 3, 0)}"/>
    </svg>`;
  }
  const log = "M60 120C60 96 94 80 130 80C166 80 200 96 200 120V200C200 224 166 240 130 240C94 240 60 224 60 200Z";
  return `<svg viewBox="0 0 260 260" class="art art--botanical" role="img" aria-label="Engraving of a sandalwood log end with growth rings and a leafy twig">
    <path class="ln" d="${log}"/>
    <ellipse class="ln" cx="130" cy="120" rx="70" ry="40"/>
    ${[56, 46, 36, 26, 17, 9].map((r, i) => `<ellipse class="ln ln--fine" cx="${130 + (i % 2 ? 2 : -2)}" cy="${120 + i * 0.6}" rx="${r}" ry="${(r * 0.56).toFixed(1)}"/>`).join("")}
    <path class="ln ln--fine" d="M130 120L174 100M130 120L92 140"/>
    ${shade(log, [56, 120, 204, 244], [150, 204], 4, -20)}
    <path class="ln ln--fine" d="M74 150V214M92 158V226M112 160V234M150 160V234M170 158V228M188 150V216"/>
    <path class="ln" d="M180 70C200 50 222 40 246 36"/>
    <path class="ln" d="M206 50C200 34 206 22 220 16C224 30 218 44 206 50Z"/><path class="ln" d="M222 42C236 32 250 34 256 42C246 52 232 52 222 42Z"/>
    <path class="ln" d="M194 60C178 52 164 56 158 66C172 74 186 70 194 60Z"/>
    <path class="ln ln--fine" d="M208 48L218 20M224 42L254 42M192 60L162 66"/>
    <path class="ln ln--hatch" d="${hatch(40, 242, 220, 250, 3, 0)}"/>
  </svg>`;
}

/* A sample vial for the discovery case. viewBox 0 0 60 170. Fill colour from --ink-n. */
export function vial(n) {
  const c = id("v");
  return `<svg viewBox="0 0 60 170" class="art art--vial" aria-hidden="true">
    <clipPath id="${c}"><path d="M16 46H44V148C44 158 38 164 30 164C22 164 16 158 16 148Z"/></clipPath>
    <rect class="vial__fill" clip-path="url(#${c})" x="10" y="78" width="40" height="92"/>
    <path class="ln" d="M16 46H44V148C44 158 38 164 30 164C22 164 16 158 16 148Z"/>
    <path class="ln ln--fine" d="M20 50V146"/>
    <path class="ln" d="M18 46V22H42V46"/><path class="ln ln--fine" d="M18 30H42M18 38H42"/>
    <rect class="ln vial__label" x="16" y="96" width="28" height="26"/>
    <text class="etch etch--vial" x="30" y="114" text-anchor="middle">${n}</text>
  </svg>`;
}

/* Corner piece (top left; rotate for the others). viewBox 0 0 60 60. */
export function corner() {
  return `<svg viewBox="0 0 60 60" aria-hidden="true"><path class="ln" d="M2 58V2H58"/><path class="ln ln--fine" d="M8 58V8H58"/>
    <path class="ln ln--fine" d="M8 30C18 30 22 26 22 18C22 12 18 8 12 10C8 12 8 18 12 20M30 8C30 18 26 22 18 22"/><circle class="bead" cx="14" cy="14" r="1.6"/></svg>`;
}

/* Double rule with a centre fleuron. viewBox 0 0 400 24. */
export function rule() {
  return `<svg viewBox="0 0 400 24" class="rule" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
    <path class="ln ln--fine" d="M8 10H176M8 14H176M224 10H392M224 14H392"/>
    <path class="ln" d="M200 2C206 8 206 16 200 22C194 16 194 8 200 2Z"/>
    <path class="ln ln--fine" d="M186 12C190 6 196 8 196 12C196 16 190 18 186 12ZM214 12C210 6 204 8 204 12C204 16 210 18 214 12Z"/>
    <circle class="bead" cx="180" cy="12" r="1.5"/><circle class="bead" cx="220" cy="12" r="1.5"/></svg>`;
}

/* A small dial for the pyramid: the hours a scent lasts. viewBox 0 0 120 120. */
export function dial() {
  const ticks = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 - Math.PI / 2; const r1 = i % 3 ? 48 : 44; return `M${(60 + Math.cos(a) * r1).toFixed(1)} ${(60 + Math.sin(a) * r1).toFixed(1)}L${(60 + Math.cos(a) * 52).toFixed(1)} ${(60 + Math.sin(a) * 52).toFixed(1)}`; }).join("");
  return `<svg viewBox="0 0 120 120" class="dial" aria-hidden="true"><circle class="ln" cx="60" cy="60" r="56"/><circle class="ln ln--fine" cx="60" cy="60" r="52"/>
    <path class="ln ln--fine" d="${ticks}"/><g class="dial__hand"><path class="ln" d="M60 64V18"/><circle class="bead" cx="60" cy="60" r="3"/></g></svg>`;
}

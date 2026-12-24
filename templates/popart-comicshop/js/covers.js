/*
  covers.js: draws a comic cover as inline SVG from a series in content.js (title, issue, colours, motif).
  Flat shapes, a Ben-Day dot field, a thick ink border, a masthead box and an issue circle. Every cover is
  our own drawing; no real characters or publishers.
  Original work for Cardzo. MIT licence.
*/
const COL = { red: "#E23B2E", mustard: "#F4B41A", teal: "#12898A", pink: "#F6A3B5", ink: "#15131A", paper: "#F3EAD3" };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const MOTIF = {
  moth: (f, k) => `<g stroke="${k}" stroke-width="5" stroke-linejoin="round"><path d="M100 150 C60 95 18 92 26 140 C32 176 70 178 100 160 Z" fill="${f}"/><path d="M100 150 C140 95 182 92 174 140 C168 176 130 178 100 160 Z" fill="${f}"/><path d="M100 162 C76 175 52 205 66 222 C80 236 96 205 100 176 Z" fill="${f}"/><path d="M100 162 C124 175 148 205 134 222 C120 236 104 205 100 176 Z" fill="${f}"/><ellipse cx="100" cy="168" rx="9" ry="38" fill="${k}"/><path d="M96 132 Q84 108 72 104 M104 132 Q116 108 128 104" fill="none"/></g><circle cx="55" cy="135" r="11" fill="${k}"/><circle cx="145" cy="135" r="11" fill="${k}"/>`,
  rocket: (f, k) => `<g stroke="${k}" stroke-width="5" stroke-linejoin="round"><path d="M100 70 C130 100 136 160 128 215 L72 215 C64 160 70 100 100 70 Z" fill="${f}"/><path d="M72 180 L48 225 L74 215 Z M128 180 L152 225 L126 215 Z" fill="${f}"/><circle cx="100" cy="140" r="17" fill="#F3EAD3"/><path d="M82 215 L90 250 L100 232 L110 250 L118 215" fill="#F4B41A"/></g>`,
  wave: (f, k) => `<g stroke="${k}" stroke-width="5" stroke-linejoin="round"><path d="M10 230 C40 140 110 110 150 130 C120 132 104 160 118 178 C134 196 170 182 190 160 L190 260 L10 260 Z" fill="${f}"/><path d="M40 252 C70 236 100 248 130 236 C150 228 170 236 190 230" fill="none"/></g><circle cx="150" cy="92" r="20" fill="#F3EAD3" stroke="${k}" stroke-width="5"/>`,
  bolt: (f, k) => `<path d="M118 62 L64 162 L98 162 L80 246 L140 132 L104 132 Z" fill="${f}" stroke="${k}" stroke-width="6" stroke-linejoin="round"/>`,
  planet: (f, k) => `<g stroke="${k}" stroke-width="5"><circle cx="100" cy="158" r="52" fill="${f}"/><ellipse cx="100" cy="162" rx="92" ry="22" fill="none" transform="rotate(-14 100 162)"/><path d="M60 140 a40 40 0 0 1 30 -28" fill="none"/></g><circle cx="40" cy="92" r="6" fill="${k}"/><circle cx="160" cy="236" r="5" fill="${k}"/>`,
  cat: (f, k) => `<g stroke="${k}" stroke-width="5" stroke-linejoin="round"><path d="M46 230 L46 120 L72 150 C88 142 112 142 128 150 L154 120 L154 230 Z" fill="${f}"/><path d="M76 184 l14 6 M124 184 l-14 6" /><path d="M92 205 q8 8 16 0" fill="none"/></g><ellipse cx="78" cy="180" rx="8" ry="10" fill="${k}"/><ellipse cx="122" cy="180" rx="8" ry="10" fill="${k}"/>`,
  robot: (f, k) => `<g stroke="${k}" stroke-width="5" stroke-linejoin="round"><rect x="52" y="110" width="96" height="86" rx="8" fill="${f}"/><path d="M100 110 V84" /><rect x="66" y="196" width="68" height="44" fill="${f}"/></g><circle cx="100" cy="80" r="9" fill="#E23B2E" stroke="${k}" stroke-width="4"/><circle cx="80" cy="148" r="11" fill="#F3EAD3" stroke="${k}" stroke-width="4"/><circle cx="120" cy="148" r="11" fill="#F3EAD3" stroke="${k}" stroke-width="4"/><path d="M78 176 h44" stroke="${k}" stroke-width="5"/>`,
  eye: (f, k) => `<g stroke="${k}" stroke-width="5" stroke-linejoin="round"><path d="M20 160 C60 100 140 100 180 160 C140 220 60 220 20 160 Z" fill="#F3EAD3"/><circle cx="100" cy="160" r="34" fill="${f}"/></g><circle cx="100" cy="160" r="14" fill="${k}"/><circle cx="108" cy="150" r="5" fill="#F3EAD3"/>`,
};

export function cover(s, { size = "md", id = "" } = {}) {
  const bg = COL[s.bg] || COL.teal, fg = COL[s.fg] || COL.mustard, k = COL.ink;
  const dark = s.bg === "ink";
  const dot = dark ? "#3A3542" : "rgba(21,19,26,0.16)";
  const pid = `d${id || s.id}${size}`;
  const titleCol = dark ? COL.paper : COL.ink;
  const words = s.title.toUpperCase().split(" ");
  const lines = [];
  words.forEach((w) => { const l = lines[lines.length - 1]; if (l && (l + " " + w).length <= 11) lines[lines.length - 1] = l + " " + w; else lines.push(w); });
  const fs = lines.length > 2 ? 18 : 24;
  return `<svg class="cover cover--${size}" viewBox="0 0 200 300" role="img" aria-label="Cover of ${esc(s.title)} issue ${s.issue}, a drawing of a ${esc(s.motif)}">
    <defs><pattern id="${pid}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx="4.5" cy="4.5" r="2.1" fill="${dot}"/></pattern></defs>
    <rect x="2" y="2" width="196" height="296" fill="${bg}"/>
    <rect x="2" y="2" width="196" height="296" fill="url(#${pid})"/>
    <g>${(MOTIF[s.motif] || MOTIF.bolt)(fg, k)}</g>
    <rect x="10" y="10" width="180" height="${18 + lines.length * (fs + 2)}" fill="${dark ? COL.red : COL.paper}" stroke="${k}" stroke-width="4"/>
    ${lines.map((l, i) => `<text x="18" y="${32 + i * (fs + 2)}"${l.length * fs * 0.66 > 162 ? ' textLength="162" lengthAdjust="spacingAndGlyphs"' : ""} font-family="Schibsted Grotesk, Arial Black, sans-serif" font-weight="900" font-size="${fs}" letter-spacing="-0.5" fill="${dark ? COL.paper : titleCol}">${esc(l)}</text>`).join("")}
    <circle cx="168" cy="268" r="20" fill="${COL.mustard}" stroke="${k}" stroke-width="4"/>
    <text x="168" y="274" text-anchor="middle" font-family="Schibsted Grotesk, Arial Black, sans-serif" font-weight="900" font-size="16" fill="${k}">${s.issue}</text>
    <text x="12" y="290" font-family="Geologica, sans-serif" font-weight="700" font-size="9" fill="${dark ? COL.paper : k}" letter-spacing="1">SAMPLE COVER</text>
    <rect x="2" y="2" width="196" height="296" fill="none" stroke="${k}" stroke-width="5"/>
  </svg>`;
}

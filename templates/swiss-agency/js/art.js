/*
  art.js: the studio's sample work, drawn in code as inline SVG (posters, covers, a specimen, a mark).
  Every piece is 600 x 800 and is cropped to its tile with preserveAspectRatio "slice", so keep the
  important parts away from the edges when you draw your own. Colours are fixed (they are artworks),
  so they read the same in light and dark themes.
  Original work for Cardzo. MIT licence.
*/
const Y = "#FFD000", K = "#111111", P = "#F3F2EE", G = "#8C8B85";
const F = `font-family="Host Grotesk, Helvetica Neue, Arial, sans-serif"`;
const open = (bg, label) => `<svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}"><rect width="600" height="800" fill="${bg}"/>`;

const ART = {
  season() {
    let s = open(Y, "Poster: the word sinfonie set six times, stepping right, on yellow with a black circle.");
    s += `<circle cx="468" cy="150" r="104" fill="${K}"/>`;
    for (let i = 0; i < 6; i++) s += `<text x="${26 + i * 26}" y="${318 + i * 82}" ${F} font-size="104" font-weight="800" letter-spacing="-5" fill="${K}">sinfonie</text>`;
    s += `<g ${F} font-size="15" fill="${K}"><text x="28" y="56" font-weight="700">Rheinorchester Basel</text><text x="28" y="76">Season 26/27</text>`;
    s += `<text x="28" y="758" font-weight="700">14 concerts</text><text x="28" y="777">Stadtcasino, Basel</text><text x="572" y="777" text-anchor="end">Sample poster</text></g></svg>`;
    return s;
  },
  ferry() {
    let s = open(P, "Poster: a huge black numeral 4 beside a ferry timetable, with a yellow bar across the top.");
    s += `<rect width="600" height="30" fill="${Y}"/>`;
    s += `<text x="-28" y="780" ${F} font-size="700" font-weight="800" letter-spacing="-40" fill="${K}">4</text>`;
    s += `<g ${F} fill="${K}"><text x="340" y="96" font-size="30" font-weight="700" letter-spacing="-1">Rhine ferry 4</text><text x="340" y="122" font-size="15">Timetable 2027</text>`;
    const times = ["06:10", "06:40", "07:10", "07:30", "07:50", "08:20", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "16:00", "17:30", "19:00"];
    times.forEach((t, i) => {
      const y = 176 + i * 34;
      s += `<line x1="340" x2="572" y1="${y + 10}" y2="${y + 10}" stroke="${K}" stroke-width="1"/><text x="340" y="${y}" font-size="15" font-weight="${i % 4 === 0 ? 700 : 400}">${t}</text><text x="572" y="${y}" font-size="15" text-anchor="end">${i % 2 ? "Kleinbasel" : "Grossbasel"}</text>`;
    });
    s += `<text x="572" y="777" font-size="13" text-anchor="end">Sample timetable</text></g></svg>`;
    return s;
  },
  line() {
    let s = open(K, "Poster: a thick yellow diagonal line across black, the word Linie in white at the foot.");
    s += `<line x1="-60" y1="660" x2="660" y2="110" stroke="${Y}" stroke-width="74"/>`;
    s += `<text x="22" y="770" ${F} font-size="200" font-weight="700" letter-spacing="-12" fill="${P}">Linie</text>`;
    s += `<g ${F} font-size="15" fill="${P}"><text x="28" y="56" font-weight="700">Kunsthalle Nord</text><text x="28" y="76">12 March to 30 June</text><text x="572" y="56" text-anchor="end">Sample poster</text></g></svg>`;
    return s;
  },
  fair() {
    let s = open(P, "Poster: a grid of black and one yellow square above the number 27.");
    const on = new Set([0, 3, 5, 6, 9, 12, 15]);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const i = r * 4 + c, x = 28 + c * 140, y = 100 + r * 120;
      s += `<rect x="${x}" y="${y}" width="124" height="104" fill="${i === 10 ? Y : on.has(i) ? K : "none"}" stroke="${K}" stroke-width="1.5"/>`;
    }
    s += `<text x="584" y="782" ${F} font-size="300" font-weight="800" letter-spacing="-18" text-anchor="end" fill="${K}">27</text>`;
    s += `<g ${F} font-size="15" fill="${K}"><text x="28" y="56" font-weight="700">Book days Olten</text><text x="28" y="76">Three days, sixty publishers</text><text x="28" y="777">Sample poster</text></g></svg>`;
    return s;
  },
  programme() {
    let s = open(P, "Programme books: three yellow booklets, each with a black circle, fanned on paper.");
    [[-14, 70, 120], [-4, 190, 150], [8, 300, 180]].forEach(([r, x, y], i) => {
      s += `<g transform="translate(${x} ${y}) rotate(${r})"><rect width="250" height="340" fill="${Y}" stroke="${K}" stroke-width="1.5"/><circle cx="190" cy="62" r="40" fill="${K}"/>`;
      for (let k = 0; k < 4; k++) s += `<text x="${14 + k * 10}" y="${190 + k * 34}" ${F} font-size="38" font-weight="800" letter-spacing="-2" fill="${K}">sinfonie</text>`;
      s += `<text x="14" y="322" ${F} font-size="11" font-weight="700" fill="${K}">Concert ${String(i + 3).padStart(2, "0")}</text></g>`;
    });
    s += `<g ${F} fill="${K}"><text x="40" y="748" font-size="17" font-weight="700">Programme books</text><text x="560" y="748" font-size="13" text-anchor="end">Sample print</text></g></svg>`;
    return s;
  },
  pier() {
    let s = open(K, "Landing stage sign: a big white 4 on black, a yellow band with the destination.");
    s += `<text x="40" y="430" ${F} font-size="440" font-weight="800" letter-spacing="-20" fill="${P}">4</text>`;
    s += `<rect x="0" y="500" width="600" height="96" fill="${Y}"/><text x="40" y="566" ${F} font-size="48" font-weight="700" letter-spacing="-1.5" fill="${K}">Kleinbasel</text>`;
    s += `<g ${F} fill="${P}"><text x="40" y="650" font-size="22" font-weight="600">Every 20 minutes, 06:10 to 19:00</text><text x="40" y="700" font-size="15" fill="${G}">Landing stage sign, enamel, 1200 x 1600</text><text x="560" y="760" font-size="13" text-anchor="end" fill="${G}">Sample sign</text></g></svg>`;
    return s;
  },
  mark() {
    let s = open(P, "Identity: a black square cut by a yellow line, the name kunsthalle nord underneath.");
    s += `<rect x="120" y="150" width="360" height="360" fill="${K}"/><line x1="120" y1="510" x2="480" y2="150" stroke="${Y}" stroke-width="36"/>`;
    s += `<text x="120" y="580" ${F} font-size="38" font-weight="700" letter-spacing="-1.5" fill="${K}">kunsthalle</text><text x="120" y="622" ${F} font-size="38" font-weight="700" letter-spacing="-1.5" fill="${K}">nord</text>`;
    s += `<text x="480" y="622" ${F} font-size="13" text-anchor="end" fill="${G}">Sample mark</text></svg>`;
    return s;
  },
  books() {
    let s = open(P, "Book series: six spines of Edition Fluss in black, yellow, grey and paper, standing in a row.");
    const spines = [[K, P], [Y, K], [P, K], [K, Y], [G, P], [Y, K]];
    const titles = ["Ufer", "Strom", "Brücke", "Delta", "Quelle", "Mündung"];
    spines.forEach(([bg, fg], i) => {
      const x = 90 + i * 72, h = 470 + (i % 3) * 40, y = 690 - h;
      s += `<rect x="${x}" y="${y}" width="64" height="${h}" fill="${bg}" stroke="${K}" stroke-width="1.5"/>`;
      s += `<text transform="translate(${x + 40} ${y + 24}) rotate(90)" ${F} font-size="26" font-weight="700" letter-spacing="-0.5" fill="${fg}">${titles[i]}</text>`;
      s += `<text x="${x + 32}" y="${y + h - 16}" ${F} font-size="12" text-anchor="middle" fill="${fg}">${String(i + 1).padStart(2, "0")}</text>`;
    });
    s += `<line x1="40" y1="691" x2="560" y2="691" stroke="${K}" stroke-width="3"/>`;
    s += `<g ${F} fill="${K}"><text x="40" y="748" font-size="17" font-weight="700">Edition Fluss</text><text x="560" y="748" font-size="13" text-anchor="end">Sample covers</text></g></svg>`;
    return s;
  },
  specimen() {
    let s = open(K, "Type specimen: a huge Aa in white on black, with the alphabet and a yellow square.");
    s += `<text x="24" y="470" ${F} font-size="420" font-weight="700" letter-spacing="-26" fill="${P}">Aa</text>`;
    s += `<rect x="520" y="40" width="44" height="44" fill="${Y}"/>`;
    s += `<g ${F} fill="${P}"><text x="30" y="560" font-size="30" font-weight="400">abcdefghijklmnopqrstu</text><text x="30" y="600" font-size="30" font-weight="700">ABCDEFGHIJKLMNOP</text><text x="30" y="640" font-size="30" font-weight="800">0123456789</text>`;
    s += `<text x="30" y="60" font-size="15" font-weight="700">Kanal Grotesk</text><text x="30" y="80" font-size="15">Specimen, 48 pages</text><text x="30" y="770" font-size="13">Sample specimen</text></g></svg>`;
    return s;
  }
};

export function art(name) { return (ART[name] || ART.mark)(); }

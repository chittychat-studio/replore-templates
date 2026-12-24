/*
  records.js: the shop's stock, the sleeve art and the tracklists. Edit here; both index.html
  (new in the crates, now spinning) and crates.html (the full crates) read from this file.
  Every record, artist and price is sample content: invented, not real releases.

  Sleeve art is drawn in SVG from `art`: a pattern name and three colours (ground, a, b).
  Patterns: sunburst, stripes, circles, hills, grid, waves, arch, dots.
*/
export const RECORDS = [
  { id: "velvet-hours", title: "Velvet Hours", artist: "The Marlowe Five", genre: "Soul", year: 1974, grade: "NM", price: 34, isNew: true,
    art: { p: "stripes", g: "#E8A93A", a: "#D9472B", b: "#1C1A17" }, label: "#D9472B",
    tracks: { A: [["Velvet Hours", "3:41"], ["Call It Even", "4:02"], ["Ferry Lights", "3:18"]], B: [["Side Street Prayer", "5:10"], ["Hold the Line, Lou", "3:55"], ["Last Bus Home", "4:27"]] } },
  { id: "blue-ferry", title: "Blue Ferry", artist: "Ida Kessler Trio", genre: "Jazz", year: 1968, grade: "VG+", price: 28, isNew: true,
    art: { p: "circles", g: "#1F5E5B", a: "#F1E6CF", b: "#E8A93A" }, label: "#1F5E5B",
    tracks: { A: [["Blue Ferry", "6:12"], ["Harbour at Four", "5:40"]], B: [["Low Tide Waltz", "7:05"], ["Kessler's Blues", "6:31"]] } },
  { id: "low-field", title: "Low Field Songs", artist: "Wren Abbott", genre: "Folk", year: 1971, grade: "VG+", price: 22, isNew: true,
    art: { p: "hills", g: "#F1E6CF", a: "#1F5E5B", b: "#D9472B" }, label: "#E8A93A",
    tracks: { A: [["Low Field", "3:02"], ["Hedge and Gate", "2:48"], ["The Miller's Daughter", "4:11"]], B: [["Barley Light", "3:36"], ["Wren's Lament", "3:59"], ["Going Over", "2:40"]] } },
  { id: "mirrorball", title: "Night Shift Mirrorball", artist: "Sola Vega", genre: "Disco", year: 1978, grade: "NM", price: 31, isNew: true,
    art: { p: "grid", g: "#1C1A17", a: "#E8A93A", b: "#D9472B" }, label: "#E8A93A",
    tracks: { A: [["Night Shift", "7:48"], ["Mirrorball", "6:20"]], B: [["Roller Queen", "6:55"], ["Till the Lights Come Up", "8:02"]] } },
  { id: "long-road", title: "Long Road Loop", artist: "Feldmesser", genre: "Kraut", year: 1975, grade: "VG", price: 26, isNew: true,
    art: { p: "waves", g: "#D9472B", a: "#F1E6CF", b: "#1F5E5B" }, label: "#F1E6CF",
    tracks: { A: [["Long Road Loop", "11:24"]], B: [["Feld I", "5:50"], ["Feld II", "6:14"]] } },
  { id: "sun-porch", title: "Sun Porch", artist: "Della & the Kites", genre: "Soul", year: 1976, grade: "VG+", price: 24,
    art: { p: "sunburst", g: "#1F5E5B", a: "#E8A93A", b: "#D9472B" }, label: "#E8A93A",
    tracks: { A: [["Sun Porch", "3:30"], ["Kite String", "3:12"], ["Sweet Water", "4:05"]], B: [["Morning Train", "3:48"], ["Della's Theme", "2:56"]] } },
  { id: "quiet-room", title: "The Quiet Room", artist: "Abel Nunes Quartet", genre: "Jazz", year: 1963, grade: "G", price: 12,
    art: { p: "arch", g: "#F1E6CF", a: "#1C1A17", b: "#1F5E5B" }, label: "#1C1A17",
    tracks: { A: [["The Quiet Room", "5:55"], ["Nunes Corner", "6:40"]], B: [["Dusk, Rua Nova", "7:12"], ["Coda", "4:01"]] } },
  { id: "salt-and-oak", title: "Salt and Oak", artist: "Hollis Grey", genre: "Folk", year: 1973, grade: "NM", price: 29,
    art: { p: "dots", g: "#E8A93A", a: "#1C1A17", b: "#F1E6CF" }, label: "#D9472B",
    tracks: { A: [["Salt and Oak", "3:44"], ["Boat Builder", "4:20"]], B: [["Grey Coast", "3:51"], ["Last Light on the Pier", "5:02"]] } },
  { id: "satin-steps", title: "Satin Steps", artist: "Lux Avenue", genre: "Disco", year: 1979, grade: "VG+", price: 19,
    art: { p: "stripes", g: "#1F5E5B", a: "#E8A93A", b: "#F1E6CF" }, label: "#D9472B",
    tracks: { A: [["Satin Steps", "6:44"], ["Avenue Glide", "5:30"]], B: [["Spin Me Slow", "6:10"], ["Lux", "7:20"]] } },
  { id: "motor-city-north", title: "Kreis", artist: "Ostwind", genre: "Kraut", year: 1972, grade: "VG+", price: 33,
    art: { p: "circles", g: "#D9472B", a: "#1C1A17", b: "#E8A93A" }, label: "#1F5E5B",
    tracks: { A: [["Kreis", "9:58"], ["Ostwind", "6:02"]], B: [["Wolken", "8:40"], ["Heimweg", "7:15"]] } },
  { id: "brass-mornings", title: "Brass Mornings", artist: "Orla Finch Band", genre: "Soul", year: 1977, grade: "VG", price: 15,
    art: { p: "hills", g: "#E8A93A", a: "#D9472B", b: "#1F5E5B" }, label: "#1F5E5B",
    tracks: { A: [["Brass Mornings", "3:59"], ["Finch Song", "3:20"]], B: [["Weekend Money", "4:02"], ["Slow Down Sunday", "4:48"]] } },
  { id: "tidal", title: "Tidal", artist: "Mirelle Sato", genre: "Jazz", year: 1970, grade: "NM", price: 38,
    art: { p: "waves", g: "#1C1A17", a: "#1F5E5B", b: "#E8A93A" }, label: "#F1E6CF",
    tracks: { A: [["Tidal", "8:20"], ["Kelp Forest", "6:45"]], B: [["Undertow", "9:02"], ["Moon Pull", "5:38"]] } },
];

export const GRADES = { NM: "Near Mint", "VG+": "Very Good Plus", VG: "Very Good", G: "Good" };

/** The sleeve art: a square SVG, drawn flat, from a pattern name and three colours. */
export function sleeve({ p, g, a, b }, title = "") {
  const s = (inner) => `<svg viewBox="0 0 200 200" role="img" aria-label="Sleeve art for ${title}" preserveAspectRatio="xMidYMid slice"><rect width="200" height="200" fill="${g}"/>${inner}</svg>`;
  switch (p) {
    case "sunburst": {
      let rays = "";
      for (let i = 0; i < 12; i++) {
        const a0 = (-90 + i * 15) * Math.PI / 180, a1 = (-90 + i * 15 + 7.5) * Math.PI / 180;
        rays += `<path d="M0 200 L${(Math.cos(a0) * 320).toFixed(1)} ${(200 + Math.sin(a0) * 320).toFixed(1)} L${(Math.cos(a1) * 320).toFixed(1)} ${(200 + Math.sin(a1) * 320).toFixed(1)}Z" fill="${i % 2 ? b : a}"/>`;
      }
      return s(rays + `<circle cx="0" cy="200" r="56" fill="${g}"/><circle cx="0" cy="200" r="40" fill="${a}"/>`);
    }
    case "stripes":
      return s([0, 1, 2, 3, 4].map((i) => `<rect x="-40" y="${70 + i * 26}" width="300" height="14" fill="${i % 2 ? b : a}" transform="rotate(-24 100 100)"/>`).join(""));
    case "circles":
      return s([90, 70, 50, 30].map((r, i) => `<circle cx="120" cy="86" r="${r}" fill="${i % 2 ? a : b}"/>`).join("") + `<circle cx="120" cy="86" r="12" fill="${g}"/>`);
    case "hills":
      return s(`<circle cx="140" cy="62" r="30" fill="${b}"/><path d="M0 150 Q50 100 100 140 T200 120 V200 H0Z" fill="${a}"/><path d="M0 175 Q60 140 120 170 T200 160 V200 H0Z" fill="${b}"/>`);
    case "grid": {
      let c = "";
      for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) if ((x + y) % 2 === 0) c += `<rect x="${20 + x * 32}" y="${20 + y * 32}" width="28" height="28" rx="${(x * y) % 3 === 0 ? 14 : 3}" fill="${(x + y) % 4 ? a : b}"/>`;
      return s(c);
    }
    case "waves":
      return s([0, 1, 2, 3, 4, 5].map((i) => `<path d="M-10 ${40 + i * 26} q27 -18 55 0 t55 0 t55 0 t55 0" fill="none" stroke="${i % 2 ? b : a}" stroke-width="10"/>`).join(""));
    case "arch":
      return s(`<path d="M40 200 V100 a60 60 0 0 1 120 0 V200Z" fill="${a}"/><path d="M70 200 V110 a30 30 0 0 1 60 0 V200Z" fill="${b}"/><rect x="0" y="186" width="200" height="14" fill="${a}"/>`);
    case "dots": {
      let c = "";
      for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) c += `<circle cx="${22 + x * 31}" cy="${22 + y * 31}" r="${4 + ((x + y) % 4) * 3}" fill="${(x * 7 + y) % 5 ? a : b}"/>`;
      return s(c);
    }
    default:
      return s("");
  }
}

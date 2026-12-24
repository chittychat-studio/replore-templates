/*
  content.js: the projects on the level-select map. Edit here; index.html reads it. The quest
  log, side quests and contact copy live in index.html. Remy Calder, every project, client and
  company are sample content: invented.
*/
export const LEVELS = [
  { id: "1-1", name: "Tidepool", year: 2025, role: "Lead front-end",
    stack: ["TypeScript", "Canvas", "Web Workers"],
    text: "A level editor that runs in the browser for a four-person game studio. Painting tiles stays smooth on a school laptop because the heavy work happens off the main thread.",
    link: { href: "case.html", label: "Read the case study" } },
  { id: "1-2", name: "Railnote", year: 2024, role: "Solo build",
    stack: ["React", "IndexedDB", "Service Worker"],
    text: "Offline-first notes for train crews who lose signal in tunnels. Notes save on the phone and sync when the train comes out the other side.",
    link: { href: "#save", label: "Ask about this project" } },
  { id: "1-3", name: "Pocket Synth", year: 2023, role: "Side project",
    stack: ["Web Audio", "Svelte"],
    text: "An eight-step sequencer you can play on a phone with one thumb. Started as a weekend toy, now used in two music classrooms.",
    link: { href: "#side", label: "See the side quests" } },
  { id: "1-4", name: "Atlas Lite", year: 2022, role: "Senior engineer, Lumen Maps",
    stack: ["WebGL", "Rust", "WebAssembly"],
    text: "A vector map renderer for low-end Android phones. Tiles decode in WebAssembly and draw in WebGL, so the map pans without stutter on old hardware.",
    link: { href: "#quests", label: "See the quest log" } },
  { id: "1-5", name: "Bramble", year: 2020, role: "Game jam, 48 hours",
    stack: ["Lua", "A fantasy console"],
    text: "A tiny game about a hedge that grows where you walk. Made with two friends over one rainy weekend; it still runs in a browser tab.",
    link: { href: "#save", label: "Play it, ask for the link" } },
];

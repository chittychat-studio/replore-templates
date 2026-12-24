/*
  content.js: the records, lyrics, presets and plans the pages share. Edit them here.
  Every artist, album, track, lyric and price is SAMPLE content for the Driftline template; the music itself is
  generated live in the browser (js/synth.js), so there are no audio files to licence.
  Original work for Cardzo. MIT licence.
*/
window.DL = {
  app: "Driftline",
  albums: [
    {
      id: "copper-hours", title: "Copper Hours", artist: "Mara Velde", year: 2025, cover: "assets/img/copper-hours.webp",
      field: ["#D96319", "#95260D", "#EF963D"], tint: "#F2A35C",
      synth: { bpm: 84, root: 146.83, chord: [0, 3, 7, 10], wave: "triangle", cutoff: 1400 },
      tracks: [["Kiln Light", "3:42"], ["Brass Afternoon", "4:05"], ["Slow Pour", "2:58"], ["Patina", "5:11"], ["The Long Table", "3:36"], ["Ember Count", "4:22"], ["Copper Hours", "6:03"], ["Last Bus Home", "3:19"]],
      credits: "Written and produced by Mara Velde. Recorded in two rooms over one winter (sample)."
    },
    {
      id: "kelp-lantern", title: "Kelp Lantern", artist: "The Quiet Engines", year: 2024, cover: "assets/img/kelp-lantern.webp",
      field: ["#137767", "#90C3AA", "#2C8398"], tint: "#7FD8BE",
      synth: { bpm: 72, root: 164.81, chord: [0, 4, 7, 11], wave: "sine", cutoff: 1100 },
      tracks: [["Green Water", "4:12"], ["Lantern", "3:51"], ["Undertow", "5:02"], ["Salt Glass", "3:27"], ["Kelp", "4:44"], ["Harbour Bell", "2:49"], ["Shallows", "3:58"], ["Low Light", "5:30"]],
      credits: "The Quiet Engines are four friends and one borrowed organ (sample)."
    },
    {
      id: "blue-shift", title: "Blue Shift Sundays", artist: "Ilse Narro", year: 2026, cover: "assets/img/blue-shift.webp",
      field: ["#355974", "#1D2B37", "#819FB9"], tint: "#9DB8D2",
      synth: { bpm: 96, root: 130.81, chord: [0, 3, 7, 14], wave: "sawtooth", cutoff: 900 },
      tracks: [["Sunday Static", "3:33"], ["Rain on the Skylight", "4:18"], ["Blue Shift", "3:47"], ["Ferry Lights", "4:02"], ["Second Coffee", "2:41"], ["Nightbus", "5:14"], ["Quiet Street", "3:25"], ["Monday, Almost", "4:40"]],
      credits: "Ilse Narro plays every instrument on this record except the rain (sample)."
    },
    {
      id: "red-signal", title: "Red Signal", artist: "Hollow Pines", year: 2023, cover: "assets/img/red-signal.webp",
      field: ["#BF0404", "#620304", "#829DB4"], tint: "#F07A6E",
      synth: { bpm: 112, root: 110.0, chord: [0, 7, 12, 15], wave: "square", cutoff: 1200 },
      tracks: [["Red Signal", "3:12"], ["Crossing", "2:54"], ["Brake Lights", "3:40"], ["Hold the Line", "4:01"], ["Night Freight", "3:23"], ["Switchyard", "4:36"], ["Amber to Red", "2:47"], ["All Clear", "5:05"]],
      credits: "Hollow Pines recorded this live in one take per song (sample)."
    }
  ],
  shelf: [
    { title: "Copper Hours", artist: "Mara Velde", cover: "assets/img/copper-hours.webp", fmt: "FLAC 24/96" },
    { title: "Sunbreak", artist: "Odile Marsh", cover: "assets/img/sunbreak.webp", fmt: "ALAC 24/48" },
    { title: "Kelp Lantern", artist: "The Quiet Engines", cover: "assets/img/kelp-lantern.webp", fmt: "FLAC 16/44.1" },
    { title: "Harbour Lights", artist: "Tomas Reyl", cover: "assets/img/harbour-lights.webp", fmt: "FLAC 24/96" },
    { title: "Blue Shift Sundays", artist: "Ilse Narro", cover: "assets/img/blue-shift.webp", fmt: "WAV 24/48" },
    { title: "Fogline", artist: "Wren Abernathy", cover: "assets/img/fogline.webp", fmt: "FLAC 24/192" },
    { title: "Red Signal", artist: "Hollow Pines", cover: "assets/img/red-signal.webp", fmt: "ALAC 16/44.1" },
    { title: "Cobalt Drift", artist: "Sunday Lifeboat", cover: "assets/img/cobalt-drift.webp", fmt: "FLAC 24/96" }
  ],
  // original sample lyrics for "Kiln Light" (Copper Hours); the lyric panel walks through them as you scroll
  lyrics: [
    "The kiln was cooling when you came in",
    "Copper on your hands from the afternoon",
    "We left the radio on the window sill",
    "And let the static sing the harmony",
    "Every hour here is the colour of tea",
    "Every light we leave on finds the door",
    "If the bus is late we will walk it slow",
    "And keep the warm for the long way home"
  ],
  eq: {
    bands: [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000],
    presets: {
      Flat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      Warm: [3, 4, 3, 1, 0, -1, -1, -2, -3, -3],
      "Late night": [-2, -1, 0, 1, 1, 0, -1, -3, -5, -6],
      Vocal: [-3, -2, -1, 1, 3, 4, 3, 1, 0, -1]
    }
  },
  plans: { plus: 3, currency: "EUR" }
};

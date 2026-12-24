/*
  content.js: Linewise's words and sample data in one place. Linewise is an invented sample journaling app; every
  entry, prompt, price and date here is sample content. Edit this file to make the site yours.
*/
export const APP = {
  name: "Linewise",
  line: "One line a day.",
  email: "hello@linewise.example",
  currency: "£",
};

/* The line being written in the hero phone, and the doodle beside it. */
export const HERO_ENTRY = { line: "rain all morning, then the bakery had the good rye", mood: "calm" };

/* Moods: the colours of the year grid (flat inks). */
export const MOODS = [
  { id: "bright", label: "bright", ink: "#FFB38A" },
  { id: "calm", label: "calm", ink: "#7FB7A8" },
  { id: "flat", label: "flat", ink: "#B9BEC6" },
  { id: "heavy", label: "heavy", ink: "#5D6B84" },
];

/* Three highlighted days in the year grid (day of year, 1 based) and their lines. */
export const HIGHLIGHTS = [
  { day: 37, mood: "bright", line: "first snow. walked to work the long way" },
  { day: 162, mood: "heavy", line: "hospital again. Dad ate all the grapes" },
  { day: 288, mood: "calm", line: "finished the jumper. one sleeve is longer" },
];

/* What's inside: annotations round the app screen. side: l or r; y: 0..1 down the screen. */
export const FEATURES = [
  { side: "l", y: 0.12, title: "a gentle prompt", text: "One question when you open it, never a streak or a guilt trip." },
  { side: "l", y: 0.48, title: "photo of the day", text: "One picture, kept small beside the line." },
  { side: "l", y: 0.82, title: "a mood, one tap", text: "Four inks, no faces, no scores." },
  { side: "r", y: 0.28, title: "search your years", text: "Every line you have written, found in a word." },
  { side: "r", y: 0.7, title: "a lock on the cover", text: "Face or fingerprint. Your lines stay on your phone." },
];

/* Prompt cards (the shuffle deck). */
export const PROMPTS = [
  { k: "evening", q: "What made you laugh today?", hint: "even a little" },
  { k: "small things", q: "What did you eat that was good?", hint: "and who made it" },
  { k: "people", q: "Who did you think about today?", hint: "you don't have to tell them" },
  { k: "outside", q: "What was the weather doing?", hint: "the sky counts as a line" },
  { k: "hard days", q: "What got you through this afternoon?", hint: "tea counts" },
];

/* The full prompt library for prompts.html. */
export const LIBRARY = [
  { theme: "small things", q: "What did you eat that was good?" },
  { theme: "small things", q: "What did you fix, find or finish?" },
  { theme: "small things", q: "What sound did you notice?" },
  { theme: "people", q: "Who did you think about today?" },
  { theme: "people", q: "What did someone say that stuck?" },
  { theme: "people", q: "Who would you have liked to see?" },
  { theme: "outside", q: "What was the weather doing?" },
  { theme: "outside", q: "Where did you walk?" },
  { theme: "outside", q: "What was growing, or falling?" },
  { theme: "hard days", q: "What got you through this afternoon?" },
  { theme: "hard days", q: "What can wait until tomorrow?" },
  { theme: "hard days", q: "What was one thing that went right?" },
  { theme: "evening", q: "What made you laugh today?" },
  { theme: "evening", q: "What are you looking forward to?" },
  { theme: "evening", q: "What would you tell this morning's you?" },
];

/* Private by default: what we do, and what we never do (struck through). */
export const PRIVATE = [
  { never: false, text: "Your lines stay on your phone, encrypted, unless you turn on backup." },
  { never: false, text: "Backup is end-to-end encrypted; we cannot read it." },
  { never: true, text: "Selling your data" },
  { never: true, text: "Ads" },
  { never: true, text: "Streaks that make you feel bad" },
  { never: false, text: "Export everything as plain text, any time." },
];

/* Pricing (sample). Yearly is billed once. */
export const PLANS = [
  { id: "free", name: "Free", monthly: 0, yearly: 0, note: "for good", items: ["One line a day, forever", "Mood and one photo", "Search the last 30 days"] },
  { id: "keeper", name: "Keeper", monthly: 3, yearly: 24, note: "free for the first year", items: ["Everything in Free", "Search every year", "Encrypted backup", "Print a year as a small book"] },
];

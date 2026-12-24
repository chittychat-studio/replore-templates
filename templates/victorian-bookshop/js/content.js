/*
  content.js: the new shelf and the catalogue. Edit here; index.html and catalogue.html read it.
  Every title, author, edition and price is sample content: invented, not real books.
  cloth: the spine colour; h: the spine height in the shelf (relative, 0.78 to 1).
*/
export const BOOKS = [
  { id: "lamplighter", title: "The Lamplighter's Daughter", author: "Harriet Vane-Ellis", year: 1888, subject: "Fiction", kind: "Used", grade: "Very good, light foxing", price: 18, cloth: "#7A1F2B", h: 0.94 },
  { id: "marsh-notes", title: "Notes from the Salt Marsh", author: "Edwin Pell", year: 1902, subject: "Natural History", kind: "Antiquarian", grade: "Good, rebacked spine", price: 64, cloth: "#1E3A33", h: 0.86 },
  { id: "ivy-and-stone", title: "Ivy and Stone", author: "M. A. Thornbury", year: 2024, subject: "Poetry", kind: "New", grade: "New", price: 14, cloth: "#22304A", h: 0.78 },
  { id: "northern-line", title: "The Northern Line", author: "Clement Hask", year: 1911, subject: "Travel", kind: "Antiquarian", grade: "Very good, gilt bright", price: 88, cloth: "#5B3A1E", h: 1 },
  { id: "small-hours", title: "The Small Hours", author: "Ada Linwood", year: 2025, subject: "Fiction", kind: "New", grade: "New", price: 16, cloth: "#A8834A", h: 0.82 },
  { id: "foxglove", title: "A Year of Foxgloves", author: "Rosalind Kerr", year: 1934, subject: "Natural History", kind: "Used", grade: "Good, inscription on flyleaf", price: 22, cloth: "#4A5A3A", h: 0.9 },
  { id: "tin-soldier", title: "The Tin Soldier Who Stayed", author: "Pip Arden", year: 1952, subject: "Children's", kind: "Used", grade: "Very good, dust jacket", price: 26, cloth: "#8C2F2F", h: 0.8 },
  { id: "evening-psalms", title: "Evening Songs", author: "Thomas Wren", year: 1879, subject: "Poetry", kind: "Antiquarian", grade: "Fair, all edges gilt", price: 45, cloth: "#2A2622", h: 0.84 },
  { id: "harbour-lights", title: "Harbour Lights", author: "Grace Holloway", year: 2023, subject: "Fiction", kind: "New", grade: "New", price: 12, cloth: "#2F4F5A", h: 0.88 },
  { id: "alpine", title: "Letters from the High Passes", author: "Julian Marsh", year: 1898, subject: "Travel", kind: "Antiquarian", grade: "Very good, folding map present", price: 120, cloth: "#6B4A2A", h: 0.97 },
  { id: "moth", title: "The Moth Collector", author: "Imogen Fairley", year: 2025, subject: "Children's", kind: "New", grade: "New", price: 10, cloth: "#3B4A2E", h: 0.79 },
];

export const SUBJECTS = ["Fiction", "Natural History", "Poetry", "Travel", "Children's"];

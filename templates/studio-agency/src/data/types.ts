/*
  types.ts: the shape of everything in content.ts. You only need this file if you add a new
  field; editing words, images and projects happens in content.ts.
*/

/** An image slot. Paths are relative to public/ (for example "images/tilde/cover.svg"). */
export interface Img {
  src: string;
  /** Describe what the picture shows. Leave "" only for pure decoration. */
  alt: string;
  /** The file's real pixel size (or SVG viewBox). Keeps the layout from jumping while it loads. */
  width: number;
  height: number;
}

export interface Link {
  label: string;
  href: string;
}

/** The disciplines a project can be filed under. Add one here and in `disciplines` below. */
export type Discipline = "Identity" | "Packaging" | "Digital" | "Spatial" | "Campaign";

export interface GalleryImage extends Img {
  caption: string;
  /** wide: the full row. half: one of two. tall: a portrait beside a half. */
  layout: "wide" | "half" | "tall";
}

export interface Project {
  /** The page address: /work/<slug>. Lowercase letters, numbers and dashes. */
  slug: string;
  title: string;
  client: string;
  year: number;
  location: string;
  disciplines: Discipline[];
  /** One sentence, shown on cards and at the top of the case study. */
  summary: string;
  /** Shown in the work strip and the work index. 4:3. */
  cover: Img;
  /** The wide picture at the top of the case study. 16:9. */
  hero: Img;
  services: string[];
  duration: string;
  challenge: string[];
  approach: {
    intro: string[];
    steps: { title: string; text: string }[];
  };
  /** Two to four results. Write the figure as it should read, for example "3.4x" or "-82%". */
  outcomes: { value: string; label: string }[];
  gallery: GalleryImage[];
  quote?: { text: string; name: string; role: string };
  credits: { role: string; names: string }[];
  /** true: appears in the home page work strip. */
  featured: boolean;
}

export interface Person {
  name: string;
  role: string;
  city: string;
  portrait: Img;
}

export interface Studio {
  city: string;
  street: string;
  postcode: string;
  country: string;
  phone: string;
  hours: string;
}

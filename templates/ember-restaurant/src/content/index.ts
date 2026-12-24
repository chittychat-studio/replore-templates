/*
  The pages import content from here. Edit `site.ts`; this file only chooses between the sample
  content and the worst-case stress test (PUBLIC_SAMPLE_DATA=worst in `.env`).
*/
import { site as sample } from "./site";
import { worstCase } from "./worst-case";

export const site = import.meta.env.PUBLIC_SAMPLE_DATA === "worst" ? worstCase(sample) : sample;
export { dietLabels, suits } from "./site";
export type { ArtId, Shot, Diet, Dish, MenuSection, Day, Service, Quote, Space, Site } from "./site";

/*
  /schedule.ics: the whole programme (every session except breaks) as one calendar file.
*/
import type { APIRoute } from "astro";
import { programme } from "../lib/content";
import { calendar, icsHeaders } from "../lib/ics";

export const GET: APIRoute = ({ site }) => new Response(calendar(programme(), site), { headers: icsHeaders });

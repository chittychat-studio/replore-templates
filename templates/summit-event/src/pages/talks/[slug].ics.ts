/*
  /talks/<slug>.ics: one calendar file per session, written at build time.
*/
import type { APIRoute, GetStaticPaths } from "astro";
import { programme } from "../../lib/content";
import { calendar, icsHeaders } from "../../lib/ics";
import type { Session } from "../../data/types";

export const getStaticPaths = (() =>
  programme().map((session) => ({ params: { slug: session.slug }, props: { session } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props, site }) => {
  const { session } = props as { session: Session };
  return new Response(calendar([session], site, session.title), { headers: icsHeaders });
};

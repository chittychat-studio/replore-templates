# Image slots

Loom ships with no photographs and no stock art. Every picture is drawn for the template in SVG
or HTML and CSS from the palette, or rendered live with three.js, so each slot already looks
finished in light and dark. Replace any slot with your own at the ratio given; keep alt text honest.

| Slot | Where | Subject | Aspect ratio | Current placeholder | Replace with |
| --- | --- | --- | --- | --- | --- |
| Hero scene | Home, hero right | The crew as matte pucks joined by woven ribbons; the accent thread carries a task from agent to agent | 5:4 | Live three.js scene (`engine/three/scenes/loom-weave.js`) with HTML name tags | Your own crew: names in `crew` (`src/config/site.ts`), positions in `src/lib/weave.ts` |
| Hero scene fallback | Same figure, before load or without WebGL | The same layout, paused on one hand-off | 5:4 | SVG drawn from `src/lib/weave.ts` and the palette (`hero/weave-fallback.tsx`) | Optional: a captured WebP at 1500 x 1200, light and dark (see README, "Scene fallback") |
| Customer marks (6) | Home, under the figures | Customer wordmarks | about 6:1 each, 18 px glyph plus name | Fictional names in the page type, each with a small woven-square glyph (`home/proof.tsx`) | Real customers' one-colour SVG logos (`currentColor`), with their permission |
| Run demo | Home, "Follow one task" | The product running a task with its log | full width, about 16:9 | Working HTML demo with sample data (`home/run-demo.tsx`) | Your product's real log format and sample tasks |
| Roster deck and thread fragments | Home, bento | Four agent cards in a shuffling deck, a closed thread, a spend meter | flexible, 4:3 to 4:1 | HTML and CSS product fragments (`fragments/fragments.tsx`) | Your product UI as HTML, or 2x screenshots in the same tiles |
| How-it-works frames (3) | Home, pinned story | Job brief, tool permissions, sign-off rules | about 4:3, max 512 px wide | HTML fragments | Screens of your own set-up flow |
| Audit log | Home, guardrails field | A run's audit trail | about 3:2 | HTML fragment on the field colour | Your real audit view |
| Tools | Home integrations, agent cards and pages | Kinds of tool: email, payments, CRM and so on | type only | Tool names set in the display serif, with read, draft and write chips (no icons) | Your real tools' names; their marks only with permission |
| Testimonial portraits (3) | Home, quotes | The person quoted | 1:1, shown at 48 px | Initials on a tone step (lead quote: on the accent) | Square portraits, at least 96 x 96, same light and crop for all three |
| Agent pages | `/agents/[slug]` | The agent's sample run | about 4:3 | HTML run log from `agents[].sample` | Your agent's real run, or keep |
| Sign-in panel | Sign in, right half (under the form on a phone) | What is waiting for the person signing in | half the screen | Approval items on the field colour | A product screen at 2x, or keep |
| 404 picture | 404 page | A thread that leaves a puck and finds no agent | 5:4 | SVG from the palette (`app/not-found.tsx`) | An illustration in the same spirit |
| Closing weave | Home, pricing and agents, call to action | Six warp threads and the accent weft passing over and under them | 19:20 | SVG drawn in with anime.js (`home/weave-draw.tsx`) | Keep, or remove |
| Favicon | Browser tab | The mark | 1:1 | `src/app/icon.svg` | Your mark (edit the SVG by hand) |
| Open Graph image | Social cards | Name, headline and mark | 1200 x 630 | Generated at build from `site.ts` (`app/opengraph-image.tsx`) | Keep (it follows your copy), or a designed PNG |

No slot needs a photograph. If you want one, a calm workplace picture fits the testimonials or
the sign-in panel: search Pixabay for "weaving loom threads", "textile warp close up", "linen
fabric texture" (for a quiet section ground) or "office team laptop natural light", and record
the source in `NOTICE.md`.

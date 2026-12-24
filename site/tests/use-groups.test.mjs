// Every template in the catalog lands in exactly one "For" group, by a rule (not the fallback).
import test from "node:test";
import assert from "node:assert/strict";
import { USE_GROUPS, useGroup } from "../src/lib/use-groups.mjs";
import { getTemplates } from "../src/lib/catalog.mjs";

test("every catalog category matches a group rule", () => {
  const templates = getTemplates();
  assert.ok(templates.length > 0, "catalog is empty");
  const unmatched = [...new Set(templates.map((t) => t.category))].filter((c) => !useGroup(c).matched);
  assert.deepEqual(unmatched, [], `categories with no group rule: ${unmatched.join(", ")}`);
});

test("each template is in exactly one group, and every group is used", () => {
  const templates = getTemplates();
  const counts = new Map(USE_GROUPS.map((g) => [g.slug, 0]));
  for (const t of templates) {
    const hits = USE_GROUPS.filter((g) => g.slug === useGroup(t.category).slug);
    assert.equal(hits.length, 1, t.slug);
    counts.set(hits[0].slug, counts.get(hits[0].slug) + 1);
  }
  for (const [slug, n] of counts) assert.ok(n > 0, `group ${slug} has no templates`);
});

test("first matching rule wins", () => {
  assert.equal(useGroup("Coffee shop and roaster").slug, "food");
  assert.equal(useGroup("Boutique hotel").slug, "places");
  assert.equal(useGroup("Developer portfolio").slug, "creative");
  assert.equal(useGroup("AI agent platform").slug, "ai");
  assert.equal(useGroup("Something new").matched, false);
});

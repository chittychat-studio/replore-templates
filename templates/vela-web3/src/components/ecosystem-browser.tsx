"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { pages, type Project, type ProjectCategory } from "@/content/site";
import { ProjectRow } from "./project-row";
import { SearchField } from "./search-field";
import { EmptyState } from "./empty-state";

type Filter = "All" | ProjectCategory;

/** The whole ecosystem: filter by category (toggle buttons), search by name or purpose. */
export function EcosystemBrowser({ projects, categories }: { projects: Project[]; categories: ProjectCategory[] }) {
  const copy = pages.ecosystem;
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const q = useDeferredValue(query.trim().toLowerCase());

  const shown = useMemo(
    () =>
      projects.filter(
        (p) =>
          (filter === "All" || p.category === filter) &&
          (!q || p.name.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q)),
      ),
    [projects, filter, q],
  );

  const count = (c: Filter) => (c === "All" ? projects.length : projects.filter((p) => p.category === c).length);
  const filters: Filter[] = ["All", ...categories];

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Category" className="flex flex-wrap gap-2">
          {filters.map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c} <span className="font-normal opacity-70">{count(c)}</span>
            </button>
          ))}
        </div>
        <SearchField
          className="w-full lg:max-w-xs"
          label={copy.searchLabel}
          placeholder={copy.searchPlaceholder}
          value={query}
          onChange={setQuery}
        />
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "app" : "apps"} shown
      </p>

      <div className="mt-(--space-l)">
        {shown.length === 0 ? (
          <EmptyState
            text={copy.empty}
            action={{
              label: "Show everything",
              onClick: () => {
                setQuery("");
                setFilter("All");
              },
            }}
          />
        ) : (
          <ul role="list" className="-mx-[var(--space-s)] grid gap-1">
            {shown.map((p) => (
              <li key={p.name}>
                <ProjectRow p={p} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

"use client";

import { useId, useMemo, useState } from "react";
import { agents, agentsPage, teams } from "@/config/site";
import type { Team } from "@/config/types";
import { AgentCard } from "./agent-card";
import { cn } from "@/lib/cn";

/** Search and team filter over the agents in site.ts, with a real empty state. */
export function AgentLibrary() {
  const [query, setQuery] = useState("");
  const [team, setTeam] = useState<Team | "all">("all");
  const searchId = useId();

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return agents.filter((a) => {
      if (team !== "all" && a.team !== team) return false;
      if (!q) return true;
      const hay = [a.name, a.team, a.summary, a.description, ...a.tools.map((t) => t.name)].join(" ").toLowerCase();
      return q.split(/\s+/).every((word) => hay.includes(word));
    });
  }, [query, team]);

  const filters: Array<{ value: Team | "all"; label: string }> = [{ value: "all", label: agentsPage.allLabel }, ...teams.map((t) => ({ value: t, label: t }))];

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by team" className="flex flex-wrap gap-1.5">
          {filters.map((f) => {
            const on = team === f.value;
            return (
              <button
                key={f.value}
                type="button"
                aria-pressed={on}
                onClick={() => setTeam(f.value)}
                className={cn(
                  "min-h-10 rounded-panel px-4 text-[0.9375rem] font-semibold transition-colors duration-200",
                  on ? "bg-ink text-bg" : "bg-surface text-ink hover:bg-surface-2",
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <div className="relative w-full lg:max-w-[22rem]">
          <label htmlFor={searchId} className="sr-only">
            {agentsPage.searchLabel}
          </label>
          <input
            id={searchId}
            type="search"
            className="input"
            placeholder={agentsPage.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
        </div>
      </div>

      <p className="mt-6 text-caption text-muted" role="status" aria-live="polite">
        {agentsPage.countLabel(shown.length)}
      </p>

      {shown.length ? (
        <ul role="list" className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:[&>li:last-child:nth-child(3n+1)]:col-span-3">
          {shown.map((a) => (
            <li key={a.slug} className="arrive">
              <AgentCard agent={a} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="arrive mt-3 grid justify-items-start gap-3 rounded-panel bg-surface px-6 py-14 sm:px-10">
          <h2 className="text-[1.75rem] leading-[1.1]">{agentsPage.empty.title}</h2>
          <p className="text-muted">{agentsPage.empty.body}</p>
          <button
            type="button"
            className="btn btn-ink btn-sm mt-3"
            onClick={() => {
              setQuery("");
              setTeam("all");
            }}
          >
            {agentsPage.empty.action}
          </button>
        </div>
      )}
    </>
  );
}

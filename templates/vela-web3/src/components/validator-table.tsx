"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { pages, type Validator } from "@/content/site";
import { formatWhole } from "@/lib/format";
import { ValidatorRow } from "./validator-row";
import { SearchField } from "./search-field";
import { EmptyState } from "./empty-state";
import { Sort } from "./ui/glyphs";

type Key = "stake" | "commission" | "uptime";
type SortState = { key: Key; dir: "asc" | "desc" };
const COLS: { key: Key; label: string }[] = [
  { key: "stake", label: "Stake (VLA)" },
  { key: "commission", label: "Commission" },
  { key: "uptime", label: "Uptime, 30 days" },
];

const ariaSort = (sort: SortState, key: Key) =>
  sort.key === key ? (sort.dir === "asc" ? "ascending" : "descending") : "none";

/** Every validator: search by name or region, sort by stake, commission or uptime. */
export function ValidatorTable({ validators }: { validators: Validator[] }) {
  const copy = pages.validators;
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortState>({ key: "stake", dir: "desc" });
  const q = useDeferredValue(query.trim().toLowerCase());
  const total = useMemo(() => validators.reduce((s, v) => s + v.stake, 0), [validators]);

  const rows = useMemo(() => {
    const list = validators.filter((v) => !q || v.name.toLowerCase().includes(q) || v.region.toLowerCase().includes(q));
    const k = sort.key;
    return list.sort((a, b) => (sort.dir === "asc" ? a[k] - b[k] : b[k] - a[k]));
  }, [validators, q, sort]);

  const toggle = (key: Key) =>
    setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: key === "commission" ? "asc" : "desc" }));

  const active = validators.filter((v) => v.status === "active").length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SearchField
          className="w-full sm:max-w-sm"
          label={copy.searchLabel}
          placeholder={copy.searchPlaceholder}
          value={query}
          onChange={setQuery}
        />
        <p className="text-caption text-muted" aria-live="polite">
          {rows.length === validators.length
            ? `${validators.length} listed, ${active} active, ${formatWhole(total)} VLA staked`
            : `${rows.length} of ${validators.length} shown`}
        </p>
      </div>

      <div className="mt-(--space-m)">
        {rows.length === 0 ? (
          <EmptyState text={copy.empty} action={{ label: "Clear the search", onClick: () => setQuery("") }} />
        ) : (
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Validators, scrollable">
            <table className="data-table min-w-[44rem]">
              <caption className="sr-only">
                Validators, sorted by {sort.key}, {sort.dir === "asc" ? "lowest first" : "highest first"}
              </caption>
              <thead>
                <tr>
                  <th scope="col">Validator</th>
                  <th scope="col" className="num" aria-sort={ariaSort(sort, "stake")}>
                    <SortButton col={COLS[0]} sort={sort} onClick={toggle} />
                  </th>
                  <th scope="col" className="num">
                    Share
                  </th>
                  {COLS.slice(1).map((c) => (
                    <th key={c.key} scope="col" className="num" aria-sort={ariaSort(sort, c.key)}>
                      <SortButton col={c} sort={sort} onClick={toggle} />
                    </th>
                  ))}
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((v) => (
                  <ValidatorRow key={v.name} v={v} share={(v.stake / total) * 100} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function SortButton({ col, sort, onClick }: { col: { key: Key; label: string }; sort: SortState; onClick: (k: Key) => void }) {
  const on = sort.key === col.key;
  return (
    <button type="button" className="sort-btn" data-active={on} onClick={() => onClick(col.key)}>
      {col.label}
      <Sort size={14} className={on ? "text-ink" : "opacity-50"} />
    </button>
  );
}

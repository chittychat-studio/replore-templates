"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { app, orders } from "@/config/site";
import type { Order, Stage } from "@/config/types";
import { formatMoney } from "@/lib/format";
import { StageChip } from "./parts";
import { cn } from "@/lib/cn";
import { vars } from "@/lib/vars";

type View = "data" | "loading" | "empty" | "error";
const VIEWS: View[] = ["data", "loading", "empty", "error"];
const FILTER_STAGE: Record<string, Stage | null> = {
  All: null,
  Received: "received",
  Picking: "picking",
  Packed: "packed",
  Held: "held",
  Dispatched: "dispatched",
};

/**
 * The orders list: search, stage filter, and every state designed (data, loading, empty, error).
 * The "Preview state" switch exists so buyers can see each state; remove it when you wire real data.
 */
export function OrdersTable() {
  const copy = app.orders;
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [view, setView] = useState<View>("data");
  const searchId = useId();

  const rows = useMemo(() => {
    const stage = FILTER_STAGE[filter];
    const q = query.trim().toLowerCase();
    return orders
      .filter((o) => (stage ? o.stage === stage : true))
      .filter((o) => (q ? `${o.id} ${o.customer} ${o.channel} ${o.site}`.toLowerCase().includes(q) : true))
      .sort((a, b) => a.cutoff.localeCompare(b.cutoff));
  }, [query, filter]);

  const shown: View = view === "data" && rows.length === 0 ? "empty" : view;
  const clear = () => {
    setQuery("");
    setFilter("All");
    setView("data");
  };

  return (
    <div className="ui">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label htmlFor={searchId} className="sr-only">
            {app.searchPlaceholder}
          </label>
          <div className="relative sm:w-72">
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={app.searchPlaceholder}
              className="control text-[0.9375rem]"
              autoComplete="off"
            />
          </div>
          <div role="group" aria-label="Stage" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 sm:pb-0">
            {copy.filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "shrink-0 rounded-(--radius-m) px-3 py-1.5 text-[0.875rem] font-semibold transition-colors duration-200",
                  filter === f ? "bg-ink text-bg" : "text-muted hover:bg-surface hover:text-ink",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-[0.8125rem] text-muted">
          <span id={`${searchId}-state`}>{copy.states.label}</span>
          <div className="segmented" role="group" aria-labelledby={`${searchId}-state`} style={vars({ "--segments": VIEWS.length, "--index": VIEWS.indexOf(view) })}>
            <span className="segmented__pill" aria-hidden="true" />
            {VIEWS.map((v) => (
              <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className="px-2.5! py-1! text-[0.8125rem]!">
                {copy.states[v]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="ui-panel mt-4 overflow-hidden">
        <div aria-live="polite" className="sr-only">
          {shown === "data" ? copy.count(rows.length) : shown === "loading" ? "Loading orders" : shown === "empty" ? copy.empty.title : copy.error.title}
        </div>
        {shown === "data" ? <Rows rows={rows} /> : null}
        {shown === "loading" ? <Loading /> : null}
        {shown === "empty" ? (
          <StateMessage title={copy.empty.title} body={copy.empty.body} action={copy.empty.action} onAction={clear} />
        ) : null}
        {shown === "error" ? (
          <StateMessage tone="error" title={copy.error.title} body={copy.error.body} action={copy.error.action} onAction={() => setView("data")} />
        ) : null}
      </div>
      {shown === "data" ? <p className="mt-3 text-[0.8125rem] text-muted">{copy.count(rows.length)}</p> : null}
    </div>
  );
}

function Rows({ rows }: { rows: Order[] }) {
  const c = app.orders.columns;
  return (
    <>
      {/* Wide screens: a table. */}
      <div className="hidden overflow-x-auto md:block">
        <table className="data-table">
          <caption className="sr-only">Orders, sorted by cut-off. Sample data.</caption>
          <thead>
            <tr>
              <th scope="col">{c.id}</th>
              <th scope="col">{c.customer}</th>
              <th scope="col">{c.channel}</th>
              <th scope="col" className="num">{c.lines}</th>
              <th scope="col">{c.stage}</th>
              <th scope="col">{c.cutoff}</th>
              <th scope="col" className="num">{c.value}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((o) => (
              <tr key={o.id} className="arrive">
                <td>
                  <Link href={`/app/orders/${o.id}`} className="font-semibold">
                    {o.id}
                  </Link>
                  {o.priority ? <span className="chip chip-plain ml-2 bg-ink! text-bg!">Priority</span> : null}
                </td>
                <td>{o.customer}</td>
                <td className="text-muted">{o.channel}</td>
                <td className="num">{o.lines}</td>
                <td>
                  <StageChip stage={o.stage} />
                </td>
                <td>
                  {o.cutoff} <span className="text-muted">{o.carrier}</span>
                </td>
                <td className="num">{formatMoney(o.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Phones: a list, one order per row. */}
      <ul role="list" className="md:hidden">
        {rows.map((o, i) => (
          <li key={o.id} className={cn("arrive", i > 0 && "border-t border-line")}>
            <Link href={`/app/orders/${o.id}`} className="grid gap-1 px-4 py-3 no-underline">
              <span className="flex items-center justify-between gap-3">
                <span className="ui-num font-semibold underline decoration-line underline-offset-4">{o.id}</span>
                <StageChip stage={o.stage} />
              </span>
              <span>{o.customer}</span>
              <span className="ui-num text-[0.8125rem] text-muted">
                {o.cutoff} {o.carrier} · {o.lines} lines · {formatMoney(o.value)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function Loading() {
  return (
    <div className="grid" aria-hidden="true">
      {Array.from({ length: 7 }, (_, i) => (
        <div key={i} className={cn("grid grid-cols-[6rem_1fr_5rem] items-center gap-6 px-4 py-4 md:grid-cols-[6rem_1.4fr_1fr_3rem_6rem_5rem_5rem]", i > 0 && "border-t border-line")}>
          {Array.from({ length: 7 }, (_, j) => (
            <span key={j} className={cn("skeleton", j > 2 && "hidden md:block")} style={{ animationDelay: `${(i + j) * 60}ms`, width: j === 1 ? "70%" : "100%" }} />
          ))}
        </div>
      ))}
    </div>
  );
}

function StateMessage({
  title,
  body,
  action,
  onAction,
  tone = "quiet",
}: {
  title: string;
  body: string;
  action: string;
  onAction: () => void;
  tone?: "quiet" | "error";
}) {
  return (
    <div className="arrive grid justify-items-center px-6 py-16 text-center">
      <span className={cn("ui-num rounded-(--radius-s) px-2 py-0.5 text-[0.8125rem] font-semibold", tone === "error" ? "bg-danger-wash text-danger" : "bg-surface text-muted")}>
        {tone === "error" ? "Error" : "0 results"}
      </span>
      <h2 className="mt-4 font-body text-[1.0625rem] font-semibold tracking-normal">{title}</h2>
      <p className="mt-1.5 max-w-[42ch] text-muted">{body}</p>
      <button type="button" onClick={onAction} className="btn btn-quiet btn-sm mt-5">
        {action}
      </button>
    </div>
  );
}


"use client";
/*
  AccountPreview: the product, built in HTML so every word and figure is editable in site.ts.
  Three tabs (Overview, Invoices, Card) follow the ARIA tabs pattern: arrow keys, Home and End
  move between tabs, only the selected tab is in the tab order. The card can be frozen and
  unfrozen; the invoice list can be filtered, with an empty state when nothing matches.
  Switching tabs eases the new panel in (Motion, 220 ms, transform and opacity; none under reduced
  motion). Payments show the payer's initials, the way banking apps do, instead of icons.
*/
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { money, site, type Invoice } from "@/config/site";
import { SorrelMark } from "@/components/icons";

function initials(name: string) {
  const words = name.replace(/\(.*?\)/g, "").split(/[\s&]+/).filter(Boolean);
  return ((words[0]?.[0] ?? "") + (words[1]?.[0] ?? "")).toUpperCase();
}

const TABS = ["Overview", "Invoices", "Card"] as const;
type Tab = (typeof TABS)[number];

export function AccountPreview() {
  const [tab, setTab] = useState<Tab>("Overview");
  const reduce = useReducedMotion();
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = TABS.indexOf(tab);
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % TABS.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setTab(TABS[next]);
    refs.current[next]?.focus();
  };

  const a = site.account;
  const total = a.spendable + a.pots.reduce((n, p) => n + p.amount, 0);

  return (
    <div className="app">
      <div className="app__top">
        <div className="app__who">
          <SorrelMark size={28} />
          <div>
            <p className="app__holder">{a.holder}</p>
            <p className="app__total">Everything held: {money(total, { cents: true })}</p>
          </div>
        </div>
        <div className="app__tabs" role="tablist" aria-label="Account preview" onKeyDown={onKey}>
          {TABS.map((t, i) => (
            <button
              key={t}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={tab === t}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={tab === t ? 0 : -1}
              className="app__tab"
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {TABS.map((t, i) => (
        <div
          key={t}
          role="tabpanel"
          id={`${base}-panel-${i}`}
          aria-labelledby={`${base}-tab-${i}`}
          hidden={tab !== t}
          tabIndex={0}
          className="app__panel"
        >
          {tab === t && (
            <motion.div
              key={t}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {t === "Overview" && <Overview />}
              {t === "Invoices" && <Invoices />}
              {t === "Card" && <CardPanel />}
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}

function Overview() {
  const a = site.account;
  return (
    <div className="ov">
      <div className="ov__balance">
        <p className="app__label">Spendable</p>
        <p className="ov__amount">{money(a.spendable, { cents: true })}</p>
        <p className="app__hint">Card payments come from here and nowhere else.</p>
      </div>
      <ul className="ov__pots" role="list">
        {a.pots.map((p) => {
          const pct = Math.min(100, Math.round((p.amount / p.goal) * 100));
          return (
            <li key={p.id} className="pot">
              <div className="pot__head">
                <span className={`swatch pot-${p.id}`} aria-hidden="true" />
                <span className="pot__name">{p.name}</span>
                <span className="pot__amount">{money(p.amount, { cents: true })}</span>
              </div>
              <div
                className="pot__meter"
                role="meter"
                aria-label={`${p.name}, ${pct}% of the ${money(p.goal)} goal`}
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <span className={`pot__fill pot-${p.id}`} style={{ width: `${pct}%` }} />
              </div>
              <p className="app__hint">{p.note}</p>
            </li>
          );
        })}
      </ul>
      <div className="ov__txns">
        <p className="app__label">Recent</p>
        <ul className="txns" role="list">
          {a.txns.map((t) => (
            <li key={t.id} className="txn">
              <span className={`txn__icon ${t.amount > 0 ? "is-in" : ""}`} aria-hidden="true">
                {initials(t.who)}
              </span>
              <span className="txn__main">
                <span className="txn__who">{t.who}</span>
                <span className="txn__what">
                  {t.what}, {t.date}
                </span>
              </span>
              <span className="txn__side">
                <span className={`txn__amount ${t.amount > 0 ? "is-in" : ""}`}>{money(t.amount, { sign: true, cents: true })}</span>
                <TxnStatus status={t.status} pot={t.pot} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function TxnStatus({ status, pot }: { status: string; pot?: string }) {
  if (status === "split") return <span className="chip chip--accent">Split three ways</span>;
  if (status === "pending") return <span className="chip chip--quiet">Pending</span>;
  const potName = site.account.pots.find((p) => p.id === pot)?.name;
  return <span className="chip">{potName ? `From ${potName}` : "Settled"}</span>;
}

const FILTERS: { value: "all" | Invoice["status"]; label: string }[] = [
  { value: "all", label: "All" },
  { value: "due", label: "Due" },
  { value: "late", label: "Late" },
  { value: "paid", label: "Paid" },
];

function Invoices() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["value"]>("all");
  const name = useId();
  const list = site.account.invoices.filter((i) => filter === "all" || i.status === filter);
  const outstanding = site.account.invoices
    .filter((i) => i.status === "due" || i.status === "late")
    .reduce((n, i) => n + i.amount, 0);
  return (
    <div className="inv">
      <div className="inv__head">
        <div>
          <p className="app__label">Waiting to be paid</p>
          <p className="ov__amount">{money(outstanding)}</p>
        </div>
        <fieldset className="seg">
          <legend className="sr-only">Show invoices</legend>
          {FILTERS.map((f) => (
            <label key={f.value} className="seg__opt">
              <input type="radio" name={name} value={f.value} checked={filter === f.value} onChange={() => setFilter(f.value)} />
              <span>{f.label}</span>
            </label>
          ))}
        </fieldset>
      </div>
      {list.length === 0 ? (
        <div className="inv__empty">
          <p className="inv__empty-title">Nothing {filter} right now.</p>
          <p className="app__hint">When an invoice is {filter}, it shows here with a one-tap reminder.</p>
        </div>
      ) : (
        <table className="inv__table">
          <caption className="sr-only">Invoices, sample data</caption>
          <thead>
            <tr>
              <th scope="col">Invoice</th>
              <th scope="col">Client</th>
              <th scope="col" className="inv__hide-s">
                Due
              </th>
              <th scope="col" className="num">
                Amount
              </th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {list.map((i) => (
              <tr key={i.id}>
                <td>{i.id}</td>
                <td>{i.client}</td>
                <td className="inv__hide-s">{i.due || "Not sent"}</td>
                <td className="num">{money(i.amount)}</td>
                <td>
                  <span className={`chip ${i.status === "late" ? "chip--alert" : i.status === "paid" ? "chip--accent" : i.status === "draft" ? "chip--quiet" : ""}`}>
                    {i.status[0].toUpperCase() + i.status.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function CardPanel() {
  const c = site.account.card;
  const [frozen, setFrozen] = useState(c.frozen);
  return (
    <div className="cardp">
      <div className="paycard" data-frozen={frozen ? "" : undefined}>
        <div className="paycard__top">
          <SorrelMark size={30} />
          <span className="paycard__pot">{c.pot} card</span>
        </div>
        <div className="paycard__chip" aria-hidden="true" />
        <div className="paycard__bottom">
          <span>{c.name}</span>
          <span>
            <span className="sr-only">Card ending </span>
            &bull;&bull;&bull;&bull; {c.last4}
          </span>
        </div>
        {frozen && (
          <span className="paycard__frozen">Frozen</span>
        )}
      </div>
      <div className="cardp__side">
        <p className="app__label">Card status</p>
        <p className="cardp__state" aria-live="polite">
          {frozen ? "Frozen. Every payment is declined until you unfreeze it." : "Active. Pays only from the Bills pot."}
        </p>
        <button type="button" className={`btn ${frozen ? "btn--accent" : "btn--ink"}`} aria-pressed={frozen} onClick={() => setFrozen((f) => !f)}>
          {frozen ? "Unfreeze card" : "Freeze card"}
        </button>
        <dl className="cardp__limits">
          {c.limits.map((l) => (
            <div key={l.label}>
              <dt>{l.label}</dt>
              <dd>{l.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

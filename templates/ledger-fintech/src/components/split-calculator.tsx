"use client";
/*
  SplitCalculator: type an invoice amount and set the tax and bills shares; the rest is your
  pay. The bar and the three amounts update as you move, and a polite live region reads the
  result once you stop. Tax plus bills can never pass 100%: moving one past the limit pulls the
  other back. Empty and invalid amounts get their own states.
*/
import { useId, useMemo, useState, type CSSProperties } from "react";
import { money, site } from "@/config/site";

const MAX = 10_000_000;

function parseAmount(raw: string): number | null {
  const clean = raw.replace(/[^\d.]/g, "");
  if (!clean) return null;
  const n = Number(clean);
  return Number.isFinite(n) ? n : NaN;
}

export function SplitCalculator() {
  const s = site.split;
  const id = useId();
  const [raw, setRaw] = useState(String(s.defaultAmount));
  const [tax, setTax] = useState(s.defaultTax);
  const [bills, setBills] = useState(s.defaultBills);

  const amount = parseAmount(raw);
  const invalid = amount !== null && (Number.isNaN(amount) || amount <= 0 || amount > MAX);
  const empty = amount === null;
  const pay = 100 - tax - bills;

  const parts = useMemo(() => {
    const a = !empty && !invalid && amount ? amount : 0;
    const t = Math.round(a * tax) / 100;
    const b = Math.round(a * bills) / 100;
    return [
      { pot: "tax", label: "Tax pot", share: tax, value: t },
      { pot: "bills", label: "Bills", share: bills, value: b },
      // the remainder, so the three always add up to the invoice to the cent
      { pot: "pay", label: "Your pay", share: pay, value: Math.round((a - t - b) * 100) / 100 },
    ];
  }, [amount, empty, invalid, tax, bills, pay]);

  const onTax = (v: number) => {
    setTax(v);
    if (v + bills > 100) setBills(100 - v);
  };
  const onBills = (v: number) => {
    setBills(v);
    if (tax + v > 100) setTax(100 - v);
  };

  const summary =
    empty || invalid
      ? ""
      : `${money(amount!)} splits into ${money(parts[0].value)} for tax, ${money(parts[1].value)} for bills and ${money(parts[2].value)} for your pay.`;

  return (
    <div className="split">
      <div className="split__controls">
        <div className="split__amount">
          <label htmlFor={`${id}-amount`} className="split__label">
            Invoice amount
          </label>
          <div className="split__money" data-invalid={invalid ? "" : undefined}>
            <span aria-hidden="true">$</span>
            <input
              id={`${id}-amount`}
              className="split__input"
              inputMode="decimal"
              autoComplete="off"
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              aria-invalid={invalid || undefined}
              aria-describedby={invalid ? `${id}-err` : undefined}
            />
          </div>
          {invalid && (
            <p id={`${id}-err`} className="split__error" role="alert">
              Enter an amount between $1 and $10,000,000.
            </p>
          )}
        </div>

        <Range id={`${id}-tax`} label="Set aside for tax" value={tax} onChange={onTax} />
        <Range id={`${id}-bills`} label="Set aside for bills" value={bills} onChange={onBills} />
        <p className="split__rest">
          The rest, <strong>{pay}%</strong>, is your pay.
        </p>
      </div>

      <div className="split__result">
        {empty ? (
          <p className="split__empty">Type an amount to see where it goes.</p>
        ) : (
          <>
            <div className="split__bar" aria-hidden="true" data-dim={invalid ? "" : undefined}>
              {parts.map((p) => (
                <span key={p.pot} className={`split__seg pot-${p.pot}`} style={{ flexGrow: p.share }} />
              ))}
            </div>
            <ul className="split__rows" role="list">
              {parts.map((p) => (
                <li key={p.pot} className="split__row">
                  <span className={`swatch pot-${p.pot}`} aria-hidden="true" />
                  <span className="split__pot">{p.label}</span>
                  <span className="split__share">{p.share}%</span>
                  <span className="split__value">{invalid ? "Not set" : money(p.value, { cents: true })}</span>
                </li>
              ))}
            </ul>
          </>
        )}
        <p className="sr-only" aria-live="polite">
          {summary}
        </p>
        <p className="split__note">{s.note}</p>
      </div>
    </div>
  );
}

function Range({ id, label, value, onChange }: { id: string; label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div className="split__range">
      <div className="split__range-head">
        <label htmlFor={id} className="split__label">
          {label}
        </label>
        <output htmlFor={id} className="split__pct">
          {value}%
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--fill": `${value}%` } as CSSProperties}
      />
    </div>
  );
}

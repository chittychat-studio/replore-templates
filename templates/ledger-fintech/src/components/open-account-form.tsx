"use client";
/*
  OpenAccountForm: the sign-up form with every state designed.
  - Errors appear on submit (and then live as you correct a field), each tied to its field with
    aria-describedby; focus moves to the first field with a problem; a summary is announced.
  - Loading: the button keeps its width, shows a spinner and the form is aria-busy. The wait is
    on the wall clock, never frame counted.
  - Success replaces the form and takes focus. Error keeps every answer and offers a retry.
  This is UI only: nothing is sent anywhere. Wire submit() to your own endpoint. To preview the
  error state, use an email address ending in @fail.test.
*/
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { site } from "@/config/site";
import { SpinnerIcon } from "@/components/icons";

type Values = { name: string; email: string; type: string; business: string; plan: string; agree: boolean };
type Errors = Partial<Record<keyof Values, string>>;
type Status = "idle" | "loading" | "success" | "error";

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Enter your full name, as it appears on your ID.";
  if (!v.email.trim()) e.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter an email address like name@example.com.";
  if (!v.type) e.type = "Choose what kind of business you run.";
  if (v.type === "company" && !v.business.trim()) e.business = "Enter your company's registered name.";
  if (!v.agree) e.agree = "Agree to the terms to continue.";
  return e;
}

const ORDER: (keyof Values)[] = ["name", "email", "type", "business", "agree"];

export function PlanFromQuery() {
  const q = useSearchParams();
  const plan = q.get("plan");
  const known = site.pricing.plans.some((p) => p.id === plan);
  return <OpenAccountForm initialPlan={known && plan ? plan : "solo"} />;
}

export function OpenAccountForm({ initialPlan = "solo" }: { initialPlan?: string }) {
  const o = site.openAccount;
  const id = useId();
  const [v, setV] = useState<Values>({ name: "", email: "", type: "", business: "", plan: initialPlan, agree: false });
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const form = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (status === "success") doneRef.current?.focus();
  }, [status]);

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    const next = { ...v, [k]: val };
    setV(next);
    if (tried) setErrors(validate(next));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    setTried(true);
    const errs = validate(v);
    setErrors(errs);
    const first = ORDER.find((k) => errs[k]);
    if (first) {
      const el = form.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
      el?.focus();
      return;
    }
    setStatus("loading");
    // Sample only: replace with a request to your own endpoint.
    timer.current = window.setTimeout(() => {
      setStatus(v.email.trim().toLowerCase().endsWith("@fail.test") ? "error" : "success");
    }, 1400);
  };

  if (status === "success") {
    return (
      <div className="form-done" ref={doneRef} tabIndex={-1} role="status">
        <span className="form-done__bars" aria-hidden="true">
          <span className="state-bar pot-tax" />
          <span className="state-bar pot-bills" />
          <span className="state-bar pot-pay" />
        </span>
        <h2 className="form-done__title">{o.success.title}</h2>
        <p>{o.success.body.replace("{email}", v.email.trim())}</p>
      </div>
    );
  }

  const count = Object.keys(errors).length;
  const err = (k: keyof Values) => (errors[k] ? `${id}-${k}-err` : undefined);

  return (
    <form ref={form} className="form" noValidate onSubmit={submit} aria-busy={status === "loading"}>
      <p className="sr-only" aria-live="assertive">
        {tried && count > 0 ? `${count} ${count === 1 ? "answer needs" : "answers need"} attention.` : ""}
      </p>

      {status === "error" && (
        <div className="form-alert" role="alert">
          <p>{o.error}</p>
        </div>
      )}

      <div className="form-row">
        <label htmlFor={`${id}-name`} className="form-label">
          Full name
        </label>
        <input
          id={`${id}-name`}
          data-field="name"
          className="form-input"
          autoComplete="name"
          value={v.name}
          onChange={(e) => set("name", e.target.value)}
          aria-invalid={!!errors.name || undefined}
          aria-describedby={err("name")}
        />
        {errors.name && (
          <p id={err("name")} className="form-error">
            {errors.name}
          </p>
        )}
      </div>

      <div className="form-row">
        <label htmlFor={`${id}-email`} className="form-label">
          Email
        </label>
        <input
          id={`${id}-email`}
          data-field="email"
          className="form-input"
          type="email"
          autoComplete="email"
          inputMode="email"
          spellCheck={false}
          value={v.email}
          onChange={(e) => set("email", e.target.value)}
          aria-invalid={!!errors.email || undefined}
          aria-describedby={err("email")}
        />
        {errors.email && (
          <p id={err("email")} className="form-error">
            {errors.email}
          </p>
        )}
      </div>

      <fieldset className="form-row" aria-describedby={err("type")}>
        <legend className="form-label">Your business</legend>
        <div className="choice-grid">
          {o.types.map((t, i) => (
            <label key={t.value} className="choice">
              <input
                type="radio"
                name={`${id}-type`}
                value={t.value}
                checked={v.type === t.value}
                onChange={() => set("type", t.value)}
                data-field={i === 0 ? "type" : undefined}
              />
              <span>{t.label}</span>
            </label>
          ))}
        </div>
        {errors.type && (
          <p id={err("type")} className="form-error">
            {errors.type}
          </p>
        )}
      </fieldset>

      <div className="form-row">
        <label htmlFor={`${id}-business`} className="form-label">
          Business name <span className="form-optional">{v.type === "company" ? "" : "(optional)"}</span>
        </label>
        <input
          id={`${id}-business`}
          data-field="business"
          className="form-input"
          autoComplete="organization"
          value={v.business}
          onChange={(e) => set("business", e.target.value)}
          aria-invalid={!!errors.business || undefined}
          aria-describedby={err("business")}
        />
        {errors.business && (
          <p id={err("business")} className="form-error">
            {errors.business}
          </p>
        )}
      </div>

      <div className="form-row">
        <label htmlFor={`${id}-plan`} className="form-label">
          Plan
        </label>
        <select id={`${id}-plan`} className="form-input form-select" value={v.plan} onChange={(e) => set("plan", e.target.value)}>
          {site.pricing.plans.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}, {p.monthly === 0 ? "free" : `$${p.monthly} a month`}
            </option>
          ))}
        </select>
      </div>

      <div className="form-row">
        <label className="check">
          <input
            type="checkbox"
            data-field="agree"
            checked={v.agree}
            onChange={(e) => set("agree", e.target.checked)}
            aria-invalid={!!errors.agree || undefined}
            aria-describedby={err("agree")}
          />
          <span>
            I agree to the <Link href="/terms">terms</Link> and have read the <Link href="/privacy">privacy notice</Link>.
          </span>
        </label>
        {errors.agree && (
          <p id={err("agree")} className="form-error">
            {errors.agree}
          </p>
        )}
      </div>

      <button type="submit" className="btn btn--accent btn--large form-submit" data-loading={status === "loading" ? "" : undefined}>
        <span className="form-submit__label">{status === "error" ? "Try again" : "Continue"}</span>
        {status === "loading" && <SpinnerIcon size={20} className="spin" />}
        <span className="sr-only" aria-live="polite">
          {status === "loading" ? "Sending your answers" : ""}
        </span>
      </button>
    </form>
  );
}

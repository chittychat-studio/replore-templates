/*
  forms.ts: client-side validation and sending, shared by the booking, events and gift card forms.

  Markup contract (see the pages):
    <form novalidate data-form data-endpoint="" data-mailto="bookings@...">
      <div class="form-errors" data-form-errors tabindex="-1" hidden>…<ul></ul></div>
      <div class="form-field" data-field>
        <label for="x">Name</label>
        <p class="field__hint" id="x-hint">…</p>
        <input id="x" name="x" required data-msg-required="Enter your name" aria-describedby="x-hint x-error">
        <p class="field__error" id="x-error" data-error hidden></p>
      </div>
      <fieldset class="form-field" data-field data-group="time" data-msg-required="Choose a time"> …radios… </fieldset>
      <p class="form-status" data-form-status role="status"></p>
      <button type="submit" data-submit>…</button>
    </form>

  Messages come from data-msg-* attributes so all copy stays in the markup (and so in site.ts).
  Validation runs on submit, then on every change for fields already marked wrong, and on blur
  for fields the guest has typed in. The error summary lists each problem as a link to its field.
*/

export type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
export type Rule = (value: string, form: HTMLFormElement) => string | null;

export interface FormOptions {
  form: HTMLFormElement;
  /** Extra checks by field name, run after the built-in ones. */
  rules?: Record<string, Rule>;
  /** Called with the form's values once everything is valid. Resolve to the outcome. */
  submit: (values: Record<string, string>) => Promise<"sent" | "mailto">;
  /** Called after a successful send, with the outcome. */
  done: (outcome: "sent" | "mailto", values: Record<string, string>) => void;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function controlsOf(form: HTMLFormElement): Control[] {
  return Array.from(form.elements).filter(
    (el): el is Control => (el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)
      && el.type !== "hidden" && el.type !== "submit" && !el.closest("[data-honeypot]"),
  );
}

export function valuesOf(form: HTMLFormElement): Record<string, string> {
  const out: Record<string, string> = {};
  new FormData(form).forEach((v, k) => { if (typeof v === "string") out[k] = v.trim(); });
  return out;
}

export function enhanceForm(opts: FormOptions): () => void {
  const { form, rules = {} } = opts;
  const summary = form.querySelector<HTMLElement>("[data-form-errors]");
  const status = form.querySelector<HTMLElement>("[data-form-status]");
  const submitBtn = form.querySelector<HTMLButtonElement>("[data-submit]");
  const touched = new Set<string>();
  let attempted = false;
  let busy = false;

  /** The message for one field (or radio group), or null when it is fine. */
  function check(name: string): string | null {
    const group = form.querySelector<HTMLElement>(`[data-group="${name}"]`);
    if (group) {
      if (group.hasAttribute("disabled")) return null;
      const chosen = form.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`);
      if (!chosen && group.hasAttribute("data-required")) return group.dataset.msgRequired || "Choose an option";
      return chosen && rules[name] ? rules[name](chosen.value, form) : null;
    }
    const el = form.elements.namedItem(name) as Control | null;
    if (!el || el.disabled) return null;
    const v = el.value.trim();
    const msg = (k: string, fallback: string) => el.dataset[k] || fallback;
    if (el.required && !v) return msg("msgRequired", "This field is required");
    if (v && el instanceof HTMLInputElement && el.type === "email" && !EMAIL.test(v)) {
      return msg("msgEmail", "Enter an email address like name@example.com");
    }
    const min = el.getAttribute("minlength");
    if (v && min && v.length < Number(min)) return msg("msgShort", `Use at least ${min} characters`);
    const max = el.getAttribute("maxlength");
    if (v && max && v.length > Number(max)) return msg("msgLong", `Use ${max} characters or fewer`);
    if (v && el instanceof HTMLInputElement && el.type === "number") {
      const n = Number(v);
      if (!Number.isFinite(n)) return msg("msgNumber", "Enter a number");
      if (el.min !== "" && n < Number(el.min)) return msg("msgRange", `Enter ${el.min} or more`);
      if (el.max !== "" && n > Number(el.max)) return msg("msgRange", `Enter ${el.max} or fewer`);
    }
    return v && rules[name] ? rules[name](v, form) : null;
  }

  function show(name: string, message: string | null) {
    const group = form.querySelector<HTMLElement>(`[data-group="${name}"]`);
    const field = group || (form.elements.namedItem(name) as Control | null)?.closest<HTMLElement>("[data-field]");
    if (!field) return;
    const err = field.querySelector<HTMLElement>("[data-error]");
    const inputs = group
      ? Array.from(group.querySelectorAll<HTMLInputElement>("input"))
      : [form.elements.namedItem(name) as Control];
    field.toggleAttribute("data-invalid", !!message);
    for (const i of inputs) {
      if (message) i.setAttribute("aria-invalid", "true");
      else i.removeAttribute("aria-invalid");
    }
    if (err) {
      err.textContent = message ? message : "";
      err.hidden = !message;
    }
  }

  function names(): string[] {
    const seen = new Set<string>();
    for (const el of controlsOf(form)) {
      const group = el.closest<HTMLElement>("[data-group]");
      // A radio group counts while the group itself shows, even when every option is hidden.
      if (group) { if (!group.closest("[hidden]") && group.dataset.group) seen.add(group.dataset.group); continue; }
      if (el.name && !el.closest("[hidden]")) seen.add(el.name);
    }
    return Array.from(seen);
  }

  function validateAll(): { name: string; message: string }[] {
    const problems: { name: string; message: string }[] = [];
    for (const name of names()) {
      const m = check(name);
      show(name, m);
      if (m) problems.push({ name, message: m });
    }
    return problems;
  }

  function renderSummary(problems: { name: string; message: string }[]) {
    if (!summary) return;
    const list = summary.querySelector("ul");
    if (!list) return;
    list.replaceChildren(...problems.map((p) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      const group = form.querySelector<HTMLElement>(`[data-group="${p.name}"]`);
      const target = group ? group.querySelector<HTMLInputElement>("input:not([disabled])") : (form.elements.namedItem(p.name) as Control);
      a.href = `#${target?.id || ""}`;
      a.textContent = p.message;
      a.addEventListener("click", (e) => { e.preventDefault(); target?.focus(); });
      li.append(a);
      return li;
    }));
    summary.hidden = problems.length === 0;
  }

  const onBlur = (e: Event) => {
    const el = e.target as Control;
    if (!el.name || !("value" in el)) return;
    if (el.value.trim()) touched.add(el.name);
    if (touched.has(el.name) || attempted) show(el.name, check(el.name));
  };
  const onChange = (e: Event) => {
    const el = e.target as Control;
    if (!el.name) return;
    const field = el.closest("[data-field]");
    if (attempted || field?.hasAttribute("data-invalid")) {
      show(el.name, check(el.name));
      if (attempted && summary && !summary.hidden) renderSummary(validateAll());
    }
  };

  const onSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    if (busy) return;
    attempted = true;
    if (status) status.textContent = "";
    const honey = form.querySelector<HTMLInputElement>("[data-honeypot] input");
    const problems = validateAll();
    renderSummary(problems);
    if (problems.length) {
      summary?.focus();
      return;
    }
    const values = valuesOf(form);
    if (honey && honey.value) { opts.done("sent", values); return; }
    busy = true;
    form.setAttribute("aria-busy", "true");
    submitBtn?.setAttribute("data-state", "loading");
    if (submitBtn) submitBtn.disabled = true;
    try {
      const outcome = await opts.submit(values);
      opts.done(outcome, values);
    } catch {
      if (status) {
        status.textContent = form.dataset.msgFailed
          || "We could not send this. Check your connection and try again, or call us.";
        status.setAttribute("data-tone", "error");
      }
    } finally {
      busy = false;
      form.removeAttribute("aria-busy");
      submitBtn?.removeAttribute("data-state");
      if (submitBtn) submitBtn.disabled = false;
    }
  };

  form.addEventListener("focusout", onBlur);
  form.addEventListener("input", onChange);
  form.addEventListener("change", onChange);
  form.addEventListener("submit", onSubmit);
  return () => {
    form.removeEventListener("focusout", onBlur);
    form.removeEventListener("input", onChange);
    form.removeEventListener("change", onChange);
    form.removeEventListener("submit", onSubmit);
  };
}

/**
  Send values to an endpoint as JSON, or, with no endpoint, open the guest's email app with the
  message written out. Rejects on a network error, a timeout (15 s) or a non-2xx response.
*/
export async function send(opts: {
  endpoint: string;
  email: string;
  subject: string;
  lines: string[];
  payload: Record<string, unknown>;
}): Promise<"sent" | "mailto"> {
  if (opts.endpoint) {
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 15_000);
    try {
      const res = await fetch(opts.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(opts.payload),
        signal: ctrl.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return "sent";
    } finally {
      window.clearTimeout(timer);
    }
  }
  const href = `mailto:${opts.email}?subject=${encodeURIComponent(opts.subject)}&body=${encodeURIComponent(opts.lines.join("\n"))}`;
  window.location.href = href;
  return "mailto";
}

/** A live "120 of 500 characters" count under a textarea. */
export function characterCount(el: HTMLTextAreaElement, out: HTMLElement): void {
  const max = Number(el.getAttribute("maxlength")) || 0;
  const render = () => {
    const n = el.value.length;
    out.textContent = `${n} of ${max} characters`;
    out.toggleAttribute("data-near", max > 0 && n > max * 0.9);
  };
  el.addEventListener("input", render);
  render();
}

/** Swap the form for its success panel and move focus to the panel's heading. */
export function showSuccess(form: HTMLFormElement, panel: HTMLElement, variant: "sent" | "mailto"): void {
  for (const v of panel.querySelectorAll<HTMLElement>("[data-variant]")) v.hidden = v.dataset.variant !== variant;
  form.hidden = true;
  panel.hidden = false;
  panel.querySelector<HTMLElement>("[data-variant]:not([hidden]) h2, h2")?.focus();
}

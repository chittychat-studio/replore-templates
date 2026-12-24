/*
  forms.ts: the assessment and call-back forms. Checks entries in the browser, then posts to
  the endpoint in the form's action (set in content.ts `forms`). With no action set, the form
  runs in demo mode: it checks entries and shows the sent state, and sends nothing.

  States: idle, invalid (messages under each field, focus on the first), sending (button busy),
  sent (confirmation, form cleared), failed (message, entries kept). Preview the failed state
  with ?form=error in the address bar.

  Without script, the browser's own required and type checks apply and the form posts
  normally to its action.
*/

type FieldCheck = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => string;

const checks: Record<string, FieldCheck> = {
  required: (el) => (el.value.trim() ? "" : `Enter ${el.dataset.label ?? "this"}.`),
  email: (el) =>
    !el.value.trim() ? "Enter your work email." : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim()) ? "" : "Enter an email address like name@company.com.",
  phone: (el) => {
    const digits = el.value.replace(/[^\d]/g, "");
    return !el.value.trim() ? "Enter a phone number we can call." : digits.length >= 7 ? "" : "Enter a full phone number, with the area code.";
  },
  choice: (el) => (el.value ? "" : `Choose ${el.dataset.label ?? "an option"}.`),
};

export function initForm(form: HTMLFormElement) {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const label = button.querySelector<HTMLElement>("[data-label]");
  const status = form.querySelector<HTMLElement>("[data-status]")!;
  const success = form.dataset.success ?? "Sent.";
  const fields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("[data-check]"));
  form.noValidate = true;

  const setError = (el: HTMLElement, message: string) => {
    const id = `${el.id}-error`;
    let box = document.getElementById(id);
    if (message) {
      if (!box) {
        box = document.createElement("p");
        box.id = id;
        box.className = "form-error";
        el.closest(".form-item")?.append(box);
      }
      box.textContent = message;
      el.setAttribute("aria-invalid", "true");
      const described = (el.getAttribute("aria-describedby") ?? "").split(" ").filter(Boolean);
      if (!described.includes(id)) el.setAttribute("aria-describedby", [...described, id].join(" "));
    } else {
      box?.remove();
      el.removeAttribute("aria-invalid");
      const described = (el.getAttribute("aria-describedby") ?? "").split(" ").filter((d) => d && d !== id);
      if (described.length) el.setAttribute("aria-describedby", described.join(" "));
      else el.removeAttribute("aria-describedby");
    }
  };

  const check = (el: (typeof fields)[number]) => {
    const message = checks[el.dataset.check ?? "required"]?.(el) ?? "";
    setError(el, message);
    return !message;
  };

  // Errors appear on submit, then update as the person fixes them, never while they first type.
  fields.forEach((el) => {
    el.addEventListener("input", () => { if (el.getAttribute("aria-invalid")) check(el); });
    el.addEventListener("change", () => { if (el.getAttribute("aria-invalid")) check(el); });
  });

  const show = (kind: "ok" | "error" | "", text: string) => {
    status.hidden = !text;
    status.dataset.kind = kind;
    status.textContent = text;
  };

  const busy = (on: boolean) => {
    button.setAttribute("aria-busy", String(on));
    button.disabled = on;
    if (label) label.textContent = on ? "Sending" : (button.dataset.idle ?? label.textContent);
    button.querySelector(".spinner")?.toggleAttribute("hidden", !on);
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    show("", "");
    const bad = fields.filter((el) => !check(el));
    if (bad.length) {
      show("error", bad.length === 1 ? "One entry needs a fix before we can send this." : `${bad.length} entries need a fix before we can send this.`);
      bad[0]!.focus();
      return;
    }
    busy(true);
    const forceError = new URLSearchParams(location.search).get("form") === "error";
    try {
      const action = form.getAttribute("action");
      if (forceError) throw new Error("preview");
      if (action) {
        const res = await fetch(action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        await new Promise((r) => setTimeout(r, 900)); // demo mode: the sending state, then sent
      }
      form.reset();
      show("ok", success);
      status.focus();
    } catch {
      show("error", form.dataset.failure ?? "That did not send. Check your connection and try again.");
      status.focus();
    } finally {
      busy(false);
    }
  });
}

document.querySelectorAll<HTMLFormElement>("[data-form]").forEach(initForm);

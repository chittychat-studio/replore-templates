/*
  subscribe.ts: the incident-updates form on the status page. States: invalid, sending, sent and
  failed, each announced in the status line under the field.

  Demo mode: until you set SUBSCRIBE_ENDPOINT, nothing is sent; the form waits briefly and shows
  the "sent" state. Add ?fail to the page URL to see the failed state.
  To connect your email service, set SUBSCRIBE_ENDPOINT to a URL that accepts a JSON POST
  { "email": "..." } and answers 2xx on success.
*/
import { status } from "../content";

const SUBSCRIBE_ENDPOINT = "";

const form = document.querySelector<HTMLFormElement>("[data-subscribe]");
const input = form?.querySelector<HTMLInputElement>('input[type="email"]');
const button = form?.querySelector<HTMLButtonElement>('button[type="submit"]');
const label = button?.querySelector<HTMLElement>("[data-label]");
const msg = form?.querySelector<HTMLElement>("[data-msg]");
const copy = status.subscribe;

const say = (text: string, tone?: "error" | "ok") => {
  if (!msg) return;
  msg.textContent = text;
  if (tone) msg.dataset.tone = tone; else delete msg.dataset.tone;
};
const busy = (on: boolean) => {
  if (!button) return;
  button.disabled = on;
  button.setAttribute("aria-busy", String(on));
  if (label) label.textContent = on ? copy.busy : copy.button;
};

async function send(email: string): Promise<boolean> {
  if (!SUBSCRIBE_ENDPOINT) {
    await new Promise((r) => setTimeout(r, 900));
    return !new URLSearchParams(location.search).has("fail");
  }
  try {
    const res = await fetch(SUBSCRIBE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!input) return;
  const email = input.value.trim();
  if (!input.checkValidity() || !email) {
    input.setAttribute("aria-invalid", "true");
    say(copy.invalid, "error");
    input.focus();
    return;
  }
  input.removeAttribute("aria-invalid");
  busy(true);
  say(copy.busy + "...");
  const ok = await send(email);
  busy(false);
  if (ok) { say(copy.done, "ok"); form.reset(); }
  else say(copy.failed, "error");
});

input?.addEventListener("input", () => {
  if (input.getAttribute("aria-invalid") === "true" && input.checkValidity()) {
    input.removeAttribute("aria-invalid");
    say("");
  }
});

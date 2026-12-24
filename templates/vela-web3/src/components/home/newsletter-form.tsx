"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { closing } from "@/content/site";

type State = "idle" | "sending" | "done" | "error";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/*
  The newsletter form with every state: empty and invalid input (said in words, linked to the
  field), sending (button disabled, label changes), and done. It does not send anything: connect
  `submit` to your email provider. See README, "Customising".
*/
async function submit(email: string) {
  // Replace with a request to your provider, for example:
  // await fetch("/api/subscribe", { method: "POST", body: JSON.stringify({ email }) });
  void email;
  await new Promise((r) => setTimeout(r, 700));
}

export function NewsletterForm() {
  const f = closing.form;
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const id = useId();

  const fail = (msg: string) => {
    setError(msg);
    setState("error");
    input.current?.focus();
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = input.current?.value.trim() ?? "";
    if (!value) return fail(f.errorEmpty);
    if (!EMAIL.test(value)) return fail(f.errorInvalid);
    setError("");
    setState("sending");
    try {
      await submit(value);
      setState("done");
    } catch {
      fail("We could not subscribe you just now. Try again in a minute.");
    }
  };

  if (state === "done") {
    return (
      <p role="status" className="text-[1.125rem] font-semibold">
        {f.success}
      </p>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit}>
      <label htmlFor={`${id}-email`} className="block font-semibold">
        {f.label}
      </label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <input
          ref={input}
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={f.placeholder}
          className="form-input"
          aria-invalid={state === "error" ? "true" : undefined}
          aria-describedby={`${id}-msg`}
          onInput={() => {
            if (state === "error") {
              setState("idle");
              setError("");
            }
          }}
        />
        <button type="submit" className="btn btn-primary shrink-0" disabled={state === "sending"} aria-disabled={state === "sending"}>
          {state === "sending" ? "Subscribing" : f.button}
        </button>
      </div>
      <p id={`${id}-msg`} className={error ? "form-msg-error mt-3 text-caption" : "mt-3 text-caption text-field-muted"} aria-live="polite">
        {error || f.privacy}
      </p>
    </form>
  );
}

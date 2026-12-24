"use client";
/*
  Newsletter sign-up on the accent field. If store.newsletterEndpoint is set, the address is
  posted there (most email tools accept a plain form post); otherwise the form only shows its
  success state, so the template never pretends to send anything anywhere.
*/
import { useId, useState } from "react";
import { home, store } from "@/config/store";

type Status = "idle" | "sending" | "done" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Newsletter() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setError("Enter an email address like name@example.com.");
      setStatus("error");
      return;
    }
    setError("");
    setStatus("sending");
    if (store.newsletterEndpoint) {
      try {
        const res = await fetch(store.newsletterEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ email: email.trim() }),
        });
        if (!res.ok) throw new Error(String(res.status));
      } catch {
        setError("That did not go through. Check your connection and try again.");
        setStatus("error");
        return;
      }
    }
    setStatus("done");
  }

  return (
    <section
      id="newsletter"
      aria-labelledby={`${id}-title`}
      className="section-gap--tight bg-accent text-accent-ink [--focus:var(--accent-ink)]"
    >
      <div className="shell grid gap-(--space-l) lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <h2 id={`${id}-title`}>{home.newsletter.title}</h2>
          <p className="mt-(--space-s) max-w-[44ch] text-intro">{home.newsletter.body}</p>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          {status === "done" ? (
            <p role="status" className="text-intro font-semibold">
              {home.newsletter.success}
            </p>
          ) : (
            <form noValidate onSubmit={submit} className="form-field">
              <label htmlFor={`${id}-email`}>Email address</label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id={`${id}-email`}
                  className="input"
                  type="email"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={status === "error"}
                  aria-describedby={error ? `${id}-error` : undefined}
                />
                <button type="submit" className="button button--on-field" disabled={status === "sending"}>
                  {status === "sending" ? "Subscribing" : home.newsletter.button}
                </button>
              </div>
              {error && (
                <p id={`${id}-error`} className="font-semibold" role="alert">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

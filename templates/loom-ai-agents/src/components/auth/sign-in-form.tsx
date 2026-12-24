"use client";

import { useId, useRef, useState } from "react";
import { auth, site } from "@/config/site";

type Errors = { email?: string; password?: string; form?: string };

/**
 * Replace this with your auth provider's call. It receives the checked values and should
 * throw on failure; the form shows the pending and error states for you.
 */
async function submitToProvider(values: { email: string; password: string }): Promise<void> {
  void values; // sent nowhere until you connect a provider
  await new Promise((r) => setTimeout(r, 900));
  throw new Error(auth.errors.service);
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Email and password, validated on submit and then live; pending and error states included. */
export function SignInForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [tried, setTried] = useState(false);
  const emailId = useId();
  const passwordId = useId();
  const form = useRef<HTMLFormElement>(null);

  const check = (data: FormData): Errors => {
    const next: Errors = {};
    if (!EMAIL.test(String(data.get("email") || "").trim())) next.email = auth.errors.email;
    if (!String(data.get("password") || "")) next.password = auth.errors.password;
    return next;
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTried(true);
    const data = new FormData(e.currentTarget);
    const next = check(data);
    setErrors(next);
    if (next.email || next.password) {
      const first = next.email ? emailId : passwordId;
      document.getElementById(first)?.focus();
      return;
    }
    setPending(true);
    try {
      await submitToProvider({ email: String(data.get("email")).trim(), password: String(data.get("password")) });
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : auth.errors.service });
    } finally {
      setPending(false);
    }
  };

  const onChange = () => {
    if (tried && form.current) setErrors((prev) => ({ ...check(new FormData(form.current!)), form: prev.form }));
  };

  return (
    <form ref={form} noValidate onSubmit={onSubmit} onChange={onChange} className="grid gap-5" aria-busy={pending}>
      {errors.form ? (
        <p role="alert" className="arrive rounded-panel bg-surface p-4 text-[0.9375rem]">
          <span className="mr-1.5 font-semibold text-danger">Not signed in.</span>
          {errors.form}
        </p>
      ) : null}

      <div className="grid gap-2">
        <label htmlFor={emailId} className="font-semibold">
          {auth.email}
        </label>
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          className="input aria-invalid:border-danger"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? `${emailId}-error` : undefined}
        />
        {errors.email ? (
          <p id={`${emailId}-error`} className="text-caption text-danger">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="grid gap-2">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor={passwordId} className="font-semibold">
            {auth.password}
          </label>
          <a href={`mailto:${site.email}?subject=${encodeURIComponent(auth.forgot)}`} className="link-quiet text-caption text-muted hover:text-ink">
            {auth.forgot}
          </a>
        </div>
        <input
          id={passwordId}
          name="password"
          type="password"
          autoComplete="current-password"
          className="input aria-invalid:border-danger"
          aria-invalid={errors.password ? true : undefined}
          aria-describedby={errors.password ? `${passwordId}-error` : undefined}
        />
        {errors.password ? (
          <p id={`${passwordId}-error`} className="text-caption text-danger">
            {errors.password}
          </p>
        ) : null}
      </div>

      <button type="submit" className="btn btn-ink mt-1 w-full" disabled={pending}>
        {pending ? (
          <>
            Signing in
            <span className="working-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </>
        ) : (
          auth.submit
        )}
      </button>
      <button
        type="button"
        className="btn btn-quiet w-full"
        disabled={pending}
        onClick={() => setErrors({ form: auth.errors.service })}
      >
        {auth.sso}
      </button>
    </form>
  );
}

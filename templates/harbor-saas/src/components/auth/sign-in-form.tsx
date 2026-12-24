"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { signIn } from "@/config/site";

type Status = "idle" | "pending" | "error";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Sign in with validation, pending and error states. UI only: replace `submitToProvider` with
 * your auth provider's call.
 */
async function submitToProvider(email: string, password: string): Promise<void> {
  void email;
  void password;
  await new Promise((r) => setTimeout(r, 900));
  throw new Error("not connected");
}

export function SignInForm() {
  const id = useId();
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "").trim();
    const password = String(data.get("password") || "");
    const next: typeof errors = {};
    if (!EMAIL.test(email)) next.email = signIn.errors.email;
    if (password.length < 8) next.password = signIn.errors.password;
    setErrors(next);
    if (next.email || next.password) {
      document.getElementById(next.email ? `${id}-email` : `${id}-password`)?.focus();
      return;
    }
    setStatus("pending");
    try {
      await submitToProvider(email, password);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-5">
      {status === "error" ? (
        <div role="alert" className="arrive rounded-(--radius-m) bg-danger-wash p-4 text-[0.9375rem] text-danger">
          <p>
            {signIn.errors.server}{" "}
            <Link href={signIn.demo.href} className="font-semibold">
              {signIn.demo.label}
            </Link>
          </p>
        </div>
      ) : null}
      <div>
        <label htmlFor={`${id}-email`} className="control-label">
          {signIn.emailLabel}
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          placeholder={signIn.emailPlaceholder}
          className="control"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? `${id}-email-err` : undefined}
        />
        {errors.email ? (
          <p id={`${id}-email-err`} className="control-error">
            {errors.email}
          </p>
        ) : null}
      </div>
      <div>
        <label htmlFor={`${id}-password`} className="control-label">
          {signIn.passwordLabel}
        </label>
        <input
          id={`${id}-password`}
          name="password"
          type="password"
          autoComplete="current-password"
          className="control"
          aria-invalid={errors.password ? true : undefined}
          aria-describedby={errors.password ? `${id}-password-err` : undefined}
        />
        {errors.password ? (
          <p id={`${id}-password-err`} className="control-error">
            {errors.password}
          </p>
        ) : null}
      </div>
      <button type="submit" className="btn btn-primary w-full" disabled={status === "pending"} aria-disabled={status === "pending"}>
        {status === "pending" ? (
          <>
            <span className="skeleton size-3! rounded-full!" aria-hidden="true" />
            {signIn.pending}
          </>
        ) : (
          signIn.submit
        )}
      </button>
      <Link href={signIn.demo.href} className="btn btn-quiet w-full">
        {signIn.demo.label}
      </Link>
    </form>
  );
}

"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { auth } from "@/config/site";
import { Alert, Check, Key, Spinner } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/*
  Sign in and sign up forms: UI only. Validation, focus handling, pending and error states all
  work, but a valid submit is NOT sent anywhere: it ends in a notice that the form is not
  connected yet.

  To wire it up, replace `submitToProvider` below with a call to your auth provider (Auth.js,
  Clerk, Supabase, your own API route) and route the user on success.
*/

type Mode = "sign-in" | "sign-up";
type Field = "name" | "email" | "password" | "workspace" | "region";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(mode: Mode, v: Values): Errors {
  const e: Errors = {};
  if (mode === "sign-up" && !v.name.trim()) e.name = auth.errors.name;
  if (!EMAIL.test(v.email.trim())) e.email = auth.errors.email;
  if (v.password.length < 12) e.password = auth.errors.password;
  if (mode === "sign-up" && !v.workspace.trim()) e.workspace = auth.errors.workspace;
  return e;
}

async function submitToProvider(mode: Mode, values: Values): Promise<void> {
  // Not connected. This pause only lets you see the pending state.
  void mode;
  void values;
  await new Promise((r) => setTimeout(r, 700));
}

export function AuthForm({ mode }: { mode: Mode }) {
  const copy = mode === "sign-in" ? auth.signIn : auth.signUp;
  const [values, setValues] = useState<Values>({ name: "", email: "", password: "", workspace: "", region: "eu" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "pending" | "notice">("idle");
  const [showPassword, setShowPassword] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const noticeId = useId();

  const set = (f: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const next = { ...values, [f]: e.target.value };
    setValues(next);
    // After the first submit, errors update as the person types, so they see each one clear.
    if (submitted) setErrors(validate(mode, next));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    const found = validate(mode, values);
    setErrors(found);
    const first = (Object.keys(found) as Field[])[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("pending");
    await submitToProvider(mode, values);
    setStatus("notice");
  }

  const pending = status === "pending";

  return (
    <div>
      <h1 className="text-[clamp(2.25rem,1.6rem+2.4vw,3.5rem)] leading-[1.02] tracking-[-0.04em]">{copy.title}</h1>
      <p className="mt-4 text-intro leading-[1.4] text-muted">{copy.lead}</p>

      <button
        type="button"
        className="btn btn-quiet mt-8 w-full"
        onClick={() => setStatus("notice")}
        aria-describedby={status === "notice" ? noticeId : undefined}
      >
        <Key size={18} />
        {copy.sso}
      </button>

      <p className="my-6 text-center text-caption text-muted">or with your email</p>

      <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-5" aria-describedby={status === "notice" ? noticeId : undefined}>
        {mode === "sign-up" ? (
          <TextField name="name" label={auth.fields.name} autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
        ) : null}
        <TextField
          name="email"
          type="email"
          label={auth.fields.email}
          autoComplete="email"
          inputMode="email"
          value={values.email}
          onChange={set("email")}
          error={errors.email}
        />
        <TextField
          name="password"
          type={showPassword ? "text" : "password"}
          label={auth.fields.password}
          autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
          value={values.password}
          onChange={set("password")}
          error={errors.password}
          hint={mode === "sign-up" ? auth.fields.passwordHint : undefined}
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-pressed={showPassword}
              className="rounded-full px-3 py-1.5 text-[0.875rem] font-semibold text-muted transition-colors hover:bg-surface hover:text-ink"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          }
          labelAside={
            mode === "sign-in" ? (
              <button type="button" onClick={() => setStatus("notice")} className="text-[0.9375rem] font-medium text-accent-text underline-offset-4 hover:underline">
                {auth.signIn.forgot}
              </button>
            ) : null
          }
        />
        {mode === "sign-up" ? (
          <>
            <TextField
              name="workspace"
              label={auth.fields.workspace}
              autoComplete="organization"
              value={values.workspace}
              onChange={set("workspace")}
              error={errors.workspace}
              hint={auth.fields.workspaceHint}
            />
            <div className="grid gap-2">
              <label htmlFor="field-region" className="font-semibold">
                {auth.fields.region}
              </label>
              <select
                id="field-region"
                name="region"
                value={values.region}
                onChange={set("region")}
                aria-describedby="field-region-hint"
                className="input min-h-12 rounded-xl"
              >
                {auth.signUp.regions.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
              <p id="field-region-hint" className="text-caption text-muted">
                {auth.fields.regionHint}
              </p>
            </div>
          </>
        ) : null}

        <button type="submit" className="btn btn-primary mt-2 w-full" disabled={pending}>
          {pending ? (
            <>
              <Spinner size={18} />
              {auth.pending}
            </>
          ) : (
            copy.submit
          )}
        </button>

        {mode === "sign-up" ? <p className="text-caption text-muted">{auth.signUp.terms}</p> : null}
      </form>

      <div role="status" id={noticeId} className="mt-6">
        {status === "notice" ? (
          <p className="arrive flex items-start gap-3 rounded-2xl bg-surface p-4">
            <Check size={20} className="mt-0.5 shrink-0 text-accent-text" />
            <span>{auth.notWired}</span>
          </p>
        ) : null}
      </div>

      <p className="mt-8 text-muted">
        {copy.switchText}{" "}
        <Link href={copy.switchLink.href} className="font-semibold text-ink">
          {copy.switchLink.label}
        </Link>
      </p>
    </div>
  );
}

function TextField({
  name,
  label,
  error,
  hint,
  trailing,
  labelAside,
  ...input
}: {
  name: Field;
  label: string;
  error?: string;
  hint?: string;
  trailing?: React.ReactNode;
  labelAside?: React.ReactNode;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "name">) {
  const id = `field-${name}`;
  const describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className="grid gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="font-semibold">
          {label}
        </label>
        {labelAside}
      </div>
      <div className="relative">
        <input
          id={id}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            "input min-h-12 rounded-xl transition-[border-color] duration-200",
            trailing ? "pr-20" : undefined,
            error && "border-danger",
          )}
          {...input}
        />
        {trailing ? <div className="absolute inset-y-0 right-1.5 flex items-center">{trailing}</div> : null}
      </div>
      {hint ? (
        <p id={`${id}-hint`} className="text-caption text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="arrive flex items-center gap-1.5 text-[0.9375rem] font-medium text-danger">
          <Alert size={16} className="shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

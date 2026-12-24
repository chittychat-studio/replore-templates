"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { app, members } from "@/config/site";
import type { Member } from "@/config/types";
import { cn } from "@/lib/cn";

type Status = "idle" | "saving" | "saved";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Workspace settings with validation and saving states, notifications, and the team list with an
 * invite. UI only: replace `save` with your API call.
 */
export function SettingsForm() {
  const s = app.settings;
  const id = useId();
  const [name, setName] = useState(app.workspace);
  const [nameError, setNameError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [team, setTeam] = useState<Member[]>(members);
  const [invite, setInvite] = useState("");
  const [inviteError, setInviteError] = useState("");

  useEffect(() => {
    if (status !== "saving") return;
    const t = window.setTimeout(() => setStatus("saved"), 900);
    return () => window.clearTimeout(t);
  }, [status]);

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setNameError(s.nameError);
      document.getElementById(`${id}-name`)?.focus();
      return;
    }
    setNameError("");
    setStatus("saving");
  };

  const addMember = (e: FormEvent) => {
    e.preventDefault();
    const email = invite.trim();
    if (!EMAIL.test(email)) {
      setInviteError(s.emailError);
      return;
    }
    setInviteError("");
    setTeam((t) => [...t, { name: email.split("@")[0], email, role: "Viewer", site: "All sites" }]);
    setInvite("");
  };

  return (
    <div className="grid max-w-3xl gap-3">
      <form onSubmit={save} noValidate className="ui-panel grid gap-6 p-5 sm:p-6" aria-labelledby={`${id}-ws`}>
        <h2 id={`${id}-ws`} className="font-body text-[1.0625rem] font-semibold tracking-normal">
          {s.workspaceTitle}
        </h2>
        <div>
          <label htmlFor={`${id}-name`} className="control-label">
            {s.workspaceLabel}
          </label>
          <input
            id={`${id}-name`}
            className="control"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setStatus("idle");
            }}
            aria-invalid={nameError ? true : undefined}
            aria-describedby={nameError ? `${id}-name-err` : undefined}
          />
          {nameError ? (
            <p id={`${id}-name-err`} className="control-error">
              {nameError}
            </p>
          ) : null}
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-cutoff`} className="control-label">
              {s.cutoffLabel}
            </label>
            <input id={`${id}-cutoff`} type="time" className="control ui-num" defaultValue="15:30" aria-describedby={`${id}-cutoff-hint`} onChange={() => setStatus("idle")} />
            <p id={`${id}-cutoff-hint`} className="control-hint">
              {s.cutoffHint}
            </p>
          </div>
          <div>
            <label htmlFor={`${id}-tz`} className="control-label">
              {s.timezoneLabel}
            </label>
            <select id={`${id}-tz`} className="control" defaultValue={s.timezones[0]} onChange={() => setStatus("idle")}>
              {s.timezones.map((tz) => (
                <option key={tz}>{tz}</option>
              ))}
            </select>
          </div>
        </div>

        <fieldset className="grid gap-4">
          <legend className="font-body text-[1.0625rem] font-semibold">{s.notifyTitle}</legend>
          {s.notify.map((n, i) => (
            <div key={n.id} className="flex items-start justify-between gap-6">
              <label htmlFor={`${id}-${n.id}`} className="grid gap-0.5">
                <span className="font-semibold">{n.label}</span>
                <span className="text-[0.8125rem] text-muted">{n.hint}</span>
              </label>
              <input id={`${id}-${n.id}`} type="checkbox" role="switch" className="toggle mt-0.5" defaultChecked={i < 2} onChange={() => setStatus("idle")} />
            </div>
          ))}
        </fieldset>

        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className="btn btn-primary btn-sm" disabled={status === "saving"} aria-disabled={status === "saving"}>
            {status === "saving" ? s.saving : s.save}
          </button>
          <p role="status" aria-live="polite" className="text-[0.875rem] text-muted">
            {status === "saved" ? (
              <span className="arrive inline-flex items-center gap-1.5 text-ok">
                {s.saved}
              </span>
            ) : null}
          </p>
        </div>
      </form>

      <section className="ui-panel p-5 sm:p-6" aria-labelledby={`${id}-team`}>
        <h2 id={`${id}-team`} className="font-body text-[1.0625rem] font-semibold tracking-normal">
          {s.teamTitle}
        </h2>
        <ul role="list" className="mt-3 grid">
          {team.map((m, i) => (
            <li key={m.email} className={cn("flex flex-wrap items-center gap-x-4 gap-y-1 py-3", i > 0 && "border-t border-line", i >= members.length && "arrive")}>
              <span className="grid size-9 shrink-0 place-items-center rounded-(--radius-m) bg-surface text-[0.8125rem] font-bold" aria-hidden="true">
                {m.name.slice(0, 1).toUpperCase()}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{m.name}</span>
                <span className="block truncate text-[0.8125rem] text-muted">{m.email}</span>
              </span>
              <span className="text-[0.8125rem] text-muted">{m.site}</span>
              <span className="chip chip-plain">{m.role}</span>
            </li>
          ))}
        </ul>
        <form onSubmit={addMember} noValidate className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-start">
          <div className="flex-1">
            <label htmlFor={`${id}-invite`} className="sr-only">
              {s.inviteLabel}
            </label>
            <input
              id={`${id}-invite`}
              type="email"
              className="control"
              placeholder="name@company.com"
              value={invite}
              onChange={(e) => setInvite(e.target.value)}
              aria-invalid={inviteError ? true : undefined}
              aria-describedby={inviteError ? `${id}-invite-err` : undefined}
            />
            {inviteError ? (
              <p id={`${id}-invite-err`} className="control-error">
                {inviteError}
              </p>
            ) : null}
          </div>
          <button type="submit" className="btn btn-ink btn-sm min-h-11">
            {s.invite}
          </button>
        </form>
      </section>
    </div>
  );
}

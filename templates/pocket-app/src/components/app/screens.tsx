/*
  screens.tsx: the five Sundial app screens, built in HTML and CSS at a logical 390 x 844
  (an iPhone 14/15/16 screen). Every size is in "screen points" through var(--p), so the same
  markup renders crisply in the 3D phone, in the flat phone frames and at any width.
  Styles: src/app/app-screens.css. Data: the `app` block in src/config/site.ts.

  These are pictures of an app, not controls on the page: the containers that hold them mark
  them inert and aria-hidden, and give a short text description instead. So nothing here is a
  real button or link.
*/
import type { ReactNode } from "react";
import type { ScreenId } from "@/config/site";
import { site } from "@/config/site";
import { jars, lookBack, money, weekState, defaultWeekly } from "@/lib/app-data";
import {
  Battery,
  ChevronLeft,
  ChevronRight,
  ClockIcon,
  Signal,
  SundialMark,
  TabJars,
  TabLookBack,
  TabSettings,
  TabWeek,
  Wifi,
} from "@/components/icons";

type Tab = "week" | "jars" | "look-back" | "settings";

function StatusBar() {
  return (
    <div className="ap-status">
      <span className="ap-clock">{site.app.clock}</span>
      <span className="ap-island" />
      <span className="ap-status-icons">
        <Signal className="ap-si ap-si--signal" />
        <Wifi className="ap-si ap-si--wifi" />
        <Battery className="ap-si ap-si--battery" />
      </span>
    </div>
  );
}

function TabBar({ active }: { active: Tab }) {
  const tabs: { id: Tab; label: string; icon: ReactNode }[] = [
    { id: "week", label: "Week", icon: <TabWeek /> },
    { id: "jars", label: "Jars", icon: <TabJars /> },
    { id: "look-back", label: "Look back", icon: <TabLookBack /> },
    { id: "settings", label: "Settings", icon: <TabSettings /> },
  ];
  return (
    <div className="ap-tabs">
      {tabs.map((t) => (
        <span key={t.id} className="ap-tab" data-active={t.id === active ? "" : undefined}>
          {t.icon}
          <span>{t.label}</span>
        </span>
      ))}
    </div>
  );
}

function HomeIndicator() {
  return <span className="ap-indicator" />;
}

function Switch({ on }: { on: boolean }) {
  return <span className="ap-switch" data-on={on ? "" : undefined} />;
}

/* Home: this week -------------------------------------------------------------------------- */

export function HomeScreen({ weekly = defaultWeekly }: { weekly?: number }) {
  const w = weekState(weekly);
  return (
    <div className="ap" data-screen="home">
      <StatusBar />
      <div className="ap-body">
        <header className="ap-head">
          <p className="ap-title">This week</p>
          <p className="ap-sub">{w.label}</p>
        </header>

        <section className="ap-card ap-left">
          <div className="ap-row ap-row--meta">
            <span>{w.over ? "Over this week" : "Left to spend"}</span>
            <span>of {money(w.number)}</span>
          </div>
          <p className="ap-big" data-over={w.over ? "" : undefined}>
            {money(Math.abs(w.left))}
          </p>
          <p className="ap-note">
            {w.over
              ? "Next Sunday's look back will show where it went."
              : `About ${money(w.perDay)} a day for ${w.daysLeft} ${w.daysLeft === 1 ? "day" : "days"}`}
          </p>
          <div className="ap-track" aria-hidden="true">
            <span className="ap-fill" style={{ width: `${(w.spentShare * 100).toFixed(1)}%` }} />
          </div>
          <div className="ap-row ap-row--small">
            <span>{money(w.spent)} spent</span>
            <span>{money(w.number)}</span>
          </div>
        </section>

        <section className="ap-card ap-days">
          <p className="ap-card-title">Spent each day</p>
          <div className="ap-bars">
            {w.byDay.map((v, i) => (
              <div className="ap-day" key={i} data-today={i === w.today ? "" : undefined} data-future={v === null ? "" : undefined}>
                <span className="ap-day-amt">{v === null ? "" : money(v)}</span>
                <span className="ap-day-col">
                  <span
                    className="ap-day-bar"
                    style={{ height: v === null ? undefined : `${Math.max(6, (v / w.maxDay) * 100).toFixed(1)}%` }}
                  />
                </span>
                <span className="ap-day-letter">{site.app.dayLetters[i]}</span>
              </div>
            ))}
          </div>
        </section>

        <p className="ap-section">Set aside for bills</p>
        <section className="ap-group">
          {site.app.bills.map((b) => (
            <div className="ap-cell" key={b.name}>
              <span className="ap-cell-main">
                <span>{b.name}</span>
                <span className="ap-cell-sub">{b.due}</span>
              </span>
              <span className="ap-cell-value">{money(b.amount)}</span>
            </div>
          ))}
        </section>
      </div>
      <TabBar active="week" />
      <HomeIndicator />
    </div>
  );
}

/* Detail: one jar -------------------------------------------------------------------------- */

export function DetailScreen() {
  const jar = jars()[0];
  return (
    <div className="ap" data-screen="detail">
      <StatusBar />
      <div className="ap-nav">
        <span className="ap-nav-back">
          <ChevronLeft />
          Jars
        </span>
        <span className="ap-nav-action">Edit</span>
      </div>
      <div className="ap-body ap-body--nav">
        <header className="ap-head">
          <p className="ap-title">{jar.name}</p>
          <p className="ap-sub">{money(jar.weekly)} every Sunday</p>
        </header>

        <section className="ap-card">
          <p className="ap-big ap-big--jar">
            {money(jar.saved)}
            <span className="ap-of"> of {money(jar.goal)}</span>
          </p>
          <div className="ap-track ap-track--thick" aria-hidden="true">
            <span className="ap-fill ap-fill--sun" style={{ width: `${(jar.share * 100).toFixed(1)}%` }} />
          </div>
          <div className="ap-row ap-row--small">
            <span>{Math.round(jar.share * 100)}% saved</span>
            <span>{money(jar.remaining)} to go</span>
          </div>
        </section>

        <section className="ap-card ap-statement">
          <ClockIcon className="ap-statement-icon" />
          <p>
            At {money(jar.weekly)} a week you reach it on <strong>{jar.arrives}</strong>.
          </p>
        </section>

        <p className="ap-section">Moves</p>
        <section className="ap-group">
          {jar.moves.map((m) => (
            <div className="ap-cell" key={m.date}>
              <span className="ap-cell-main">
                <span>{m.date}</span>
                <span className="ap-cell-sub">Weekly move</span>
              </span>
              <span className="ap-cell-value ap-plus">+{money(m.amount)}</span>
            </div>
          ))}
        </section>
      </div>
      <span className="ap-cta">Move money</span>
      <HomeIndicator />
    </div>
  );
}

/* Stats: look back ------------------------------------------------------------------------- */

export function StatsScreen({ weekly = defaultWeekly }: { weekly?: number }) {
  const lb = lookBack(weekly);
  const maxCat = Math.max(1, ...lb.categories.map((c) => c.amount));
  return (
    <div className="ap" data-screen="stats">
      <StatusBar />
      <div className="ap-body">
        <header className="ap-head ap-head--tight">
          <p className="ap-title">Look back</p>
        </header>
        <div className="ap-segment">
          <span data-active="">Week</span>
          <span>Month</span>
          <span>Year</span>
        </div>

        <section className="ap-card">
          <p className="ap-row ap-row--meta">
            <span>Last week, {lb.label}</span>
          </p>
          <p className="ap-big ap-big--mid">{money(lb.total)}</p>
          <p className="ap-note">
            spent, {money(lb.difference)} {lb.under ? "under" : "over"} your {money(lb.number)}
          </p>
          <p className="ap-finding">
            <span className="ap-finding-dot" />
            {lb.finding}
          </p>
        </section>

        <section className="ap-card ap-cats">
          {lb.categories.map((c) => (
            <div className="ap-cat" key={c.name} data-over={c.over > 0 ? "" : undefined}>
              <span className="ap-cat-name">{c.name}</span>
              <span className="ap-cat-amt">{money(c.amount)}</span>
              <span className="ap-cat-track">
                <span className="ap-cat-bar" style={{ width: `${((c.amount / maxCat) * 100).toFixed(1)}%` }} />
              </span>
            </div>
          ))}
        </section>

        <section className="ap-card ap-history">
          <div className="ap-row">
            <span className="ap-card-title">Eight weeks</span>
            <span className="ap-row-muted">
              {lb.weeksUnder} of {lb.history.length} under
            </span>
          </div>
          <div className="ap-hist">
            <span className="ap-hist-line" style={{ bottom: `${((lb.number / lb.maxHistory) * 100).toFixed(1)}%` }}>
              <span>{money(lb.number)}</span>
            </span>
            {lb.history.map((h, i) => (
              <span
                className="ap-hist-bar"
                key={h.label}
                data-over={h.over ? "" : undefined}
                data-last={i === lb.history.length - 1 ? "" : undefined}
                style={{ height: `${((h.spent / lb.maxHistory) * 100).toFixed(1)}%` }}
              />
            ))}
          </div>
          <div className="ap-hist-labels">
            <span>{lb.history[0]?.label}</span>
            <span>{lb.history[lb.history.length - 1]?.label}</span>
          </div>
        </section>
      </div>
      <TabBar active="look-back" />
      <HomeIndicator />
    </div>
  );
}

/* Settings --------------------------------------------------------------------------------- */

export function SettingsScreen() {
  const s = site.app.settings;
  return (
    <div className="ap" data-screen="settings">
      <StatusBar />
      <div className="ap-body">
        <header className="ap-head ap-head--tight">
          <p className="ap-title">Settings</p>
        </header>

        <p className="ap-section">Check-in</p>
        <section className="ap-group">
          <div className="ap-cell">
            <span>Day</span>
            <span className="ap-cell-value ap-cell-value--muted">
              {s.day}
              <ChevronRight className="ap-chev" />
            </span>
          </div>
          <div className="ap-cell">
            <span>Time</span>
            <span className="ap-cell-value ap-cell-value--muted">
              {s.time}
              <ChevronRight className="ap-chev" />
            </span>
          </div>
        </section>

        <p className="ap-section">Notifications</p>
        <section className="ap-group">
          <div className="ap-cell">
            <span>{s.day} reminder</span>
            <Switch on />
          </div>
          <div className="ap-cell">
            <span>Daily nudges</span>
            <Switch on={false} />
          </div>
          <div className="ap-cell">
            <span>Bill alerts</span>
            <Switch on />
          </div>
        </section>
        <p className="ap-foot">A note two days before a bill leaves your account.</p>

        <p className="ap-section">Account</p>
        <section className="ap-group">
          <div className="ap-cell">
            <span>Linked accounts</span>
            <span className="ap-cell-value ap-cell-value--muted">
              {s.linkedAccounts}
              <ChevronRight className="ap-chev" />
            </span>
          </div>
          <div className="ap-cell">
            <span>Face ID lock</span>
            <Switch on />
          </div>
          <div className="ap-cell">
            <span>Export week as CSV</span>
            <ChevronRight className="ap-chev" />
          </div>
        </section>

        <section className="ap-group ap-group--gap">
          <div className="ap-cell">
            <span>Plan</span>
            <span className="ap-cell-value ap-cell-value--tint">
              {s.plan}
              <ChevronRight className="ap-chev" />
            </span>
          </div>
        </section>
      </div>
      <TabBar active="settings" />
      <HomeIndicator />
    </div>
  );
}

/* Onboarding ------------------------------------------------------------------------------- */

export function OnboardingScreen() {
  const o = site.app.onboarding;
  const days = site.app.dayLetters;
  return (
    <div className="ap ap--sun" data-screen="onboarding">
      <StatusBar />
      <div className="ap-body ap-onb">
        <SundialMark className="ap-onb-mark" />
        <p className="ap-onb-title">{o.title}</p>
        <p className="ap-onb-body">{o.body}</p>
        <p className="ap-onb-label">Your day</p>
        <div className="ap-onb-days">
          {days.map((d, i) => (
            <span key={i} data-active={i === days.length - 1 ? "" : undefined}>
              {d}
            </span>
          ))}
        </div>
        <p className="ap-onb-time">
          <ClockIcon className="ap-onb-clock" />
          Reminder at {o.time}
        </p>
        <div className="ap-onb-foot">
          <span className="ap-dots">
            <span data-active="" />
            <span />
            <span />
          </span>
          <span className="ap-onb-cta">Continue</span>
          <span className="ap-onb-link">I already have an account</span>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
}

/* Switch ------------------------------------------------------------------------------------ */

export function AppScreen({ id, weekly }: { id: ScreenId; weekly?: number }) {
  switch (id) {
    case "onboarding":
      return <OnboardingScreen />;
    case "home":
      return <HomeScreen weekly={weekly} />;
    case "detail":
      return <DetailScreen />;
    case "stats":
      return <StatsScreen weekly={weekly} />;
    case "settings":
      return <SettingsScreen />;
  }
}

/** A one-line description of each screen, for screen readers (the screens themselves are hidden). */
export function describeScreen(id: ScreenId, weekly: number = defaultWeekly): string {
  const w = weekState(weekly);
  const lb = lookBack(weekly);
  const jar = jars()[0];
  switch (id) {
    case "onboarding":
      return `Sundial welcome screen: pick your check-in day, ${site.app.settings.day} selected, reminder at ${site.app.onboarding.time}.`;
    case "home":
      return w.over
        ? `Sundial home screen: ${money(-w.left)} over this week's ${money(w.number)}.`
        : `Sundial home screen: ${money(w.left)} left of ${money(w.number)} this week, about ${money(w.perDay)} a day.`;
    case "detail":
      return `Sundial jar screen: ${jar.name}, ${money(jar.saved)} of ${money(jar.goal)} saved, arriving ${jar.arrives}.`;
    case "stats":
      return `Sundial look back screen: ${money(lb.total)} spent last week against ${money(lb.number)}. ${lb.finding}`;
    case "settings":
      return `Sundial settings screen: ${site.app.settings.day} reminder and bill alerts on, daily nudges off.`;
  }
}

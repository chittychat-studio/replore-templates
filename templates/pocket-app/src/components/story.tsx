"use client";
/*
  Story: the home page's first screen and its pinned feature section, as one composition.

  One 3D phone holds its place (sticky) while five steps scroll past it: the hero, then the four
  parts of the Sunday ritual. The step crossing the middle of the screen is active
  (engine/motion/pinned-story.js); the phone's screen swaps to that step's app screen and the
  phone turns toward the text being read. The section's colour moves from the sun field (hero)
  to the page ground (ritual) as you scroll in.

  The "set the number" step has a working calculator. Its result feeds the app screens, so the
  phone shows the visitor's own weekly number.
*/
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ChangeEvent } from "react";
import { site, type Pose, type ScreenId } from "@/config/site";
import { defaultWeekly, money, ratingSummary, weekState, weeklyNumber, count } from "@/lib/app-data";
import { AppScreen, describeScreen } from "@/components/app/screens";
import { PhoneStage } from "@/components/phone-stage";
import { StoreBadges } from "@/components/store-badges";
import { pinnedStory } from "@/engine/motion/pinned-story.js";
import type { SceneHandle } from "@/engine/three/runner.js";
import { Check } from "@/components/icons";

type Field = "takeHome" | "bills" | "savings";

const FIELDS: { id: Field; label: string; hint: string }[] = [
  { id: "takeHome", label: "Take-home pay", hint: "per month, after tax" },
  { id: "bills", label: "Bills", hint: "rent, phone, subscriptions" },
  { id: "savings", label: "Savings", hint: "what goes into jars" },
];

const NARROW = "(max-width: 63.99em)";

/** True below the two-column breakpoint. False during the server render. */
function useNarrow() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(NARROW);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(NARROW).matches,
    () => false,
  );
}

export function Story() {
  const section = useRef<HTMLElement>(null);
  const handle = useRef<SceneHandle | null>(null);
  const [active, setActive] = useState(0);
  const narrow = useNarrow();

  // Calculator: inputs are kept as typed text; the number is derived when all three are valid.
  const [values, setValues] = useState<Record<Field, string>>({
    takeHome: String(site.calculator.takeHome),
    bills: String(site.calculator.bills),
    savings: String(site.calculator.savings),
  });
  const parsed = useMemo(() => {
    const out = {} as Record<Field, number>;
    const bad: Field[] = [];
    for (const f of FIELDS) {
      const raw = values[f.id].replace(/[,\s$]/g, "");
      const n = raw === "" ? NaN : Number(raw);
      if (!Number.isFinite(n) || n < 0) bad.push(f.id);
      out[f.id] = n;
    }
    return { out, bad };
  }, [values]);
  const weekly = parsed.bad.length ? defaultWeekly : weeklyNumber(parsed.out.takeHome, parsed.out.bills, parsed.out.savings);
  const nothingLeft = !parsed.bad.length && weekly === 0;

  const steps: { screen: ScreenId; pose: Pose }[] = useMemo(
    () => [{ screen: "home", pose: site.heroPose }, ...site.ritual.map((r) => ({ screen: r.screen, pose: r.pose }))],
    [],
  );
  const basePose = steps[active]?.pose ?? site.heroPose;
  // On a phone the text sits below the 3D phone, so it tips forward toward it instead.
  const pose = useMemo(
    () => (narrow ? { yaw: basePose.yaw * 0.35, pitch: 7 + basePose.pitch * 0.5 } : basePose),
    [narrow, basePose],
  );

  const onHandle = useCallback((h: SceneHandle | null) => {
    handle.current = h;
  }, []);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    return pinnedStory(el, {
      onStep: (i) => setActive(i),
      onProgress: (p) => handle.current?.setProgress(p),
    });
  }, []);

  const onChange = (f: Field) => (e: ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [f]: e.target.value }));

  const rating = ratingSummary();
  const week = weekState(weekly);
  const [lookStep, numberStep, jarStep, closeStep] = site.ritual;

  return (
    <section ref={section} className="story" aria-labelledby="hero-title">
      {/* Step 0: the hero */}
      <div className="story__step story__hero" data-step>
        <div className="story__hero-inner">
          <h1 id="hero-title" className="display story__title">
            {site.hero.title}
          </h1>
          <p className="story__lead">{site.hero.lead}</p>
          <StoreBadges className="story__badges" />
          <dl className="proof">
            <div className="proof__item">
              <dt className="proof__label">average from {count(rating.total)} ratings</dt>
              <dd className="proof__value">
                <span data-count>{rating.average}</span>
              </dd>
            </div>
            {site.hero.proof.map((p) => (
              <div className="proof__item" key={p.label}>
                <dt className="proof__label">{p.label}</dt>
                <dd className="proof__value">
                  <span data-count>{p.value}</span>
                </dd>
              </div>
            ))}
          </dl>
          {site.showSampleNotes && <p className="sample-note">Sample figures. Replace them in src/config/site.ts.</p>}
        </div>
      </div>

      {/* The held stage */}
      <div className="story__stage">
        <PhoneStage pose={pose} label={describeScreen(steps[active]?.screen ?? "home", weekly)} onHandle={onHandle}>
          {steps.map((s, i) => (
            <div className="phone-slot" data-frame={i} key={i}>
              <AppScreen id={s.screen} weekly={weekly} />
            </div>
          ))}
        </PhoneStage>
      </div>

      {/* Steps 1 to 4: the Sunday ritual */}
      <article className="story__step" data-step id={lookStep.id}>
        <div className="story__copy">
          <h2 className="story__section-title">{site.ritualHeading}</h2>
          <h3 className="story__step-title">{lookStep.title}</h3>
          <p>{lookStep.body}</p>
          <StepPoints points={lookStep.points} />
        </div>
      </article>

      <article className="story__step" data-step id={numberStep.id}>
        <div className="story__copy">
          <h3 className="story__step-title">{numberStep.title}</h3>
          <p>{numberStep.body}</p>
          <form className="calc" onSubmit={(e) => e.preventDefault()} aria-describedby="calc-result" noValidate>
            <div className="calc__fields">
              {FIELDS.map((f) => {
                const invalid = parsed.bad.includes(f.id);
                return (
                  <div className="calc__field" key={f.id}>
                    <label htmlFor={`calc-${f.id}`}>
                      {f.label}
                      <span className="calc__hint">{f.hint}</span>
                    </label>
                    <div className="calc__input" data-invalid={invalid ? "" : undefined}>
                      <span aria-hidden="true">$</span>
                      <input
                        id={`calc-${f.id}`}
                        name={f.id}
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        enterKeyHint="done"
                        value={values[f.id]}
                        onChange={onChange(f.id)}
                        aria-invalid={invalid || undefined}
                        aria-describedby={invalid ? `calc-${f.id}-error` : undefined}
                      />
                    </div>
                    {invalid && (
                      <p className="calc__error" id={`calc-${f.id}-error`}>
                        Enter an amount of 0 or more.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="calc__result" id="calc-result">
              <output htmlFor="calc-takeHome calc-bills calc-savings" aria-live="polite">
                {parsed.bad.length ? (
                  <>Fix the highlighted amount to see your number.</>
                ) : nothingLeft ? (
                  <>Nothing left for the week yet. Sundial would suggest lowering savings first.</>
                ) : (
                  <>
                    <strong className="calc__figure">{money(weekly)}</strong> a week to spend.{" "}
                    {week.over
                      ? `This sample week is already ${money(-week.left)} over it.`
                      : `With this sample week's spending, ${money(week.left)} is left.`}
                  </>
                )}
              </output>
            </p>
          </form>
        </div>
      </article>

      <article className="story__step" data-step id={jarStep.id}>
        <div className="story__copy">
          <h3 className="story__step-title">{jarStep.title}</h3>
          <p>{jarStep.body}</p>
          <StepPoints points={jarStep.points} />
        </div>
      </article>

      <article className="story__step" data-step id={closeStep.id}>
        <div className="story__copy">
          <h3 className="story__step-title">{closeStep.title}</h3>
          <p>{closeStep.body}</p>
          <StepPoints points={closeStep.points} />
        </div>
      </article>
    </section>
  );
}

function StepPoints({ points }: { points: string[] }) {
  return (
    <ul className="points" role="list">
      {points.map((p) => (
        <li key={p}>
          <Check className="points__icon" />
          {p}
        </li>
      ))}
    </ul>
  );
}

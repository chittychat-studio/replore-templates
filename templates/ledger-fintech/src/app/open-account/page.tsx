import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/config/site";
import { OpenAccountForm, PlanFromQuery } from "@/components/open-account-form";
import { MotionRoot } from "@/components/motion-root";

export const metadata: Metadata = {
  title: "Open an account",
  description: site.openAccount.lead,
};

export default function OpenAccountPage() {
  const o = site.openAccount;
  return (
    <div className="shell open">
      <div className="open__intro">
        <h1 className="page-head__title">{o.title}</h1>
        <p className="page-head__lead">{o.lead}</p>
        <ol className="open__steps" role="list">
          {o.steps.map((s, i) => (
            <li key={s} aria-current={i === 0 ? "step" : undefined}>
              <span className="open__step-no" aria-hidden="true">
                {i + 1}
              </span>
              {s}
            </li>
          ))}
        </ol>
        {site.showSampleNotes && <p className="sample-note">Sample form: nothing you type is sent anywhere.</p>}
      </div>
      <div className="open__form">
        {/* The plan comes from ?plan= on the pricing links; static builds render the default first. */}
        <Suspense fallback={<OpenAccountForm />}>
          <PlanFromQuery />
        </Suspense>
      </div>
      <MotionRoot />
    </div>
  );
}

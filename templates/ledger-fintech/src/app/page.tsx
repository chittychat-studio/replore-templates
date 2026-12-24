/*
  Home: hero with the glass lens over the three pots and a payment landing on it, proof under the
  buttons, figures, who it is for, the split (a working calculator on the mint field), the account
  preview, features (with the card shuffle), a customer line, the security strip, pricing, FAQ and
  a closing call to action on the ink field.
*/
import type { CSSProperties } from "react";
import Link from "next/link";
import { site } from "@/config/site";
import { GlassScene } from "@/components/glass-scene";
import { SplitCalculator } from "@/components/split-calculator";
import { AccountPreview } from "@/components/account-preview";
import { FeaturesBento } from "@/components/features-bento";
import { PricingPlans } from "@/components/pricing-plans";
import { FaqList } from "@/components/faq";
import { HeroPayment } from "@/components/hero-payment";
import { Audience } from "@/components/audience";
import { MotionRoot } from "@/components/motion-root";

export default function Home() {
  const h = site.hero;
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero__grid">
          <div className="hero__copy">
            <h1 id="hero-title" className="hero__title" aria-label={h.titleLines.join(" ")}>
              {h.titleLines.map((line, i) => (
                <span key={line} className="hero__line" aria-hidden="true" style={{ "--i": i } as CSSProperties}>
                  {line}
                </span>
              ))}
            </h1>
            <p className="hero__intro">{h.intro}</p>
            <div className="hero__actions">
              <Link href={h.primary.href} className="btn btn--accent btn--large">
                {h.primary.label}
              </Link>
              <a href={h.secondary.href} className="btn btn--quiet btn--large">
                {h.secondary.label}
              </a>
            </div>
            <ul className="hero__proof" role="list">
              {h.proof.map((p) => (
                <li key={p.label}>
                  <strong>{p.value}</strong> {p.label}
                </li>
              ))}
            </ul>
            <p className="hero__reassure">{h.reassurance}</p>
          </div>

          <div className="hero__visual">
            <GlassScene label={h.sceneLabel} />
            <HeroPayment />
          </div>
        </div>
      </section>

      <section className="stats" aria-label="Sorrel in figures">
        <ul className="shell stats__row" role="list" data-reveal-group>
          {site.stats.map((s) => (
            <li key={s.label} className="stat" data-reveal>
              <span className="stat__value">
                {s.prefix}
                <span data-count>{s.value}</span>
                {s.suffix}
              </span>
              <span className="stat__label">{s.label}</span>
            </li>
          ))}
        </ul>
        {site.showSampleNotes && <p className="shell sample-note">{site.sampleNotes.stats}</p>}
      </section>

      <Audience />

      <section id="split" className="band band--field" aria-labelledby="split-title" tabIndex={-1}>
        <div className="shell split-wrap">
          <div className="split-wrap__head">
            <h2 id="split-title" className="section-title" data-reveal>
              {site.split.title}
            </h2>
            <p className="section-lead">{site.split.lead}</p>
          </div>
          <SplitCalculator />
        </div>
      </section>

      <section className="section-pad" aria-labelledby="account-title">
        <div className="shell account-wrap">
          <div className="account-wrap__head">
            <h2 id="account-title" className="section-title" data-reveal>
              {site.account.title}
            </h2>
            <p className="section-lead">{site.account.lead}</p>
            {site.showSampleNotes && <p className="sample-note">{site.sampleNotes.account}</p>}
          </div>
          <div data-reveal="scale">
            <AccountPreview />
          </div>
        </div>
      </section>

      <section className="section-pad section-pad--top0" aria-labelledby="features-title">
        <div className="shell">
          <h2 id="features-title" className="section-title" data-reveal>
            {site.featuresTitle}
          </h2>
          <FeaturesBento />
          <p className="more-link">
            <Link href="/product" className="text-link">
              {site.featuresLink}
            </Link>
          </p>
        </div>
      </section>

      <section className="band band--surface" aria-label="A customer">
        <figure className="shell quote" data-reveal>
          <blockquote>
            <p>{site.story.quote}</p>
          </blockquote>
          <figcaption>
            <span className="quote__name">{site.story.name}</span>
            <span className="quote__role">{site.story.role}</span>
          </figcaption>
        </figure>
      </section>

      <section className="section-pad home-sec" aria-labelledby="home-sec-title">
        <div className="shell home-sec__inner">
          <div>
            <h2 id="home-sec-title" className="section-title" data-reveal>
              {site.homeSecurity.title}
            </h2>
            <p className="more-link">
              <Link href="/security" className="text-link">
                {site.homeSecurity.link}
              </Link>
            </p>
          </div>
          <ol className="home-sec__list" role="list" data-reveal-group>
            {site.homeSecurity.points.map((pt, i) => (
              <li key={pt.title} data-reveal>
                <span className="home-sec__no" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="home-sec__title">{pt.title}</h3>
                <p>{pt.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad section-pad--top0" aria-labelledby="pricing-title">
        <div className="shell">
          <h2 id="pricing-title" className="section-title" data-reveal>
            {site.pricing.title}
          </h2>
          <p className="section-lead">{site.pricing.lead}</p>
          <PricingPlans idPrefix="home" />
        </div>
      </section>

      <section className="section-pad section-pad--top0" aria-labelledby="faq-title">
        <div className="shell faq-wrap">
          <h2 id="faq-title" className="section-title" data-reveal>
            {site.faqTitle}
          </h2>
          <FaqList items={site.faq} />
        </div>
      </section>

      <section className="band band--ink closing" aria-labelledby="closing-title">
        <div className="shell closing__inner">
          <h2 id="closing-title" className="closing__title" data-reveal>
            {site.closing.title}
          </h2>
          <div className="closing__side">
            <p className="section-lead">{site.closing.lead}</p>
            <Link href={site.closing.cta.href} className="btn btn--accent btn--large">
              {site.closing.cta.label}
            </Link>
          </div>
        </div>
      </section>
      <MotionRoot />
    </>
  );
}

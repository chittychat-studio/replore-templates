/*
  Audience: who the account is for, split the way bank sites split it (working alone, a small
  studio). Each panel has one photo, duotoned into the mint palette, two figures and the plan that
  fits. The photos are Pixabay demo content (IDs in IMAGES.md and NOTICE.md); swap them in
  src/assets/images/ and keep the same treatment. Words come from site.audience.
*/
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import solo from "@/assets/images/solo-potter.webp";
import studio from "@/assets/images/studio-workshop.webp";

const PHOTOS: Record<string, StaticImageData> = { solo, studio };

export function Audience() {
  const a = site.audience;
  return (
    <section className="section-pad aud" aria-labelledby="aud-title">
      <div className="shell">
        <div className="aud__head">
          <h2 id="aud-title" className="section-title" data-reveal>
            {a.title}
          </h2>
          <p className="section-lead">{a.lead}</p>
        </div>
        <ul className="aud__grid" role="list" data-reveal-group>
          {a.groups.map((g) => (
            <li key={g.id} className={`aud__panel aud__panel--${g.id}`} data-reveal>
              <div className="aud__photo">
                <Image
                  src={PHOTOS[g.image]}
                  alt={g.alt}
                  sizes="(min-width: 60rem) 36rem, 100vw"
                  placeholder="empty"
                />
              </div>
              <div className="aud__body">
                <h3 className="aud__title">{g.title}</h3>
                <p className="aud__text">{g.body}</p>
                <dl className="aud__figures">
                  {g.figures.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="aud__plan">
                  <Link href="/pricing" className="text-link">
                    {g.plan}
                  </Link>
                </p>
              </div>
            </li>
          ))}
        </ul>
        {site.showSampleNotes && <p className="sample-note">Sample figures. Photos are demo content from Pixabay.</p>}
      </div>
    </section>
  );
}

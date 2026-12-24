import type { Metadata } from "next";
import Link from "next/link";
import { SetArt, TopArt } from "@/components/art";
import { about, store } from "@/config/store";
import { heroProduct } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "About",
  description: about.lead,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const product = heroProduct();
  const basalt = product.colours.find((c) => c.id === "basalt") ?? product.colours[0];
  const ash = product.colours.find((c) => c.id === "ash-blue") ?? product.colours[0];

  return (
    <>
      <header className="shell grid gap-(--space-xl) pt-(--space-xl) lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <h1 className="display enter text-(length:--text-hero-split)">{about.title}</h1>
          <p className="lead enter mt-(--space-m)" style={{ "--i": 1 } as React.CSSProperties}>
            {about.lead}
          </p>
        </div>
        <figure className="enter bg-surface lg:col-span-5 lg:col-start-8" style={{ "--i": 2 } as React.CSSProperties}>
          <SetArt colour={basalt.hex} trim={basalt.trim} className="aspect-[4/5] w-full" />
          <figcaption className="px-4 py-3 text-caption text-muted">The Pleat set in Basalt glaze with a walnut collar.</figcaption>
        </figure>
      </header>

      <section aria-label="Our story" className="shell section-gap grid gap-(--space-xl) lg:grid-cols-12">
        {about.sections.map((s, i) => (
          <div key={s.title} className={i === 0 ? "lg:col-span-5" : "lg:col-span-5 lg:col-start-8"} data-reveal>
            <h2 className="text-title">{s.title}</h2>
            <p className="mt-(--space-s)">{s.body}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="process-title" className="section-gap bg-surface">
        <div className="shell grid gap-(--space-xl) lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="process-title" data-reveal>
              From clay to box
            </h2>
            <figure className="mt-(--space-l) bg-bg" data-reveal="mask">
              <TopArt colour={ash.hex} trim={ash.trim} className="aspect-square w-full" />
              <figcaption className="px-4 py-3 text-caption text-muted">Pressed pleats, in Ash blue.</figcaption>
            </figure>
          </div>
          <ol className="grid content-start gap-(--space-l) lg:col-span-6 lg:col-start-7" data-reveal-group>
            {about.process.map((p) => (
              <li key={p.title} className="ml-6 pl-2 marker:font-heading marker:font-semibold marker:text-accent-text" data-reveal>
                <h3 className="text-intro">{p.title}</h3>
                <p className="mt-2">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="about-cta" className="shell section-gap">
        <h2 id="about-cta" className="max-w-[20ch]" data-reveal>
          Brew with it for sixty days, then decide.
        </h2>
        <div className="mt-(--space-l) flex flex-wrap items-center gap-6">
          <Link href={`/products/${product.slug}`} className="button button--large">
            See the Pleat set
          </Link>
          <a href={`mailto:${store.email}`} className="link-go min-h-11">
            Write to the studio
          </a>
        </div>
        <p className="mt-(--space-l) text-caption text-muted">{store.sampleNotice}</p>
      </section>
    </>
  );
}

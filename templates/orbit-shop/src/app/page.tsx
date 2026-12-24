import Link from "next/link";
import { TopArt } from "@/components/art";
import { HomeHero } from "@/components/home/hero";
import { Newsletter } from "@/components/home/newsletter";
import { HomeStory } from "@/components/home/story";
import { PlusIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { RatingSummary } from "@/components/rating-summary";
import { ReviewList } from "@/components/review-list";
import { home, products, reviews, store } from "@/config/store";
import { heroProduct } from "@/lib/catalog";

export default function HomePage() {
  const hero = heroProduct();
  const accessories = products.filter((p) => !p.hero).sort((a, b) => a.featured - b.featured);
  const heroReviews = reviews.filter((r) => r.product === hero.slug);
  const [leadQuote, ...otherQuotes] = home.press.quotes;
  const chalk = hero.colours[0];

  return (
    <>
      <HomeHero />

      {/* Value props: three plain claims, no boxes, no icons */}
      <section aria-labelledby="values-title" className="shell section-gap--tight">
        <h2 id="values-title" className="max-w-[22ch]" data-reveal>
          {home.values.title}
        </h2>
        <ul role="list" className="mt-(--space-xl) grid gap-(--space-l) md:grid-cols-3" data-reveal-group>
          {home.values.items.map((item) => (
            <li key={item.title} data-reveal>
              <h3 className="text-intro">{item.title}</h3>
              <p className="mt-(--space-2xs)">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <HomeStory />

      {/* Materials and specs, on the surface field */}
      <section aria-labelledby="materials-title" className="section-gap bg-surface">
        <div className="shell grid gap-(--space-xl) lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="materials-title" data-reveal>
              {home.materials.title}
            </h2>
            <p className="lead mt-(--space-s)" data-reveal>
              {home.materials.lead}
            </p>
            <figure className="mt-(--space-l) bg-bg" data-reveal="mask">
              <TopArt colour={chalk.hex} trim={chalk.trim} className="aspect-square w-full" />
              <figcaption className="px-4 py-3 text-caption text-muted">The twenty pleats, seen from above, in Chalk glaze.</figcaption>
            </figure>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <dl className="grid gap-x-(--space-l) gap-y-(--space-m) sm:grid-cols-2" data-reveal-group>
              {home.materials.items.map((m) => (
                <div key={m.name} data-reveal>
                  <dt className="font-heading text-intro font-semibold">{m.name}</dt>
                  <dd className="mt-2">{m.body}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-(--space-2xl) text-intro">Specifications</h3>
            <table className="spec-table mt-(--space-2xs)">
              <caption className="sr-only">Specifications of the Pleat set, both sizes</caption>
              <tbody>
                {hero.specs.map((s) => (
                  <tr key={s.label}>
                    <th scope="row">{s.label}</th>
                    <td>{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section aria-labelledby="reviews-title" className="shell section-gap grid gap-(--space-xl) lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="reviews-title" className="max-w-[14ch]" data-reveal>
            {home.reviews.title}
          </h2>
          <div className="mt-(--space-l)">
            <RatingSummary slug={hero.slug} note={home.reviews.note} />
          </div>
          <Link href={`/products/${hero.slug}#reviews`} className="link-go mt-(--space-m) min-h-11">
            Read the reviews
          </Link>
        </div>
        <div className="lg:col-span-7 lg:col-start-6" data-reveal>
          <ReviewList reviews={heroReviews.slice(0, 3)} />
        </div>
      </section>

      {/* Accessories */}
      <section aria-labelledby="accessories-title" className="section-gap--tight">
        <div className="shell flex flex-wrap items-end justify-between gap-4">
          <h2 id="accessories-title" data-reveal>
            {home.accessories.title}
          </h2>
          <Link href={home.accessories.link.href} className="link-go min-h-11">
            {home.accessories.link.label}
          </Link>
        </div>
        <div className="shell mt-(--space-l)">
          <ul
            role="list"
            className="-mx-1 grid auto-cols-[minmax(14rem,72%)] grid-flow-col gap-(--space-s) overflow-x-auto overscroll-x-contain px-1 pb-4 [scroll-snap-type:x_mandatory] sm:auto-cols-[minmax(14rem,42%)] lg:grid-flow-row lg:grid-cols-5 lg:overflow-visible lg:pb-0"
            data-reveal-group
          >
            {accessories.map((p) => (
              <li key={p.slug} className="[scroll-snap-align:start]" data-reveal>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Press, on the field colour */}
      <section aria-labelledby="press-title" className="section-gap mt-(--space-2xl) bg-field text-field-ink">
        <div className="shell grid gap-(--space-xl) lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="press-title" className="text-intro" data-reveal>
              {home.press.title}
            </h2>
            <figure className="mt-(--space-l)" data-reveal>
              <blockquote>
                <p className="max-w-[24ch] font-heading text-[clamp(1.75rem,1rem+2.6vw,3rem)] leading-[1.08] font-medium tracking-[-0.03em]">
                  {leadQuote.quote}
                </p>
              </blockquote>
              <figcaption className="mt-(--space-m) font-heading text-intro font-semibold">{leadQuote.source}</figcaption>
            </figure>
          </div>
          <div className="grid content-end gap-(--space-l) lg:col-span-4 lg:col-start-9" data-reveal-group>
            {otherQuotes.map((q) => (
              <figure key={q.source} data-reveal>
                <blockquote>
                  <p className="text-intro leading-[1.35]">{q.quote}</p>
                </blockquote>
                <figcaption className="mt-3 font-heading font-semibold">{q.source}</figcaption>
              </figure>
            ))}
            <p className="text-caption">{home.press.note}</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="shell section-gap grid gap-(--space-xl) lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="faq-title" data-reveal>
            {home.faq.title}
          </h2>
          <p className="mt-(--space-s)">
            Something else on your mind?{" "}
            <a href={`mailto:${store.email}`} className="font-semibold">
              Email us
            </a>
            . A person replies within one working day.
          </p>
        </div>
        <div className="accordion lg:col-span-7 lg:col-start-6">
          {home.faq.items.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <PlusIcon />
              </summary>
              <div className="accordion__body">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}

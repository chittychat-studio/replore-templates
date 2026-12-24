import Image from "next/image";
import { cta, customers, faqs, features, how, integrations, media, product, proof, quoteDeck, testimonial } from "@/config/site";
import type { Feature } from "@/config/types";
import { ButtonLink } from "@/components/ui/button";
import { Plus } from "@/components/ui/icons";
import { ProductTour } from "./product-tour";
import { HowSteps } from "./how-steps";
import { QuoteDeck } from "./quote-deck";
import { cn } from "@/lib/cn";

function SectionHead({ title, lead, id }: { title: string; lead?: string; id: string }) {
  return (
    <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <h2 id={id} data-reveal>
          {title}
        </h2>
      </div>
      {lead ? (
        <p className="text-intro leading-[1.4] text-muted lg:col-span-5" data-reveal>
          {lead}
        </p>
      ) : null}
    </div>
  );
}

/** Three sample figures on the field band: graphite in light, signal orange in dark. */
export function Proof() {
  return (
    <section aria-labelledby="proof-title" className="band-field">
      <div className="shell py-(--space-2xl)">
        <h2 id="proof-title" className="eyebrow">
          {proof.title}
        </h2>
        <dl className="mt-8 grid gap-x-10 gap-y-10 md:grid-cols-3" data-reveal-group>
          {proof.stats.map((s) => (
            <div key={s.label} data-reveal>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-heading text-[clamp(3rem,2rem+4vw,5.5rem)] font-bold leading-none tracking-[-0.025em]" data-count>
                  {s.value}
                </span>
                <span className="mt-3 block max-w-[26ch] text-copy" aria-hidden="true">
                  {s.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Sample customer names set as plain words: no invented logos. */
export function Customers() {
  return (
    <section aria-label={customers.label} className="shell py-(--space-xl)">
      <p className="text-caption font-semibold text-muted">{customers.label}</p>
      <ul role="list" className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
        {customers.names.map((n) => (
          <li key={n} className="font-heading text-[1.25rem] font-semibold tracking-[-0.015em] text-muted">
            {n}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Product() {
  return (
    <section id="product" aria-labelledby="product-title" className="band scroll-mt-(--scroll-offset)">
      <div className="shell">
        <SectionHead id="product-title" title={product.title} lead={product.lead} />
        <div className="mt-(--space-xl)" data-reveal="fade">
          <ProductTour />
        </div>
      </div>
    </section>
  );
}

/** Bento: the two features that sell it get the large cells, each with a small piece of real UI. */
export function Features() {
  const [first, second, ...rest] = features.items;
  return (
    <section aria-labelledby="features-title" className="band bg-surface">
      <div className="shell">
        <SectionHead id="features-title" title={features.title} />
        <ul role="list" className="mt-(--space-xl) grid gap-3 md:grid-cols-6 lg:grid-cols-12" data-reveal-group>
          <FeatureCell f={first} className="md:col-span-6 lg:col-span-7" visual={<QueueVisual />} />
          <FeatureCell f={second} className="md:col-span-6 lg:col-span-5" visual={<CutoffVisual />} />
          {rest.map((f) => (
            <FeatureCell key={f.id} f={f} className="md:col-span-3 lg:col-span-3" />
          ))}
        </ul>
      </div>
    </section>
  );
}

function FeatureCell({ f, className, visual }: { f: Feature; className?: string; visual?: React.ReactNode }) {
  return (
    <li className={cn("flex flex-col rounded-panel bg-bg p-6 sm:p-7", className)} data-reveal>
      <h3 className="font-heading text-[1.375rem] font-semibold tracking-[-0.015em]">{f.title}</h3>
      <p className="mt-2 text-muted">{f.body}</p>
      {visual ? <div className="mt-6 flex-1 content-end">{visual}</div> : null}
      {f.detail ? (
        <ul role="list" className="ui mt-6 flex flex-1 flex-wrap content-end gap-1.5">
          {f.detail.map((d) => (
            <li key={d} className="rounded-(--radius-s) bg-surface px-2 py-1 text-[0.8125rem] font-semibold">
              {d}
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

function QueueVisual() {
  const rows = [
    { ch: "EDI", id: "HB-20425", t: "17:00" },
    { ch: "Storefront", id: "HB-20388", t: "16:00" },
    { ch: "Wholesale portal", id: "HB-20431", t: "15:30" },
    { ch: "Phone", id: "HB-20412", t: "15:30" },
  ];
  return (
    <ul role="list" className="ui grid gap-1.5" aria-label="Orders from four channels in one queue, sample">
      {rows.map((r, i) => (
        <li key={r.id} className={cn("flex items-center justify-between gap-3 rounded-(--radius-m) px-3 py-2.5", i === 2 ? "bg-ink text-bg" : "bg-surface")}>
          <span className="font-semibold ui-num">{r.id}</span>
          <span className={cn("flex-1 truncate", i === 2 ? "opacity-75" : "text-muted")}>{r.ch}</span>
          <span className="ui-num font-semibold">{r.t}</span>
        </li>
      ))}
    </ul>
  );
}

function CutoffVisual() {
  return (
    <div className="ui grid grid-cols-3 gap-1.5" aria-label="Carrier cut-offs counting down, sample">
      {[
        { c: "Ground", m: "46", u: "orders to go", hot: false },
        { c: "Express", m: "18", u: "orders to go", hot: true },
        { c: "Freight", m: "7", u: "orders to go", hot: false },
      ].map((x) => (
        <div key={x.c} className={cn("rounded-(--radius-m) p-3", x.hot ? "bg-accent text-accent-ink" : "bg-surface")}>
          <p className="text-[0.8125rem] font-semibold">{x.c}</p>
          <p className="ui-num mt-3 font-heading text-[2rem] font-bold leading-none tracking-[-0.02em]">{x.m}</p>
          <p className="mt-1 text-[0.75rem]">{x.u}</p>
        </div>
      ))}
    </div>
  );
}

export function How() {
  return (
    <section id="how" aria-labelledby="how-title" className="band scroll-mt-(--scroll-offset)">
      <div className="shell">
        <SectionHead id="how-title" title={how.title} lead={how.lead} />
        <figure className="mt-(--space-xl) overflow-hidden rounded-panel bg-surface" data-reveal="mask">
          <Image
            src={media.aerial.src}
            alt={media.aerial.alt}
            sizes="(min-width: 90em) 82rem, 100vw"
            className="aspect-[21/9] h-auto w-full object-cover"
          />
        </figure>
        <HowSteps />
      </div>
    </section>
  );
}

export function Integrations() {
  return (
    <section aria-labelledby="int-title" className="shell pb-(--space-3xl)">
      <div className="grid gap-x-12 gap-y-10 rounded-panel bg-surface p-6 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="int-title" className="text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)]">
            {integrations.title}
          </h2>
          <p className="mt-4 text-muted">{integrations.lead}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
          {integrations.groups.map((g) => (
            <div key={g.name}>
              <h3 className="font-body text-caption font-semibold tracking-normal text-muted">{g.name}</h3>
              <ul role="list" className="mt-4 grid gap-2">
                {g.items.map((item) => (
                  <li key={item} className="rounded-(--radius-m) bg-bg px-3 py-2 font-medium">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * The featured quote beside a photo of the floor, then the rest of the quotes as a card shuffle
 * deck (a few items, one at a time: the pattern fits here, where a grid of equal cards would not).
 */
export function Testimonials() {
  return (
    <section id="customers" aria-labelledby="quote-title" className="band bg-surface scroll-mt-(--scroll-offset)">
      <div className="shell">
        <h2 id="quote-title" className="sr-only">
          What customers say (sample quotes)
        </h2>
        <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-12">
          <figure className="overflow-hidden rounded-panel lg:col-span-5" data-reveal="mask">
            <Image
              src={media.aisle.src}
              alt={media.aisle.alt}
              sizes="(min-width: 64em) 36vw, 100vw"
              className="aspect-[4/3] h-auto w-full object-cover lg:aspect-[4/5]"
            />
          </figure>
          <figure className="lg:col-span-7" data-reveal>
            <blockquote>
              <p className="max-w-none font-heading text-[clamp(1.75rem,1.2rem+2.2vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-balance">
                {testimonial.text}
              </p>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-(--radius-m) bg-accent font-bold text-accent-ink" aria-hidden="true">
                {testimonial.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </span>
              <span>
                <span className="block font-semibold">{testimonial.name}</span>
                <span className="block text-muted">
                  {testimonial.role}, {testimonial.company}
                </span>
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-(--space-2xl) grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-heading text-[clamp(1.5rem,1.2rem+1vw,2rem)] font-semibold tracking-[-0.015em]">{quoteDeck.title}</h3>
            <p className="mt-3 max-w-[36ch] text-muted">{quoteDeck.lead}</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <QuoteDeck />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq({ title = "Questions" }: { title?: string }) {
  return (
    <section aria-labelledby="faq-title" className="band">
      <div className="shell grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <h2 id="faq-title" className="lg:col-span-4">
          {title}
        </h2>
        <div className="grid gap-2 lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="disclosure rounded-panel bg-surface">
              <summary className="flex min-h-14 items-center justify-between gap-6 px-5 py-4 text-[1.125rem] font-semibold">
                {f.q}
                <Plus size={20} className="shrink-0 text-muted" />
              </summary>
              <div className="disclosure-body px-5 pb-5">
                <p className="text-muted">{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section aria-labelledby="cta-title" className="band-field">
      <div className="shell grid gap-x-12 gap-y-8 py-(--space-3xl) lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h2 id="cta-title" className="text-[clamp(2.25rem,1.2rem+4vw,5rem)] leading-[0.98]" data-reveal>
            {cta.title}
          </h2>
          <p className="mt-6 max-w-[48ch] text-intro leading-[1.4] opacity-85">{cta.lead}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <ButtonLink href={cta.primary.href}>{cta.primary.label}</ButtonLink>
          <ButtonLink href={cta.secondary.href} variant="line">
            {cta.secondary.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

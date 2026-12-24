import type { Metadata } from "next";
import Link from "next/link";
import { shippingPage, store } from "@/config/store";
import { formatMoney } from "@/lib/format";

export const metadata: Metadata = {
  title: "Shipping and returns",
  description: shippingPage.lead,
  alternates: { canonical: "/shipping-returns" },
};

export default function ShippingReturnsPage() {
  return (
    <>
      <header className="shell pt-(--space-xl) pb-(--space-xl)">
        <h1 className="display max-w-[14ch] text-(length:--text-hero-split)">{shippingPage.title}</h1>
        <p className="lead mt-(--space-m)">{shippingPage.lead}</p>
      </header>

      <section aria-labelledby="methods-title" className="shell grid gap-(--space-xl) lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="methods-title" className="text-title">Shipping</h2>
          <p className="mt-(--space-s)">
            Standard shipping is {formatMoney(store.shippingMethods[0].price)}, and free on orders over{" "}
            {formatMoney(store.freeShippingThreshold)}. Express is {formatMoney(store.shippingMethods[1].price)}. Every parcel is
            tracked, and each piece travels in a moulded pulp cradle.
          </p>
        </div>
        <div className="overflow-x-auto lg:col-span-7 lg:col-start-6">
          <table className="spec-table min-w-[30rem]">
            <caption className="sr-only">Delivery times by region, after one working day of packing</caption>
            <thead>
              <tr>
                <th scope="col">Region</th>
                <th scope="col">Standard</th>
                <th scope="col">Express</th>
              </tr>
            </thead>
            <tbody>
              {shippingPage.regions.map((r) => (
                <tr key={r.region}>
                  <th scope="row">{r.region}</th>
                  <td>{r.standard}</td>
                  <td>{r.express}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-(--space-s) text-caption text-muted">Times count working days after the day we pack your order.</p>
        </div>
      </section>

      <section aria-labelledby="returns-title" className="section-gap mt-(--space-3xl) bg-surface">
        <div className="shell">
          <h2 id="returns-title" data-reveal>
            Returns
          </h2>
          <ul role="list" className="mt-(--space-xl) grid gap-(--space-l) md:grid-cols-2" data-reveal-group>
            {shippingPage.returns.map((r) => (
              <li key={r.title} data-reveal>
                <h3 className="text-intro">{r.title}</h3>
                <p className="mt-(--space-2xs)">{r.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-(--space-xl)">
            Start a return by emailing{" "}
            <a href={`mailto:${store.email}?subject=Return`} className="font-semibold">
              {store.email}
            </a>{" "}
            with your order number. Questions before you buy? <Link href="/#faq">Read the answers</Link>.
          </p>
        </div>
      </section>
    </>
  );
}

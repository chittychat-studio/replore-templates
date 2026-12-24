import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { AccountPreview } from "@/components/account-preview";
import { MotionRoot } from "@/components/motion-root";

export const metadata: Metadata = {
  title: "Product",
  description: site.product.lead,
};

export default function ProductPage() {
  const p = site.product;
  return (
    <>
      <header className="page-head shell">
        <h1 className="page-head__title">{p.title}</h1>
        <p className="page-head__lead">{p.lead}</p>
        <nav className="page-toc" aria-label="On this page">
          <ul role="list">
            {p.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="chip chip--link">
                  {s.kicker}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="shell product-list">
        {p.sections.map((s, i) => {
          return (
            <section key={s.id} id={s.id} className="product-row" aria-labelledby={`${s.id}-title`} tabIndex={-1}>
              <div className="product-row__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="product-row__body" data-reveal>
                <p className="kicker">{s.kicker}</p>
                <h2 id={`${s.id}-title`} className="product-row__title">
                  {s.title}
                </h2>
                <p className="product-row__text">{s.body}</p>
              </div>
              <ul className="product-row__points" role="list" data-reveal-group>
                {s.points.map((pt) => (
                  <li key={pt} data-reveal>
                    {pt}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <section className="section-pad" aria-labelledby="try-title">
        <div className="shell account-wrap">
          <div className="account-wrap__head">
            <h2 id="try-title" className="section-title">
              {site.account.title}
            </h2>
            <p className="section-lead">{site.account.lead}</p>
            <Link href={site.navAction.href} className="btn btn--accent">
              {site.navAction.label}
            </Link>
          </div>
          <AccountPreview />
        </div>
      </section>
      <MotionRoot />
    </>
  );
}

import Link from "next/link";
import { site } from "@/config/site";

/* 404: the three pots, with nothing in them. */
export default function NotFound() {
  return (
    <div className="shell state-page">
      <div className="state-page__art" aria-hidden="true">
        <span className="state-bar pot-tax" />
        <span className="state-bar pot-bills" />
        <span className="state-bar pot-pay" />
      </div>
      <div>
        <p className="kicker">Error 404</p>
        <h1 className="page-head__title">Nothing landed at this address.</h1>
        <p className="page-head__lead">The link may be old or mistyped. Your money is not affected; the rest of the site is right here.</p>
        <div className="state-page__links">
          <Link href="/" className="btn btn--ink">
            Back to the home page
          </Link>
          <Link href={site.nav[0].href} className="btn btn--quiet">
            See the product
          </Link>
        </div>
      </div>
    </div>
  );
}

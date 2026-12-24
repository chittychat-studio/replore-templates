import Link from "next/link";
import { PhoneFrame } from "@/components/phone-frame";

export default function NotFound() {
  return (
    <div className="shell not-found">
      <div>
        <h1 className="page-head__title">This page is not in the app.</h1>
        <p className="page-head__lead">
          The link may be old, or the address mistyped. The rest of the site is still here.
        </p>
        <div className="not-found__links">
          <Link href="/" className="btn btn--ink">
            Back to the home page
          </Link>
          <Link href="/support" className="btn btn--quiet">
            Search support
          </Link>
        </div>
      </div>
      <div className="not-found__stage">
        <PhoneFrame screen="onboarding" />
      </div>
    </div>
  );
}

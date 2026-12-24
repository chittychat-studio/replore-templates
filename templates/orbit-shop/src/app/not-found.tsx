import Link from "next/link";
import { SetArt } from "@/components/art";

export default function NotFound() {
  return (
    <div className="shell grid gap-(--space-xl) pt-(--space-xl) pb-(--space-l) lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-6">
        <h1 className="display text-(length:--text-hero-split)">This page is not on the shelf</h1>
        <p className="lead mt-(--space-m)">Error 404. The link may be old, or the product may have moved. Everything we make is a click away.</p>
        <div className="mt-(--space-l) flex flex-wrap gap-3">
          <Link href="/shop" className="button button--large">
            Go to the shop
          </Link>
          <Link href="/" className="button button--quiet button--large">
            Back to the home page
          </Link>
        </div>
      </div>
      <figure className="bg-surface lg:col-span-5 lg:col-start-8" aria-hidden="true">
        <SetArt colour="#A8BFAE" trim="#B08A5E" view="top" className="aspect-[4/5] w-full" />
      </figure>
    </div>
  );
}

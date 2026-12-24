import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { ProductPurchase } from "@/components/product/product-purchase";
import { Rating } from "@/components/rating";
import { RatingSummary } from "@/components/rating-summary";
import { ReviewList } from "@/components/review-list";
import { categories, home, products, reviewSummary, reviews } from "@/config/store";
import { getProduct, relatedProducts } from "@/lib/catalog";
import { plural } from "@/lib/format";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.name, description: product.description, url: `/products/${product.slug}` },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = categories.find((c) => c.id === product.category);
  const productReviews = reviews.filter((r) => r.product === product.slug);
  const hasSummary = Boolean(reviewSummary[product.slug]);
  const related = relatedProducts(product.slug, 4);

  return (
    <>
      <nav aria-label="Breadcrumb" className="shell pt-(--space-s)">
        <ol role="list" className="flex flex-wrap items-center gap-2 text-caption text-muted">
          <li>
            <Link href="/shop" className="link-quiet inline-flex min-h-10 items-center">
              Shop
            </Link>
          </li>
          {category && (
            <>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/shop?category=${category.id}`} className="link-quiet inline-flex min-h-10 items-center">
                  {category.label}
                </Link>
              </li>
            </>
          )}
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">
            {product.name}
          </li>
        </ol>
      </nav>

      <ProductPurchase product={product} />

      <section id="reviews" aria-labelledby="pdp-reviews-title" className="shell section-gap grid gap-(--space-xl) lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="pdp-reviews-title" data-reveal>
            Reviews
          </h2>
          <div className="mt-(--space-l)">
            {hasSummary ? (
              <RatingSummary slug={product.slug} note={home.reviews.note} />
            ) : (
              <p className="flex items-center gap-3">
                <Rating value={product.rating.average} size={20} />
                <span>
                  {product.rating.average.toFixed(1)} from {plural(product.rating.count, "review", "reviews")}
                </span>
              </p>
            )}
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          {productReviews.length ? (
            <>
              <p className="mb-(--space-l) text-caption text-muted">
                Showing the {plural(productReviews.length, "most recent review", "most recent reviews")}.
              </p>
              <ReviewList reviews={productReviews} pageSize={3} />
            </>
          ) : (
            <p className="text-intro">
              Written reviews for the {product.name.toLowerCase()} will appear here. The sample content only includes reviews for the
              Pleat set.
            </p>
          )}
        </div>
      </section>

      <section aria-labelledby="related-title" className="shell section-gap--tight">
        <h2 id="related-title" data-reveal>
          Pairs well with
        </h2>
        <ul role="list" className="mt-(--space-l) grid grid-cols-2 gap-x-(--space-s) gap-y-(--space-l) lg:grid-cols-4" data-reveal-group>
          {related.map((p) => (
            <li key={p.slug} data-reveal>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

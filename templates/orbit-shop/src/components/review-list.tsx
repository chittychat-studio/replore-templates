"use client";
import { useState } from "react";
import { Rating } from "@/components/rating";
import type { Review } from "@/config/store";
import { formatIsoDate } from "@/lib/format";

function ReviewItem({ r, lead = false }: { r: Review; lead?: boolean }) {
  return (
    <article className="grid content-start gap-3">
      <Rating value={r.rating} size={lead ? 18 : 15} />
      <h3 className={lead ? "text-[clamp(1.5rem,1rem+1.6vw,2.25rem)] leading-[1.1]" : "text-intro"}>{r.title}</h3>
      <p className={lead ? "text-intro leading-[1.4]" : ""}>{r.body}</p>
      <p className="text-caption text-muted">
        <span className="font-semibold text-ink [overflow-wrap:anywhere]">{r.name}</span>, {r.place}.{" "}
        <time dateTime={r.date}>{formatIsoDate(r.date)}</time>
        {r.variant ? <>. Bought {r.variant}.</> : "."}
      </p>
    </article>
  );
}

/**
 * Reviews: the first set large, the rest in two columns. With `pageSize`, a button shows more
 * (the full list on the product page); without it, all given reviews show.
 */
export function ReviewList({ reviews, pageSize }: { reviews: Review[]; pageSize?: number }) {
  const [shown, setShown] = useState(pageSize ?? reviews.length);
  if (!reviews.length) {
    return <p className="text-muted">No reviews yet. Be the first to write one after your set arrives.</p>;
  }
  const [first, ...rest] = reviews.slice(0, shown);
  const more = reviews.length - shown;
  return (
    <div className="grid gap-(--space-xl)">
      <ReviewItem r={first} lead />
      {rest.length > 0 && (
        <div className="grid gap-(--space-l) sm:grid-cols-2">
          {rest.map((r) => (
            <ReviewItem key={r.id} r={r} />
          ))}
        </div>
      )}
      {more > 0 && pageSize && (
        <div>
          <button type="button" className="button button--quiet" onClick={() => setShown((n) => n + pageSize)}>
            Show {Math.min(more, pageSize)} more {Math.min(more, pageSize) === 1 ? "review" : "reviews"}
          </button>
        </div>
      )}
    </div>
  );
}

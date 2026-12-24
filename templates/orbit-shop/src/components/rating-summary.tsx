import { Rating } from "@/components/rating";
import { reviewSummary } from "@/config/store";
import { plural } from "@/lib/format";

/** The average, the stars and how the ratings spread, for one product. */
export function RatingSummary({ slug, note }: { slug: string; note?: string }) {
  const s = reviewSummary[slug];
  if (!s) return null;
  const max = Math.max(...s.distribution);
  return (
    <div className="grid gap-(--space-s)">
      <p className="flex items-end gap-4">
        <span className="font-heading text-[clamp(3.5rem,2.5rem+4vw,6rem)] leading-[0.85] font-medium tracking-[-0.04em] tabular-nums">
          {s.average.toFixed(1)}
        </span>
        <span className="grid gap-1 pb-1">
          <Rating value={s.average} size={20} />
          <span className="text-caption text-muted">from {plural(s.count, "review", "reviews")}</span>
        </span>
      </p>
      <ul role="list" className="grid max-w-[22rem] gap-1.5" aria-label="How the ratings spread">
        {s.distribution.map((n, i) => {
          const stars = 5 - i;
          return (
            <li key={stars} className="grid grid-cols-[4.5rem_minmax(0,1fr)_2.5rem] items-center gap-3 text-caption">
              <span>{plural(stars, "star", "stars")}</span>
              <span className="meter" aria-hidden="true">
                <span style={{ transform: `scaleX(${max ? n / max : 0})`, background: "var(--ink)" }} />
              </span>
              <span className="text-right tabular-nums text-muted">{n}</span>
            </li>
          );
        })}
      </ul>
      {note && <p className="text-caption text-muted">{note}</p>}
    </div>
  );
}

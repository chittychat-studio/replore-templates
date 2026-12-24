/*
  Ratings: the store rating summary (average and the spread by star, both worked out from
  site.ratings.distribution), one featured review set large and three shorter ones.
*/
import { site } from "@/config/site";
import { count, ratingSummary } from "@/lib/app-data";
import { Star } from "@/components/icons";

function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="stars" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={size} filled={n <= value} />
      ))}
    </span>
  );
}

export function Ratings() {
  const r = ratingSummary();
  const { featured, reviews } = site.ratings;
  return (
    <section className="section ratings" aria-labelledby="ratings-title">
      <div className="shell ratings__grid">
        <div className="ratings__summary">
          <h2 id="ratings-title" className="ratings__title">
            {site.ratings.heading}
          </h2>
          <div className="ratings__score">
            <p className="ratings__average">
              <span data-count>{r.average}</span>
              <span className="sr-only"> out of 5</span>
            </p>
            <div>
              <Stars value={Math.round(Number(r.average))} size={20} />
              <p className="ratings__total">
                {count(r.total)} ratings on the {site.ratings.sources}
              </p>
            </div>
          </div>
          <table className="ratings__table">
            <caption className="sr-only">Ratings by number of stars</caption>
            <tbody>
              {r.rows.map((row) => (
                <tr key={row.stars}>
                  <th scope="row">
                    {row.stars}
                    <span className="sr-only"> stars</span>
                  </th>
                  <td className="ratings__bar-cell">
                    <span className="ratings__bar" aria-hidden="true">
                      <span style={{ width: `${(row.share * 100).toFixed(1)}%` }} />
                    </span>
                  </td>
                  <td className="ratings__count">{count(row.count)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {site.showSampleNotes && <p className="sample-note">Sample ratings and reviews.</p>}
        </div>

        <div className="ratings__reviews">
          <figure className="review review--featured" data-reveal>
            <Stars value={featured.stars} />
            <blockquote>
              <p className="review__title">{featured.title}</p>
              <p className="review__body">{featured.body}</p>
            </blockquote>
            <figcaption>
              <span className="review__name">{featured.name}</span>
              <span className="review__detail">{featured.detail}</span>
            </figcaption>
          </figure>
          <ul className="review-list" role="list" data-reveal-group>
            {reviews.map((rv) => (
              <li key={rv.name} data-reveal>
                <figure className="review">
                  <Stars value={rv.stars} size={14} />
                  <blockquote>
                    <p className="review__title">{rv.title}</p>
                    <p className="review__body">{rv.body}</p>
                  </blockquote>
                  <figcaption>
                    <span className="review__name">{rv.name}</span>
                    <span className="review__detail">{rv.detail}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

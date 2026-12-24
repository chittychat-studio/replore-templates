/*
  FeaturesBento: five features, each with a small drawn picture of the thing itself (an
  invoice with its reminders, a tax meter, two currencies, an export file), built in HTML and CSS
  from the palette roles. The tall cards tile holds the card shuffle (CardDeck, Motion): a deck of
  pot cards that fans, closes and tucks, with Previous, Pause and Next. Words come from
  site.features and site.deck.
*/
import { site } from "@/config/site";
import { CardDeck } from "@/components/card-deck";

export function FeaturesBento() {
  return (
    <ul className="bento" role="list" data-reveal-group>
      {site.features.map((f) => (
        <li key={f.id} className={`bento__tile bento__tile--${f.size} bento__tile--${f.id}`} data-reveal>
          {f.id === "cards" ? (
            <div className="bento__art bento__art--deck">
              <CardDeck />
            </div>
          ) : (
            <div className="bento__art" aria-hidden="true">
              <Art id={f.id} />
            </div>
          )}
          <h3 className="bento__title">{f.title}</h3>
          <p className="bento__body">{f.body}</p>
        </li>
      ))}
    </ul>
  );
}

function Art({ id }: { id: string }) {
  switch (id) {
    case "invoices":
      return (
        <div className="art-inv">
          <div className="art-inv__doc">
            <span className="art-inv__no">Invoice 0143</span>
            <span className="art-inv__amt">$2,350</span>
            <span className="art-inv__line" />
            <span className="art-inv__line art-inv__line--short" />
          </div>
          <ol className="art-inv__steps">
            <li className="is-done">Sent Oct 18</li>
            <li className="is-done">Reminder, day 3</li>
            <li>Reminder, day 7</li>
            <li>Reminder, day 14</li>
          </ol>
        </div>
      );
    case "tax":
      return (
        <div className="art-tax">
          <span className="art-tax__label">Estimated for January</span>
          <span className="art-tax__amt">$3,120</span>
          <span className="art-tax__meter">
            <span style={{ width: "78%" }} />
          </span>
          <span className="art-tax__label">78% already set aside</span>
        </div>
      );
    case "currencies":
      return (
        <div className="art-fx">
          <span className="art-fx__pill">EUR 2,000.00</span>
          <span className="art-fx__arrow" />
          <span className="art-fx__pill art-fx__pill--to">USD 2,164.80</span>
        </div>
      );
    default:
      return (
        <div className="art-export">
          <span className="art-export__file">CSV</span>
          <div>
            <span className="art-export__name">sorrel-2026.csv</span>
            <span className="art-export__meta">1,284 transactions, 312 receipts matched</span>
          </div>
        </div>
      );
  }
}

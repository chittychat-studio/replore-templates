/*
  FaqList: questions as native disclosure widgets (<details>), so they open with the keyboard and
  without script. The open and closed marker is a plus drawn in CSS that turns into a minus.
*/
import type { FaqItem } from "@/config/site";

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <ul className="faq" role="list">
      {items.map((item) => (
        <li key={item.q}>
          <details className="faq__item">
            <summary className="faq__q">
              <span>{item.q}</span>
              <span className="faq__chev" aria-hidden="true" />
            </summary>
            <div className="faq__a">
              <p>{item.a}</p>
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}

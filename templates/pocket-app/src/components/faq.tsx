/*
  FaqList: questions as native disclosure widgets (<details>), so they open with the keyboard and
  without script. Used on the home page (a few) and the Support page (all, with search).
*/
import type { FaqItem } from "@/config/site";
import { ChevronDown } from "@/components/icons";

export function FaqList({ items, className }: { items: FaqItem[]; className?: string }) {
  return (
    <ul className={`faq ${className ?? ""}`} role="list">
      {items.map((item) => (
        <li key={item.q}>
          <details className="faq__item">
            <summary className="faq__q">
              <span>{item.q}</span>
              <ChevronDown className="faq__chev" />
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

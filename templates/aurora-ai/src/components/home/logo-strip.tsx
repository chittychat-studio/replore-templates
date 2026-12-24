import { customers } from "@/config/site";
import type { Customer } from "@/config/types";
import { cn } from "@/lib/cn";

/*
  Sample customer wordmarks, drawn here as type plus a small authored glyph. They are fictional
  organisations; replace them with the real logos of customers who agreed to be named
  (see IMAGES.md, "Customer logos").
*/
const glyphs: Record<Customer["glyph"], React.ReactNode> = {
  arc: <path d="M3 17a9 9 0 0 1 18 0h-4.5a4.5 4.5 0 0 0-9 0z" />,
  grid: <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
  wave: <path d="M2 14c3-6 6-6 10 0s7 6 10 0v5H2z" />,
  leaf: <path d="M4 20C4 9 10 4 20 4c0 10-5 16-16 16z" />,
  ring: <path fillRule="evenodd" d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />,
  bars: <path d="M4 6h3v14H4zM10.5 3h3v17h-3zM17 9h3v11h-3z" />,
};

const styles: Record<Customer["style"], string> = {
  heavy: "font-heading text-[1.3rem] font-bold tracking-[-0.03em]",
  light: "font-body text-[1.25rem] font-normal tracking-[-0.01em]",
  caps: "font-body text-[0.95rem] font-semibold uppercase tracking-[0.16em]",
  wide: "font-heading text-[1.25rem] font-medium tracking-[0.05em]",
};

export function LogoStrip() {
  return (
    <section aria-labelledby="customers-title" className="pb-(--space-3xl)">
      <div className="wrap">
        <h2 id="customers-title" className="font-body text-copy font-medium tracking-normal text-muted">
          {customers.intro}
        </h2>
        <ul data-reveal-group className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-8 text-muted sm:grid-cols-3 lg:grid-cols-6">
          {customers.list.map((c) => (
            <li key={c.name} data-reveal="fade" className="flex items-center gap-2.5">
              <svg viewBox="0 0 24 24" className="size-6 shrink-0" style={{ fill: "currentColor" }} aria-hidden="true" focusable="false">
                {glyphs[c.glyph]}
              </svg>
              <span className={cn("min-w-0 leading-[1.1]", styles[c.style])}>{c.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

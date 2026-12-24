import type { PostBlock } from "@/config/types";
import { Cover } from "./cover";

/** Renders the typed blocks from site.ts. Add a block type in types.ts, then a case here. */
export function PostBody({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="post-body">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return <p key={i}>{b.text}</p>;
          case "h2":
            return <h2 key={i}>{b.text}</h2>;
          case "quote":
            return (
              <figure key={i} className="my-10 rounded-panel bg-surface px-7 py-8 sm:px-9">
                <blockquote className="font-heading text-[clamp(1.375rem,1.15rem+0.9vw,1.875rem)] leading-[1.2] font-medium tracking-[-0.02em]">
                  <p className="max-w-none">{b.text}</p>
                </blockquote>
                {b.cite ? <figcaption className="mt-5 text-muted">{b.cite}</figcaption> : null}
              </figure>
            );
          case "list":
            return b.ordered ? (
              <ol key={i}>
                {b.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ol>
            ) : (
              <ul key={i}>
                {b.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            );
          case "code":
            return (
              <pre key={i} aria-label={`${b.lang} example`}>
                <code>{b.code}</code>
              </pre>
            );
          case "figure":
            return (
              <figure key={i} className="my-10">
                <Cover art={b.cover} />
                <figcaption className="mt-3 text-caption text-muted">{b.caption}</figcaption>
              </figure>
            );
        }
      })}
    </div>
  );
}

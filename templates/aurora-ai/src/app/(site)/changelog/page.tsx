import type { Metadata } from "next";
import { changelog } from "@/config/site";
import type { ChangelogEntry, ChangeKind } from "@/config/types";
import { ContradictionFragment, ThreadFragment, TranscriptFragment } from "@/components/fragments/fragments";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: changelog.title,
  description: changelog.lead,
};

const visuals: Record<NonNullable<ChangelogEntry["visual"]>, (p: { className?: string }) => React.ReactNode> = {
  contradiction: ContradictionFragment,
  thread: ThreadFragment,
  transcript: TranscriptFragment,
};

const kindStyle: Record<ChangeKind, string> = {
  new: "bg-accent text-accent-ink",
  improved: "bg-surface-2 text-ink",
  fixed: "bg-bg text-ink shadow-[inset_0_0_0_1.5px_var(--line-strong)]",
};

export default function ChangelogPage() {
  return (
    <>
      <section aria-labelledby="changelog-title" className="pt-[calc(var(--header-h)_+_var(--space-2xl))] pb-(--space-xl)">
        <div className="wrap">
          <h1 id="changelog-title" className="hero-title">
            {changelog.title}
          </h1>
          <p className="mt-6 max-w-[40rem] text-intro leading-[1.4]">{changelog.lead}</p>
        </div>
      </section>

      <div className="wrap pb-(--space-3xl)">
        <ol className="grid gap-(--space-2xl)">
          {changelog.entries.map((e) => {
            const Visual = e.visual ? visuals[e.visual] : null;
            const anchor = `v${e.version.replace(/\./g, "-")}`;
            return (
              <li key={e.version} id={anchor} className="grid scroll-mt-[calc(var(--header-h)_+_1.5rem)] gap-x-10 gap-y-4 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <div className="flex items-center gap-3 lg:sticky lg:top-[calc(var(--header-h)_+_2rem)] lg:flex-col lg:items-start lg:gap-2">
                    <time dateTime={e.date} className="font-semibold">
                      {formatDate(e.date)}
                    </time>
                    <a href={`#${anchor}`} className="link-quiet text-muted">
                      Version {e.version}
                    </a>
                  </div>
                </div>
                <article data-reveal className="rounded-panel bg-surface p-6 sm:p-9 lg:col-span-9" aria-labelledby={`${anchor}-title`}>
                  <h2 id={`${anchor}-title`} className="text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)]">
                    {e.title}
                  </h2>
                  <p className="mt-4 text-intro leading-[1.45]">{e.summary}</p>
                  {Visual ? <Visual className="mt-7 max-w-[30rem]" /> : null}
                  <ul className="mt-7 grid gap-3.5">
                    {e.changes.map((c) => (
                      <li key={c.text} className="flex flex-col items-start gap-2 sm:flex-row sm:gap-4">
                        <span
                          className={cn(
                            "mt-0.5 inline-flex min-w-[5.5rem] shrink-0 justify-center rounded-full px-3 py-1 text-[0.8125rem] font-semibold",
                            kindStyle[c.kind],
                          )}
                        >
                          {changelog.kinds[c.kind]}
                        </span>
                        <span>{c.text}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}

/*
  Shown while a page in the site streams in. Tone blocks in the shape of a page heading and a
  row of cards, breathing in opacity only; no spinner, no layout jump when the page arrives.
*/
export default function Loading() {
  return (
    <div className="shell pt-[calc(var(--header-h)+var(--space-xl))] pb-(--space-2xl)" role="status" aria-live="polite">
      <span className="sr-only">Loading</span>
      <div aria-hidden="true" className="animate-pulse motion-reduce:animate-none">
        <div className="h-[clamp(2.75rem,1.2rem+5.4vw,5.75rem)] w-3/4 max-w-[40rem] rounded-panel bg-surface" />
        <div className="mt-6 h-6 w-1/2 max-w-[28rem] rounded-panel bg-surface" />
        <div className="mt-(--space-xl) grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-64 rounded-panel bg-surface" />
          ))}
        </div>
      </div>
    </div>
  );
}

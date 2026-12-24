/** Loading state for any page in the site: the page's own layout in tone blocks, no spinner. */
export default function Loading() {
  return (
    <div className="shell pt-(--space-2xl) pb-(--space-3xl)" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading</span>
      <div className="skeleton h-[clamp(3rem,2rem+4vw,5.5rem)] w-[min(100%,34rem)]" />
      <div className="skeleton mt-5 h-6 w-[min(100%,28rem)]" />
      <div className="skeleton mt-3 h-6 w-[min(80%,22rem)]" />
      <div className="mt-(--space-xl) grid gap-3">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="skeleton h-20" style={{ animationDelay: `${i * 90}ms` }} />
        ))}
      </div>
    </div>
  );
}

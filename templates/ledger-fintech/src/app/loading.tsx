/* Loading state between pages: the page heading's shape, so nothing jumps when it arrives. */
export default function Loading() {
  return (
    <div className="shell loading-page" role="status" aria-live="polite">
      <span className="sr-only">Loading</span>
      <span className="skeleton skeleton--title" aria-hidden="true" />
      <span className="skeleton skeleton--line" aria-hidden="true" />
      <span className="skeleton skeleton--line skeleton--short" aria-hidden="true" />
      <div className="loading-page__bars" aria-hidden="true">
        <span className="state-bar pot-tax" />
        <span className="state-bar pot-bills" />
        <span className="state-bar pot-pay" />
      </div>
    </div>
  );
}

/*
  The validator set as 512 seats (32 x 16). Ink seats signed the latest block, the orange seat
  proposed it, pale seats missed it. A flat companion to the hero's orbit: same dots, laid out.
  Deterministic (no randomness), so the server and browser draw the same picture.
*/
const COLS = 32;
const ROWS = 16;
const GAP = 12;
const R = 4;

type Seat = "signed" | "proposer" | "missed";
const seatAt = (i: number): Seat => (i === 203 ? "proposer" : (i * 37 + 11) % 97 < 4 ? "missed" : "signed");

export function SeatMap({ className, label }: { className?: string; label: string }) {
  const seats = Array.from({ length: COLS * ROWS }, (_, i) => seatAt(i));
  const missed = seats.filter((s) => s === "missed").length;
  return (
    <figure className={className}>
      <svg
        viewBox={`0 0 ${COLS * GAP} ${ROWS * GAP}`}
        className="h-auto w-full"
        role="img"
        aria-label={`${label}: ${COLS * ROWS - missed} of ${COLS * ROWS} seats signed the latest block, ${missed} missed it.`}
      >
        {seats.map((s, i) => (
          <circle
            key={i}
            cx={(i % COLS) * GAP + GAP / 2}
            cy={Math.floor(i / COLS) * GAP + GAP / 2}
            r={s === "proposer" ? R + 1.5 : R}
            fill={s === "proposer" ? "var(--accent)" : s === "missed" ? "var(--surface-2)" : "var(--ink)"}
          />
        ))}
      </svg>
      <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-caption text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-ink" aria-hidden="true" /> Signed ({COLS * ROWS - missed})
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-3 rounded-full bg-accent" aria-hidden="true" /> Proposed the block
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-surface-2" aria-hidden="true" /> Missed ({missed})
        </span>
      </figcaption>
    </figure>
  );
}

/*
  QrPlaceholder: a drawn stand-in for a store QR code. It looks like a code (three finder
  squares, a module field) but encodes nothing. Replace it with a real code for your store
  link before launch (see IMAGES.md). Deterministic, so the server and browser draw the same.
*/
const SIZE = 25;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function inFinder(x: number, y: number) {
  const near = (a: number, b: number) => a >= b && a < b + 8;
  return (near(x, 0) && near(y, 0)) || (near(x, SIZE - 8) && near(y, 0)) || (near(x, 0) && near(y, SIZE - 8));
}

export function QrPlaceholder({ label, className }: { label: string; className?: string }) {
  const rand = rng(20261023);
  const cells: string[] = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (inFinder(x, y)) continue;
      if (rand() > 0.52) cells.push(`M${x} ${y}h1v1h-1z`);
    }
  }
  const finder = (x: number, y: number) =>
    `M${x} ${y}h7v7h-7z M${x + 1} ${y + 1}v5h5v-5z M${x + 2} ${y + 2}h3v3h-3z`;
  return (
    <svg
      className={className}
      viewBox={`-2 -2 ${SIZE + 4} ${SIZE + 4}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
    >
      <rect x="-2" y="-2" width={SIZE + 4} height={SIZE + 4} fill="#FFFFFF" />
      <path d={`${finder(0, 0)} ${finder(SIZE - 7, 0)} ${finder(0, SIZE - 7)}`} fill="#121815" fillRule="evenodd" />
      <path d={cells.join("")} fill="#121815" />
    </svg>
  );
}

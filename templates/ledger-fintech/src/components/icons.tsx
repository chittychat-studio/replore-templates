/*
  icons.tsx: the sample logo and the few glyphs that essential controls need (menu, close, the
  theme switch and the busy state of the form button). Nothing decorative: the site shows the
  product, numbers and type instead of icons. 24px grid, 1.75 stroke, round ends, currentColor,
  aria-hidden; the control around each glyph carries the accessible name.
  SorrelMark is the sample logo: three slanted bars (the three pots) inside a rounded square.
*/
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 24, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export function SorrelMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" className={className}>
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <g fill="var(--mark-cut, var(--bg))">
        <rect x="7.2" y="7" width="4" height="18" rx="2" transform="rotate(17 9.2 16)" />
        <rect x="14" y="7" width="4" height="18" rx="2" transform="rotate(17 16 16)" />
        <rect x="20.8" y="7" width="4" height="18" rx="2" transform="rotate(17 22.8 16)" />
      </g>
    </svg>
  );
}

export const SunIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
  </Svg>
);
export const MoonIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
  </Svg>
);
export const MenuIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 8h16M4 16h16" />
  </Svg>
);
export const CloseIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
);
export const SpinnerIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3.5a8.5 8.5 0 1 1-8.5 8.5" />
  </Svg>
);
